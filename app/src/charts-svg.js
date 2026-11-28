// Pure SVG chart generators with zero external dependencies.

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function renderDualLineChart(series, opts = {}) {
  const width = 640;
  const height = 270;
  const pad = { top: 22, right: 24, bottom: 34, left: 46 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const minVal = -3;
  const maxVal = 7;
  const yTicks = [-2, 0, 2, 4, 6];
  const xStep = series.length > 1 ? innerW / (series.length - 1) : innerW;
  const xPos = (i) => pad.left + i * xStep;
  const yPos = (v) => pad.top + ((maxVal - v) / (maxVal - minVal)) * innerH;

  const gridLines = yTicks.map((t) => {
    const y = yPos(t).toFixed(1);
    const stroke = t === 0 ? '#94a3b8' : '#e2e8f0';
    return `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="${stroke}" stroke-dasharray="${t === 0 ? 'none' : '3 3'}" />
      <text x="${pad.left - 8}" y="${Number(y) + 4}" text-anchor="end" font-size="11" fill="#475569">${t}%</text>`;
  }).join('');

  const gdpPath = series.map((d, i) => `${i === 0 ? 'M' : 'L'}${xPos(i).toFixed(1)},${yPos(d.gdpGrowth).toFixed(1)}`).join(' ');
  const infPath = series.map((d, i) => `${i === 0 ? 'M' : 'L'}${xPos(i).toFixed(1)},${yPos(d.inflation).toFixed(1)}`).join(' ');

  const xLabels = series.map((d, i) =>
    `<text x="${xPos(i).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">${d.year}</text>`
  ).join('');

  const points = series.map((d, i) => {
    const cx = xPos(i).toFixed(1);
    const cyG = yPos(d.gdpGrowth).toFixed(1);
    const cyI = yPos(d.inflation).toFixed(1);
    const tipG = esc(`${d.year} GDP Growth: ${d.gdpGrowth.toFixed(2)}% (BPS)`);
    const tipI = esc(`${d.year} CPI Inflation: ${d.inflation.toFixed(2)}% (BPS & BI)`);
    return `
      <circle cx="${cx}" cy="${cyG}" r="4.5" fill="#0d7377" stroke="#fff" stroke-width="1.5" tabindex="0" data-tooltip="${tipG}" />
      <circle cx="${cx}" cy="${cyI}" r="4.5" fill="#b45309" stroke="#fff" stroke-width="1.5" tabindex="0" data-tooltip="${tipI}" />`;
  }).join('');

  const title = esc(opts.title || 'GDP Growth and CPI Inflation (2020–2026)');
  return `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${title}">
    <title>${title}</title>
    ${gridLines}
    <path d="${gdpPath}" fill="none" stroke="#0d7377" stroke-width="2.6" stroke-linejoin="round" />
    <path d="${infPath}" fill="none" stroke="#b45309" stroke-width="2.4" stroke-dasharray="6 3" stroke-linejoin="round" />
    ${xLabels}
    ${points}
  </svg>`;
}

export function renderGroupedBarChart(series, unit = 'USD Bn') {
  const width = 640;
  const height = 270;
  const pad = { top: 22, right: 20, bottom: 34, left: 50 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const isPct = unit === '% YoY';
  const values = series.flatMap((d) => isPct ? [d.exportYoY, d.importYoY] : [d.exportsUsdBn, d.importsUsdBn]);
  const minVal = isPct ? Math.min(-20, Math.floor(Math.min(...values) / 10) * 10) : 0;
  const maxVal = isPct ? Math.max(45, Math.ceil(Math.max(...values) / 10) * 10) : 320;

  const yPos = (v) => pad.top + ((maxVal - v) / (maxVal - minVal)) * innerH;
  const zeroY = yPos(0);

  const ticks = isPct ? [-20, 0, 20, 40] : [0, 80, 160, 240, 320];
  const grid = ticks.map((t) => {
    const y = yPos(t).toFixed(1);
    return `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="${t === 0 ? '#94a3b8' : '#e2e8f0'}" />
      <text x="${pad.left - 8}" y="${Number(y) + 4}" text-anchor="end" font-size="11" fill="#475569">${isPct ? `${t}%` : `$${t}B`}</text>`;
  }).join('');

  const slotW = innerW / series.length;
  const barW = Math.min(24, slotW * 0.34);

  const bars = series.map((d, i) => {
    const cx = pad.left + i * slotW + slotW / 2;
    const v1 = isPct ? d.exportYoY : d.exportsUsdBn;
    const v2 = isPct ? d.importYoY : d.importsUsdBn;

    const rectFor = (val, xOffset, color, label) => {
      const y1 = yPos(Math.max(val, 0));
      const y2 = yPos(Math.min(val, 0));
      const h = Math.max(2, Math.abs(y2 - y1));
      const y = val >= 0 ? y1 : zeroY;
      const tip = esc(`${d.year} ${label}: ${isPct ? `${val.toFixed(1)}% YoY` : `$${val.toFixed(1)}B`} (BPS Trade)`);
      return `<rect x="${(cx + xOffset).toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${color}" tabindex="0" data-tooltip="${tip}" />`;
    };

    return `
      ${rectFor(v1, -barW - 2, '#0d7377', 'Exports')}
      ${rectFor(v2, 2, '#0f2537', 'Imports')}
      <text x="${cx.toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">${d.year}</text>`;
  }).join('');

  return `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Merchandise Exports and Imports">
    <title>Merchandise Exports and Imports (${unit})</title>
    ${grid}
    ${bars}
  </svg>`;
}

export function renderHorizontalBars(items, opts = {}) {
  const width = 560;
  const rowH = 34;
  const pad = { top: 8, right: 64, bottom: 10, left: 175 };
  const height = pad.top + pad.bottom + items.length * rowH;
  const innerW = width - pad.left - pad.right;
  const maxVal = opts.maxVal || Math.max(...items.map((d) => d.value), 1) * 1.12;
  const color = opts.color || '#0d7377';

  const rows = items.map((item, idx) => {
    const y = pad.top + idx * rowH;
    const barW = Math.max(3, (item.value / maxVal) * innerW);
    const tip = esc(`${item.label}: ${item.display} (${item.source || 'BPS 2026'})`);
    return `
      <text x="${pad.left - 10}" y="${y + 18}" text-anchor="end" font-size="12" font-weight="600" fill="#0f2537">${esc(item.label)}</text>
      <rect x="${pad.left}" y="${y + 5}" width="${innerW}" height="18" rx="4" fill="#f1f4f8" />
      <rect x="${pad.left}" y="${y + 5}" width="${barW.toFixed(1)}" height="18" rx="4" fill="${item.color || color}" tabindex="0" data-tooltip="${tip}" />
      <text x="${(pad.left + barW + 8).toFixed(1)}" y="${y + 18}" font-size="11.5" font-weight="700" fill="#0f2537">${esc(item.display)}</text>`;
  }).join('');

  return `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.title || 'Comparison bar chart')}">
    <title>${esc(opts.title || 'Comparison bar chart')}</title>
    ${rows}
  </svg>`;
}

export function renderPopulationPyramid(cohorts) {
  const width = 620;
  const rowH = 30;
  const pad = { top: 24, right: 24, bottom: 24, left: 24 };
  const height = pad.top + pad.bottom + cohorts.length * rowH;
  const centerX = width / 2;
  const labelGap = 32;
  const maxHalfW = centerX - pad.left - labelGap;
  const maxPop = 25;

  const rows = [...cohorts].reverse().map((c, idx) => {
    const y = pad.top + idx * rowH;
    const mW = (c.maleM / maxPop) * maxHalfW;
    const fW = (c.femaleM / maxPop) * maxHalfW;
    const tipM = esc(`Age ${c.age} Male: ${c.maleM.toFixed(1)}M (BPS Projection 2026)`);
    const tipF = esc(`Age ${c.age} Female: ${c.femaleM.toFixed(1)}M (BPS Projection 2026)`);
    return `
      <rect x="${(centerX - labelGap - mW).toFixed(1)}" y="${y + 4}" width="${mW.toFixed(1)}" height="18" rx="3" fill="#0f2537" tabindex="0" data-tooltip="${tipM}" />
      <text x="${(centerX - labelGap - mW - 6).toFixed(1)}" y="${y + 17}" text-anchor="end" font-size="10.5" fill="#475569">${c.maleM.toFixed(1)}M</text>
      <text x="${centerX}" y="${y + 17}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f2537">${esc(c.age)}</text>
      <rect x="${(centerX + labelGap).toFixed(1)}" y="${y + 4}" width="${fW.toFixed(1)}" height="18" rx="3" fill="#0d7377" tabindex="0" data-tooltip="${tipF}" />
      <text x="${(centerX + labelGap + fW + 6).toFixed(1)}" y="${y + 17}" text-anchor="start" font-size="10.5" fill="#475569">${c.femaleM.toFixed(1)}M</text>`;
  }).join('');

  return `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Indonesia Population Pyramid 2026">
    <title>Indonesia Population Pyramid by Age Cohort (2026)</title>
    <text x="${centerX - labelGap - 10}" y="14" text-anchor="end" font-size="11" font-weight="700" fill="#0f2537">Male (Millions)</text>
    <text x="${centerX + labelGap + 10}" y="14" text-anchor="start" font-size="11" font-weight="700" fill="#0d7377">Female (Millions)</text>
    ${rows}
  </svg>`;
}
