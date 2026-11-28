import {
  renderOverview,
  renderEconomy,
  renderDemographics,
  renderRegions,
  renderExplorer,
} from './views-pages.js';

const VIEWS = {
  overview: { title: 'Overview', render: renderOverview },
  economy: { title: 'Economy & Trade', render: renderEconomy },
  demographics: { title: 'Demographics & Labor', render: renderDemographics },
  regions: { title: 'Regional Atlas', render: renderRegions },
  explorer: { title: 'Data Explorer', render: renderExplorer },
};

const state = {
  view: 'overview',
  econRange: '2020-2026',
  econUnit: 'USD Bn',
  regionMetric: 'grdpSharePct',
  selectedRegion: 'java',
  explorerQuery: '',
  explorerCategory: 'All',
  explorerSortKey: 'id',
  explorerSortDir: 'asc',
};

function readViewFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const v = params.get('view');
  return v && VIEWS[v] ? v : 'overview';
}

function updateNavActive(view) {
  document.querySelectorAll('[data-view]').forEach((el) => {
    const isActive = el.dataset.view === view;
    el.classList.toggle('active', isActive);
    if (isActive) {
      el.setAttribute('aria-current', 'page');
    } else {
      el.removeAttribute('aria-current');
    }
  });
}

function renderApp() {
  const root = document.getElementById('app-main');
  const viewCfg = VIEWS[state.view] || VIEWS.overview;
  document.title = `${viewCfg.title} · Nusantara Data`;
  updateNavActive(state.view);
  viewCfg.render(root, state, renderApp);
}

function navigateTo(view, push = true) {
  if (!VIEWS[view]) return;
  state.view = view;
  if (push) {
    const url = new URL(window.location.href);
    url.searchParams.set('view', view);
    window.history.pushState({ view }, '', url);
  }
  renderApp();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function setupTooltip() {
  const tip = document.getElementById('chart-tooltip');
  if (!tip) return;

  const show = (text, x, y) => {
    tip.textContent = text;
    tip.classList.add('visible');
    tip.setAttribute('aria-hidden', 'false');
    const left = Math.min(window.innerWidth - 250, Math.max(12, x + 12));
    const top = Math.max(12, y - 34);
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  };

  const hide = () => {
    tip.classList.remove('visible');
    tip.setAttribute('aria-hidden', 'true');
  };

  document.addEventListener('pointerover', (e) => {
    const target = e.target.closest('[data-tooltip]');
    if (target) show(target.dataset.tooltip, e.clientX, e.clientY);
  });

  document.addEventListener('pointerout', (e) => {
    if (e.target.closest('[data-tooltip]')) hide();
  });

  document.addEventListener('focusin', (e) => {
    const target = e.target.closest('[data-tooltip]');
    if (target) {
      const rect = target.getBoundingClientRect();
      show(target.dataset.tooltip, rect.left + rect.width / 2, rect.top);
    }
  });

  document.addEventListener('focusout', (e) => {
    if (e.target.closest('[data-tooltip]')) hide();
  });
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-view]');
  if (!link) return;
  e.preventDefault();
  navigateTo(link.dataset.view);
});

window.addEventListener('popstate', () => {
  state.view = readViewFromUrl();
  renderApp();
});

state.view = readViewFromUrl();
setupTooltip();
renderApp();
