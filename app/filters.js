// Search, filter and sort for the deal list. Pure functions over the deal
// array: the list view owns the current state, this file owns the rules.
import { dealScore, discountPct, saved } from './score.js';

export const SORTS = [
  { id: 'score', label: 'Deal Score: best first' },
  { id: 'pct', label: 'Biggest % off' },
  { id: 'saved', label: 'Most money saved' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
];

export function defaultState() {
  return { query: '', category: 'All', store: 'All stores', minPct: 0, sort: 'score' };
}

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All stores' && d.store !== state.store) return false;
    if (discountPct(d) < state.minPct) return false;
    if (q) {
      const hay = `${d.name} ${d.brand} ${d.category} ${d.store} ${d.blurb}`.toLowerCase();
      if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });
  const by = {
    score: (a, b) => dealScore(b) - dealScore(a) || discountPct(b) - discountPct(a),
    pct: (a, b) => discountPct(b) - discountPct(a) || dealScore(b) - dealScore(a),
    saved: (a, b) => saved(b) - saved(a) || dealScore(b) - dealScore(a),
    'price-asc': (a, b) => a.sale - b.sale,
    'price-desc': (a, b) => b.sale - a.sale,
  }[state.sort] || ((a, b) => dealScore(b) - dealScore(a));
  return [...out].sort(by);
}

// Read filter state from the hash so a filtered view is a shareable link:
//   #/?cat=TVs&min=40&sort=pct&q=oled
export function stateFromHash(hash) {
  const state = defaultState();
  const query = hash.startsWith('#/?') ? hash.slice(3) : '';
  for (const [k, v] of new URLSearchParams(query)) {
    if (k === 'q') state.query = v;
    if (k === 'cat') state.category = v;
    if (k === 'store') state.store = v;
    if (k === 'min') state.minPct = Math.max(0, Math.min(90, Number(v) || 0));
    if (k === 'sort') state.sort = v;
  }
  return state;
}

export function stateToHash(state) {
  const p = new URLSearchParams();
  if (state.query) p.set('q', state.query);
  if (state.category !== 'All') p.set('cat', state.category);
  if (state.store !== 'All stores') p.set('store', state.store);
  if (state.minPct) p.set('min', String(state.minPct));
  if (state.sort !== 'score') p.set('sort', state.sort);
  const s = p.toString();
  return s ? `#/?${s}` : '#/';
}
