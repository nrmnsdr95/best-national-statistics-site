import {
  OVERVIEW_KPIS,
  MACRO_SERIES,
  SECTOR_GDP,
  CPI_BASKET,
  LATEST_RELEASES,
  POPULATION_PYRAMID,
  DEMOGRAPHIC_METRICS,
  EDUCATION_ATTAINMENT,
  REGIONS,
  EXPLORER_INDICATORS,
} from './data-indicators.js';
import {
  renderDualLineChart,
  renderGroupedBarChart,
  renderHorizontalBars,
  renderPopulationPyramid,
} from './charts-svg.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function renderOverview(root) {
  const kpiCards = OVERVIEW_KPIS.map((k) => `
    <article class="kpi-card ${k.tone === 'amber' ? 'accent-amber' : ''}">
      <div class="kpi-label">${esc(k.label)}</div>
      <div class="kpi-value">${esc(k.value)}</div>
      <div class="kpi-meta">
        <span class="kpi-delta ${k.tone === 'amber' ? 'warn' : ''}">${esc(k.delta)}</span>
        <span>${esc(k.period)}</span>
      </div>
      <div class="source-tag">Source: ${esc(k.source)}</div>
    </article>`).join('');

  const releasesRows = LATEST_RELEASES.map((r) => `
    <tr>
      <td>${esc(r.date)}</td>
      <td><strong>${esc(r.title)}</strong></td>
      <td><span class="pill">${esc(r.category)}</span></td>
      <td class="num"><strong>${esc(r.headline)}</strong></td>
      <td>${esc(r.source)}</td>
    </tr>`).join('');

  const regionBars = REGIONS.map((r) => ({
    label: r.name,
    value: r.grdpSharePct,
    display: `${r.grdpSharePct}% ($${r.grdpUsdBn}B)`,
    source: r.source,
  }));

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">National Statistical Overview</h1>
        <p class="page-subtitle">Key macroeconomic, demographic, and sustainability indicators for the Republic of Indonesia (2020–2026).</p>
      </div>
    </div>

    <section class="kpi-grid" aria-label="Executive key performance indicators">
      ${kpiCards}
    </section>

    <div class="grid-2">
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">GDP Growth vs. CPI Inflation (2020–2026)</h2>
          <span class="panel-source">BPS &amp; Bank Indonesia 2026</span>
        </div>
        <div class="chart-legend">
          <span class="legend-item"><span class="legend-swatch" style="background:#0d7377"></span>Real GDP Growth (% YoY)</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#b45309"></span>CPI Inflation (% YoY)</span>
        </div>
        <div class="chart-wrap">${renderDualLineChart(MACRO_SERIES)}</div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">Regional GRDP Share Snapshot</h2>
          <span class="panel-source">BPS Regional Accounts 2026</span>
        </div>
        <div class="chart-wrap">
          ${renderHorizontalBars(regionBars, { title: 'Regional GRDP Share 2026', maxVal: 65 })}
        </div>
      </section>
    </div>

    <section class="panel">
      <div class="panel-head">
        <h2 class="panel-title">Latest Official Statistical Releases</h2>
        <span class="panel-source">Verified National Releases · Oct–Nov 2026</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Release Date</th>
              <th>Publication</th>
              <th>Domain</th>
              <th class="num">Headline Figure</th>
              <th>Agency</th>
            </tr>
          </thead>
          <tbody>${releasesRows}</tbody>
        </table>
      </div>
      <div class="methodology-note">
        <strong>Upcoming Release Calendar &amp; Methodology:</strong> Dec 02, 2026 — November CPI Inflation (BPS); Dec 15, 2026 — November Trade Balance (BPS); Feb 05, 2027 — Q4 &amp; Full-Year 2026 GDP. All national accounts follow SNA 2008 chained-volume methodology (base year 2010=100).
      </div>
    </section>`;
}

export function renderEconomy(root, state, rerender) {
  const range = state.econRange || '2020-2026';
  const unit = state.econUnit || 'USD Bn';
  const filteredSeries = range === '2023-2026'
    ? MACRO_SERIES.filter((d) => d.year >= 2023)
    : MACRO_SERIES;

  const sectorBars = SECTOR_GDP.map((s) => ({
    label: s.sector,
    value: unit === '% YoY' ? s.yoy : s.usdBn,
    display: unit === '% YoY' ? `${s.yoy.toFixed(2)}%` : `$${s.usdBn.toFixed(1)}B`,
    source: s.source,
    color: '#0f2537',
  }));

  const cpiRows = CPI_BASKET.map((c) => `
    <tr>
      <td>${esc(c.group)}</td>
      <td class="num">${c.weightPct.toFixed(1)}%</td>
      <td class="num">${c.yoy.toFixed(2)}%</td>
      <td>${esc(c.source)}</td>
    </tr>`).join('');

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Economy &amp; External Trade</h1>
        <p class="page-subtitle">Sectoral GDP performance, merchandise trade balance, and consumer price basket weights.</p>
      </div>
      <div class="toolbar">
        <div class="segmented" role="group" aria-label="Year range">
          <button class="seg-btn ${range === '2020-2026' ? 'active' : ''}" data-range="2020-2026">2020–2026</button>
          <button class="seg-btn ${range === '2023-2026' ? 'active' : ''}" data-range="2023-2026">2023–2026</button>
        </div>
        <div class="segmented" role="group" aria-label="Display unit">
          <button class="seg-btn ${unit === 'USD Bn' ? 'active' : ''}" data-unit="USD Bn">USD Bn</button>
          <button class="seg-btn ${unit === '% YoY' ? 'active' : ''}" data-unit="% YoY">% YoY</button>
        </div>
      </div>
    </div>

    <div class="grid-equal">
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">Merchandise Exports &amp; Imports (${esc(range)})</h2>
          <span class="panel-source">BPS Trade Statistics 2026</span>
        </div>
        <div class="chart-legend">
          <span class="legend-item"><span class="legend-swatch" style="background:#0d7377"></span>Exports (${esc(unit)})</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#0f2537"></span>Imports (${esc(unit)})</span>
        </div>
        <div class="chart-wrap">${renderGroupedBarChart(filteredSeries, unit)}</div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">GDP by Major Sector (${esc(unit)})</h2>
          <span class="panel-source">BPS &amp; Bank Indonesia Q3 2026</span>
        </div>
        <div class="chart-wrap">
          ${renderHorizontalBars(sectorBars, { title: `GDP by Sector (${unit})` })}
        </div>
      </section>
    </div>

    <section class="panel">
      <div class="panel-head">
        <h2 class="panel-title">CPI Basket Breakdown (October 2026)</h2>
        <span class="panel-source">BPS Consumer Price Survey 2026</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Expenditure Group</th>
              <th class="num">Basket Weight</th>
              <th class="num">Inflation (YoY)</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>${cpiRows}</tbody>
        </table>
      </div>
    </section>`;

  root.querySelectorAll('[data-range]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.econRange = btn.dataset.range;
      rerender();
    });
  });
  root.querySelectorAll('[data-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.econUnit = btn.dataset.unit;
      rerender();
    });
  });
}

