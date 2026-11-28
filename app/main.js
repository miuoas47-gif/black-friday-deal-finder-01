// PriceHound boot: reads the hash, renders the list or a deal page, and keeps
// the filter controls in sync. All state lives in the URL hash, so a filtered
// view is a link you can share and the back button works.
import { DEALS, CATEGORIES, STORES } from './data.js';
import { applyFilters, defaultState, stateFromHash, stateToHash } from './filters.js';
import { renderList, renderDetail, renderStats, renderMethod } from './views.js';

const listEl = document.getElementById('list');
const detailEl = document.getElementById('detail');
const methodEl = document.getElementById('method');
const statsEl = document.getElementById('stats');
const searchEl = document.getElementById('search');
const catEl = document.getElementById('category');
const storeEl = document.getElementById('store');
const minEl = document.getElementById('min-pct');
const sortEl = document.getElementById('sort');

for (const c of CATEGORIES) {
  const o = document.createElement('option');
  o.value = c; o.textContent = c === 'All' ? 'All categories' : c;
  catEl.appendChild(o);
}
for (const s of STORES) {
  const o = document.createElement('option');
  o.value = s; o.textContent = s;
  storeEl.appendChild(o);
}

let state = defaultState();

function syncControls() {
  searchEl.value = state.query;
  catEl.value = state.category;
  storeEl.value = state.store;
  minEl.value = String(state.minPct);
  sortEl.value = state.sort;
}

function route() {
  const hash = location.hash || '#/';
  const dealMatch = hash.match(/^#\/deal\/([\w-]+)$/);
  if (dealMatch) {
    const deal = DEALS.find((d) => d.id === dealMatch[1]);
    if (deal) {
      listEl.hidden = true;
      document.getElementById('filters').hidden = true;
      detailEl.hidden = false;
      methodEl.hidden = true;
      renderDetail(detailEl, deal);
      document.title = `${deal.name} — PriceHound`;
      window.scrollTo(0, 0);
      return;
    }
  }
  state = stateFromHash(hash);
  syncControls();
  detailEl.hidden = true;
  methodEl.hidden = false;
  document.getElementById('filters').hidden = false;
  listEl.hidden = false;
  renderList(listEl, applyFilters(DEALS, state), state);
  document.title = 'PriceHound — Black Friday Deal Finder 2026';
}

function pushState() {
  const next = stateToHash(state);
  if (next !== (location.hash || '#/')) history.pushState(null, '', next);
  route();
}

let searchTimer = 0;
searchEl.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { state.query = searchEl.value; pushState(); }, 150);
});
catEl.addEventListener('change', () => { state.category = catEl.value; pushState(); });
storeEl.addEventListener('change', () => { state.store = storeEl.value; pushState(); });
minEl.addEventListener('change', () => { state.minPct = Number(minEl.value); pushState(); });
sortEl.addEventListener('change', () => { state.sort = sortEl.value; pushState(); });
document.getElementById('clear-filters').addEventListener('click', () => {
  state = defaultState();
  history.pushState(null, '', '#/');
  route();
});
window.addEventListener('hashchange', route);

renderStats(statsEl);
renderMethod(methodEl);
route();
