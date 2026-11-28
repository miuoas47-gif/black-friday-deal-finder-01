// Rendering for the list view and the deal detail view. No framework: plain
// DOM building, so the first load stays small and the page works with no
// network at all.
import { DEALS, CATEGORIES, STORES, CHECKED_ON, CHECKED_NOTE, storeLink } from './data.js';
import { dealScore, scoreParts, scoreClass, discountPct, saved, formatPrice, VERDICTS } from './score.js';
import { SORTS } from './filters.js';

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function verdictChip(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="verdict verdict-${deal.verdict}" title="${esc(v.note)}">${esc(v.label)}</span>`;
}

function dealCard(deal, rank) {
  const score = dealScore(deal);
  const pct = discountPct(deal);
  return `<article class="card">
    <div class="card-top">
      <span class="rank">#${rank}</span>
      <span class="score ${scoreClass(score)}" title="Deal Score ${score}/100: ${pct}% off, $${saved(deal).toFixed(0)} saved, ${VERDICTS[deal.verdict].label}">Deal Score ${score}</span>
    </div>
    <h3><a href="#/deal/${deal.id}">${esc(deal.name)}</a></h3>
    <p class="blurb">${esc(deal.blurb)}</p>
    <div class="prices">
      <span class="sale">${formatPrice(deal.sale)}</span>
      <span class="usual">${formatPrice(deal.usual)}</span>
      <span class="save">Save ${formatPrice(saved(deal))} (${pct}%)</span>
    </div>
    <div class="meta">
      <span class="store">${esc(deal.store)}</span>
      <span class="cat">${esc(deal.category)}</span>
      ${verdictChip(deal)}
    </div>
    <p class="checked">Checked ${CHECKED_ON} · Source: ${esc(deal.source)}</p>
    <div class="actions">
      <a class="btn primary" href="${storeLink(deal.store, deal.name)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
      <a class="btn" href="#/deal/${deal.id}">Details &amp; score</a>
    </div>
  </article>`;
}

export function renderStats(el) {
  const totalSaved = DEALS.reduce((a, d) => a + saved(d), 0);
  const avgPct = Math.round(DEALS.reduce((a, d) => a + discountPct(d), 0) / DEALS.length);
  const newLows = DEALS.filter((d) => d.verdict === 'new-low').length;
  const best = [...DEALS].sort((a, b) => dealScore(b) - dealScore(a))[0];
  el.innerHTML = `
    <div class="stat"><strong>${DEALS.length}</strong><span>verified deals</span></div>
    <div class="stat"><strong>${avgPct}%</strong><span>average discount</span></div>
    <div class="stat"><strong>${formatPrice(totalSaved)}</strong><span>total savings if you bought one of each</span></div>
    <div class="stat"><strong>${newLows}</strong><span>new all-time lows</span></div>
    <div class="stat"><strong>${esc(best.name)}</strong><span>top Deal Score: ${dealScore(best)}</span></div>`;
}

export function renderList(el, deals, state) {
  el.innerHTML = deals.length === 0
    ? `<p class="empty">No deals match those filters. Loosen the discount or clear the search — every deal we list is one we verified, so we would rather show none than show a guess.</p>`
    : `<p class="count">${deals.length} deal${deals.length === 1 ? '' : 's'} · sorted by ${esc((SORTS.find((s) => s.id === state.sort) || SORTS[0]).label.toLowerCase())}</p>
       <div class="grid">${deals.map((deal) => dealCard(deal, rankOf(deal))).join('')}</div>`;
}

// Rank shown on a card is its rank by Deal Score across all deals, not its
// position in a filtered list — the number means the same thing everywhere.
export function rankOf(deal) {
  return [...DEALS].sort((a, b) => dealScore(b) - dealScore(a)).indexOf(deal) + 1;
}

export function renderDetail(el, deal) {
  const parts = scoreParts(deal);
  const pct = discountPct(deal);
  const v = VERDICTS[deal.verdict];
  const cross = deal.alsoAt.length
    ? `<section class="compare">
        <h2>Same product, other stores</h2>
        <table><thead><tr><th>Store</th><th>Price</th><th>vs this deal</th></tr></thead><tbody>
        <tr class="best-row"><td>${esc(deal.store)} (this deal)</td><td>${formatPrice(deal.sale)}</td><td>—</td></tr>
        ${deal.alsoAt.map((a) => {
          const diff = a.price - deal.sale;
          const note = diff === 0 ? 'Same price' : diff < 0 ? `${formatPrice(-diff)} cheaper` : `${formatPrice(diff)} more`;
          return `<tr><td>${esc(a.store)}</td><td>${formatPrice(a.price)}</td><td>${note}</td></tr>`;
        }).join('')}
        </tbody></table>
        <p class="fine">Other-store prices are the ones the same source reported on ${CHECKED_ON}. We list the cheapest first — if a store is missing, we did not verify a price there.</p>
      </section>`
    : '';
  el.innerHTML = `
    <p class="back"><a href="#/">← All deals</a></p>
    <article class="detail">
      <div class="detail-head">
        <div>
          <p class="crumbs">${esc(deal.category)} · ${esc(deal.brand)} · ${esc(deal.store)}</p>
          <h2>${esc(deal.name)}</h2>
          <p class="blurb">${esc(deal.blurb)}</p>
        </div>
        <div class="score-box ${scoreClass(parts.total)}">
          <strong>${parts.total}</strong><span>Deal Score / 100</span>
          <span class="rank-line">Rank #${rankOf(deal)} of ${DEALS.length}</span>
        </div>
      </div>
      <div class="prices big">
        <span class="sale">${formatPrice(deal.sale)}</span>
        <span class="usual">${formatPrice(deal.usual)}</span>
        <span class="save">Save ${formatPrice(saved(deal))} (${pct}% off)</span>
      </div>
      <p>${verdictChip(deal)} <span class="evidence">${esc(deal.evidence)}</span></p>
      <section class="breakdown">
        <h2>Why it scores ${parts.total}</h2>
        <ul>
          <li><span>Discount depth — ${pct}% off</span><span class="bar"><i style="width:${parts.discount}%"></i></span><b>${parts.discount} / 100 · × 50%</b></li>
          <li><span>Money saved — ${formatPrice(saved(deal))}</span><span class="bar"><i style="width:${parts.savings}%"></i></span><b>${parts.savings} / 100 · × 30%</b></li>
          <li><span>Verdict — ${esc(v.label)}</span><span class="bar"><i style="width:${parts.verdict}%"></i></span><b>${parts.verdict} / 100 · × 20%</b></li>
        </ul>
        <p class="fine">${esc(v.note)} A small cut on a big ticket can still score low — the score rewards price cuts, and the verdict explains the rest.</p>
      </section>
      ${cross}
      <section class="verify">
        <h2>How this price was checked</h2>
        <p>Checked <strong>${CHECKED_ON}</strong> at ${esc(deal.store)}. Source: <a href="${esc(deal.sourceUrl)}" target="_blank" rel="noopener">${esc(deal.source)}</a>, which names the store and the price. The discount is computed from the two prices shown — ${formatPrice(deal.usual)} minus ${formatPrice(deal.sale)} is ${formatPrice(saved(deal))}, which is ${pct}% off.</p>
        <div class="actions">
          <a class="btn primary" href="${storeLink(deal.store, deal.name)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
          <a class="btn" href="${esc(deal.sourceUrl)}" target="_blank" rel="noopener">Read the price source ↗</a>
        </div>
        <p class="fine">${esc(CHECKED_NOTE)}</p>
      </section>
    </article>`;
}

export function renderMethod(el) {
  el.innerHTML = `
    <h2>How Deal Score works</h2>
    <p>Every deal is ranked by one transparent score, 0–100: <strong>50%</strong> discount depth, <strong>30%</strong> money saved (log-scaled, so a $100 saving counts heavily and a $1,700 saving only a little more), and <strong>20%</strong> verdict — whether the price is a new all-time low, a strong cut, good bundle value, or just a fair deal. The parts are shown on every deal page, so you can disagree with the ranking and still use it.</p>
    <h2>How prices were checked</h2>
    <p>Each deal was found and checked on ${CHECKED_ON} against a named source that reports the store and the price — a retailer listing or a deals roundup that names the store. The site shows the source and the check date on every deal. A product, store, price or link with no source behind it is not listed. Prices change during Black Friday week; confirm at the store before you buy.</p>
    <p class="fine">PriceHound is an independent finder. It is not affiliated with Amazon, Best Buy, Walmart, Target, Dyson, Apple, Sony, Samsung, LG, Nintendo, Bose, Beats, KitchenAid, Ninja or LEGO, and it earns nothing from the links.</p>`;
}