export function renderDemographics(root) {
  const metricCards = DEMOGRAPHIC_METRICS.map((m) => `
    <article class="kpi-card">
      <div class="kpi-label">${esc(m.label)}</div>
      <div class="kpi-value">${esc(m.value)}</div>
      <div class="kpi-meta"><span>${esc(m.note)}</span></div>
      <div class="source-tag">Source: ${esc(m.source)}</div>
    </article>`).join('');

  const eduBars = EDUCATION_ATTAINMENT.map((e) => ({
    label: e.level,
    value: e.sharePct,
    display: `${e.sharePct.toFixed(1)}%`,
    source: e.source,
    color: '#0d7377',
  }));

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Demographics &amp; Labor Force</h1>
        <p class="page-subtitle">Age-sex population structure, labor force participation, urbanization, and educational attainment (2026).</p>
      </div>
    </div>

    <section class="kpi-grid kpi-grid-4">${metricCards}</section>

    <div class="grid-equal">
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">Population Pyramid (284.7M Total)</h2>
          <span class="panel-source">BPS Population Projection 2026</span>
        </div>
        <div class="chart-wrap">${renderPopulationPyramid(POPULATION_PYRAMID)}</div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">Educational Attainment (Population 25+)</h2>
          <span class="panel-source">BPS Susenas 2026</span>
        </div>
        <div class="chart-wrap">
          ${renderHorizontalBars(eduBars, { title: 'Educational Attainment Share 2026', maxVal: 42 })}
        </div>
      </section>
    </div>`;
}

export function renderRegions(root, state, rerender) {
  const metric = state.regionMetric || 'grdpSharePct';
  const selectedId = state.selectedRegion || 'java';

  const metricMeta = {
    grdpSharePct: { label: 'GRDP Share (%)', format: (r) => `${r.grdpSharePct.toFixed(1)}% ($${r.grdpUsdBn}B)`, color: '#0d7377', max: 65 },
    populationM: { label: 'Population (Millions)', format: (r) => `${r.populationM.toFixed(1)}M`, color: '#0f2537', max: 175 },
    hdi: { label: 'Human Development Index', format: (r) => r.hdi.toFixed(1), color: '#0d7377', max: 85 },
    povertyPct: { label: 'Poverty Rate (%)', format: (r) => `${r.povertyPct.toFixed(2)}%`, color: '#b45309', max: 22 },
  }[metric];

  const cards = REGIONS.map((r) => `
    <div class="region-card ${r.id === selectedId ? 'selected' : ''}" data-region="${r.id}" tabindex="0" role="button">
      <div class="region-name">${esc(r.name)}</div>
      <div class="region-stat">${esc(metricMeta.format(r))}</div>
      <div class="region-sub">Driver: ${esc(r.driver)}</div>
      <div class="source-tag">Source: ${esc(r.source)}</div>
    </div>`).join('');

  const bars = REGIONS.map((r) => ({
    label: r.name,
    value: r[metric],
    display: metricMeta.format(r),
    source: r.source,
    color: r.id === selectedId ? '#b45309' : metricMeta.color,
  }));

  const active = REGIONS.find((r) => r.id === selectedId) || REGIONS[0];

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Regional Atlas</h1>
        <p class="page-subtitle">Macro-regional comparison across Indonesia's six island corridors (2026).</p>
      </div>
      <div class="toolbar">
        <label for="region-metric" class="kpi-label">Metric</label>
        <select id="region-metric" class="select">
          <option value="grdpSharePct" ${metric === 'grdpSharePct' ? 'selected' : ''}>GRDP Share &amp; Output</option>
          <option value="populationM" ${metric === 'populationM' ? 'selected' : ''}>Population (Millions)</option>
          <option value="hdi" ${metric === 'hdi' ? 'selected' : ''}>Human Development Index (HDI)</option>
          <option value="povertyPct" ${metric === 'povertyPct' ? 'selected' : ''}>Poverty Rate (%)</option>
        </select>
      </div>
    </div>

    <section class="region-grid">${cards}</section>

    <div class="grid-2">
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">${esc(metricMeta.label)} by Macro-Region</h2>
          <span class="panel-source">BPS Regional Accounts 2026</span>
        </div>
        <div class="chart-wrap">${renderHorizontalBars(bars, { title: metricMeta.label, maxVal: metricMeta.max })}</div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">Corridor Profile: ${esc(active.name)}</h2>
          <span class="panel-source">${esc(active.source)}</span>
        </div>
        <table class="data-table">
          <tbody>
            <tr><td>Nominal GRDP</td><td class="num"><strong>$${active.grdpUsdBn.toFixed(1)}B (${active.grdpSharePct}%)</strong></td></tr>
            <tr><td>Population</td><td class="num"><strong>${active.populationM.toFixed(1)} Million</strong></td></tr>
            <tr><td>Human Development Index</td><td class="num"><strong>${active.hdi.toFixed(1)} / 100</strong></td></tr>
            <tr><td>Poverty Rate</td><td class="num"><strong>${active.povertyPct.toFixed(2)}%</strong></td></tr>
            <tr><td>Primary Growth Driver</td><td class="num">${esc(active.driver)}</td></tr>
          </tbody>
        </table>
      </section>
    </div>`;

  root.querySelector('#region-metric').addEventListener('change', (e) => {
    state.regionMetric = e.target.value;
    rerender();
  });

  root.querySelectorAll('[data-region]').forEach((card) => {
    const select = () => {
      state.selectedRegion = card.dataset.region;
      rerender();
    };
    card.addEventListener('click', select);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        select();
      }
    });
  });
}

export function renderExplorer(root, state, rerender) {
  const query = (state.explorerQuery || '').trim().toLowerCase();
  const category = state.explorerCategory || 'All';
  const sortKey = state.explorerSortKey || 'id';
  const sortDir = state.explorerSortDir || 'asc';

  const categories = ['All', ...new Set(EXPLORER_INDICATORS.map((d) => d.category))];
  const filtered = EXPLORER_INDICATORS.filter((row) => {
    const matchCat = category === 'All' || row.category === category;
    const matchText = !query
      || row.indicator.toLowerCase().includes(query)
      || row.category.toLowerCase().includes(query)
      || row.source.toLowerCase().includes(query);
    return matchCat && matchText;
  }).sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    const cmp = typeof av === 'number' && typeof bv === 'number'
      ? av - bv
      : String(av).localeCompare(String(bv));
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const rowsHtml = filtered.length
    ? filtered.map((r) => `
      <tr>
        <td>${esc(r.indicator)}</td>
        <td><span class="pill">${esc(r.category)}</span></td>
        <td class="num"><strong>${r.latest}</strong> ${esc(r.unit)}</td>
        <td class="num">${esc(r.yoyChange)}</td>
        <td>${esc(r.period)}</td>
        <td>${esc(r.source)}</td>
      </tr>`).join('')
    : `<tr><td colspan="6">No indicators match your filter.</td></tr>`;

  const sortArrow = (k) => (sortKey === k ? (sortDir === 'asc' ? ' ▲' : ' ▼') : '');

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Statistical Data Explorer</h1>
        <p class="page-subtitle">Search, filter, sort, and export ${EXPLORER_INDICATORS.length} official Indonesian statistical series (2026).</p>
      </div>
      <div class="toolbar">
        <input id="explorer-search" class="input" type="search" placeholder="Search indicator or agency…" value="${esc(state.explorerQuery || '')}" aria-label="Search indicators">
        <select id="explorer-cat" class="select" aria-label="Filter by category">
          ${categories.map((c) => `<option value="${esc(c)}" ${c === category ? 'selected' : ''}>${esc(c)}</option>`).join('')}
        </select>
        <button id="download-csv" class="btn" type="button">Download CSV (${filtered.length})</button>
      </div>
    </div>

    <section class="panel">
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th class="sortable" data-sort="indicator">Indicator${sortArrow('indicator')}</th>
              <th class="sortable" data-sort="category">Category${sortArrow('category')}</th>
              <th class="sortable num" data-sort="latest">Latest Value${sortArrow('latest')}</th>
              <th class="num">YoY Change</th>
              <th class="sortable" data-sort="period">Period${sortArrow('period')}</th>
              <th class="sortable" data-sort="source">Source${sortArrow('source')}</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </section>`;

  const searchInput = root.querySelector('#explorer-search');
  searchInput.addEventListener('input', (e) => {
    state.explorerQuery = e.target.value;
    rerender();
    const next = document.querySelector('#explorer-search');
    if (next) {
      next.focus();
      next.setSelectionRange(next.value.length, next.value.length);
    }
  });

  root.querySelector('#explorer-cat').addEventListener('change', (e) => {
    state.explorerCategory = e.target.value;
    rerender();
  });

  root.querySelectorAll('th.sortable').forEach((th) => {
    th.addEventListener('click', () => {
      const k = th.dataset.sort;
      if (state.explorerSortKey === k) {
        state.explorerSortDir = state.explorerSortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.explorerSortKey = k;
        state.explorerSortDir = 'asc';
      }
      rerender();
    });
  });

  root.querySelector('#download-csv').addEventListener('click', () => {
    const header = ['ID', 'Indicator', 'Category', 'Latest Value', 'Unit', 'YoY Change', 'Period', 'Source'];
    const csvEscape = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [
      header.join(','),
      ...filtered.map((r) => [r.id, r.indicator, r.category, r.latest, r.unit, r.yoyChange, r.period, r.source].map(csvEscape).join(',')),
    ];
    const blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nusantara-data-indonesia-2026.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
}
