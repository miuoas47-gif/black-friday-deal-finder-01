// Black Friday Beacon — renders the deals, filters, sorts and detail pages.
// No network: every deal comes from deals.js, a file in this same folder.

import { deals, COMPARED_AT, CHECKED_LABEL } from "./deals.js";

const SIGNAL_LABEL = {
  low: "All-time low",
  strong: "Strong deal",
  good: "Good deal",
  modest: "Modest deal",
  watch: "Check the list price",
};

const grid = document.getElementById("deals");
const detail = document.getElementById("detail");
const count = document.getElementById("count");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const minDiscountSelect = document.getElementById("min-discount");
const sortSelect = document.getElementById("sort");

function discountOf(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

function savingOf(deal) {
  return deal.was - deal.price;
}

function money(amount) {
  return "$" + amount.toFixed(2).replace(/\.00$/, "");
}

function fillSelect(select, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

fillSelect(categorySelect, [...new Set(deals.map((d) => d.category))].sort());
fillSelect(storeSelect, [...new Set(deals.map((d) => d.store))].sort());

function renderStats() {
  const totalSaving = deals.reduce((sum, d) => sum + savingOf(d), 0);
  const avgDiscount = Math.round(
    deals.reduce((sum, d) => sum + discountOf(d), 0) / deals.length,
  );
  const biggest = deals.reduce((best, d) =>
    savingOf(d) > savingOf(best) ? d : best, deals[0]);
  const lows = deals.filter((d) => d.signal === "low").length;
  document.getElementById("stats").innerHTML =
    `<div class="stat"><b>${deals.length}</b><span>verified deals</span></div>` +
    `<div class="stat"><b>${avgDiscount}%</b><span>average discount</span></div>` +
    `<div class="stat"><b>${money(totalSaving)}</b><span>total savings on this page</span></div>` +
    `<div class="stat"><b>${money(savingOf(biggest))}</b><span>biggest single saving</span></div>` +
    `<div class="stat"><b>${lows}</b><span>all-time lows</span></div>`;
}

function dealCard(deal) {
  const article = document.createElement("article");
  article.className = "deal";
  article.innerHTML =
    `<div class="deal-top">` +
      `<span class="chip store">${deal.store}</span>` +
      `<span class="pct">${discountOf(deal)}% off</span>` +
    `</div>` +
    `<h3><a href="#/deal/${deal.id}">${deal.title}</a></h3>` +
    `<p class="category">${deal.category}</p>` +
    `<p class="prices"><span class="now">${money(deal.price)}</span>` +
    `<span class="was">${money(deal.was)}</span>` +
    `<span class="save">Save ${money(savingOf(deal))}</span></p>` +
    `<p class="verdict ${deal.signal}"><b>${SIGNAL_LABEL[deal.signal]}</b>${deal.evidence}</p>` +
    `<p class="checked">Checked ${CHECKED_LABEL} &middot; ${deal.source}</p>`;
  const link = document.createElement("a");
  link.className = "store-link";
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = `View at ${deal.store} \u2192`;
  article.appendChild(link);
  return article;
}

function currentFilters() {
  return {
    query: searchInput.value.trim().toLowerCase(),
    category: categorySelect.value,
    store: storeSelect.value,
    minDiscount: Number(minDiscountSelect.value),
    sort: sortSelect.value,
  };
}

function applyFilters() {
  const f = currentFilters();
  let shown = deals.filter((d) => {
    if (f.category && d.category !== f.category) return false;
    if (f.store && d.store !== f.store) return false;
    if (discountOf(d) < f.minDiscount) return false;
    if (f.query) {
      const hay = `${d.title} ${d.store} ${d.category} ${d.source}`.toLowerCase();
      if (!f.query.split(/\s+/).every((word) => hay.includes(word))) return false;
    }
    return true;
  });
  const sorters = {
    discount: (a, b) => discountOf(b) - discountOf(a) || savingOf(b) - savingOf(a),
    saving: (a, b) => savingOf(b) - savingOf(a),
    price: (a, b) => a.price - b.price,
    name: (a, b) => a.title.localeCompare(b.title),
  };
  shown = [...shown].sort(sorters[f.sort]);
  grid.replaceChildren(...shown.map(dealCard));
  count.textContent = shown.length === deals.length
    ? `Showing all ${deals.length} deals, sorted by ${sortSelect.options[sortSelect.selectedIndex].text.toLowerCase()}.`
    : `Showing ${shown.length} of ${deals.length} deals.`;
  if (shown.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No deals match those filters. Try clearing the search or lowering the discount.";
    grid.appendChild(empty);
  }
}

function renderDetail(id) {
  const deal = deals.find((d) => d.id === id);
  if (!deal) {
    detail.hidden = true;
    grid.hidden = false;
    return;
  }
  grid.hidden = true;
  detail.hidden = false;
  detail.innerHTML =
    `<p><a class="back" href="#/">&larr; Back to all deals</a></p>` +
    `<div class="deal-top"><span class="chip store">${deal.store}</span>` +
    `<span class="pct">${discountOf(deal)}% off</span></div>` +
    `<h2>${deal.title}</h2>` +
    `<p class="category">${deal.category} &middot; ${deal.store}</p>` +
    `<p class="prices"><span class="now">${money(deal.price)}</span>` +
    `<span class="was">${money(deal.was)}</span>` +
    `<span class="save">Save ${money(savingOf(deal))}</span></p>` +
    `<p class="verdict ${deal.signal}"><b>${SIGNAL_LABEL[deal.signal]}</b>${deal.evidence}</p>` +
    `<p class="checked">Price checked ${CHECKED_LABEL}. Source: ${deal.source}.</p>` +
    `<p><a class="store-link" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} &rarr;</a></p>`;
  const others = COMPARED_AT[deal.id];
  if (others && others.length > 0) {
    const rows = [{ store: deal.store, price: deal.price, was: deal.was, url: deal.url }, ...others]
      .sort((a, b) => a.price - b.price);
    const best = rows[0].price;
    const section = document.createElement("section");
    section.className = "compare";
    section.innerHTML = `<h3>Same product, compared across stores</h3>`;
    const table = document.createElement("table");
    table.innerHTML = `<thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th></th></tr></thead>`;
    const body = document.createElement("tbody");
    for (const row of rows) {
      const tr = document.createElement("tr");
      const bestCell = row.price === best ? `<td class="best">Cheapest</td>` : "<td></td>";
      tr.innerHTML =
        `<td><a href="${row.url}" target="_blank" rel="noopener">${row.store}</a></td>` +
        `<td>${money(row.price)}</td><td>${money(row.was)}</td>${bestCell}`;
      body.appendChild(tr);
    }
    table.appendChild(body);
    section.appendChild(table);
    detail.appendChild(section);
  }
  window.scrollTo(0, 0);
}

function route() {
  const match = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    renderDetail(match[1]);
  } else {
    detail.hidden = true;
    grid.hidden = false;
    applyFilters();
  }
}

// A shared link can carry the search and filters, e.g. ?q=lego&min=40.
const shared = new URLSearchParams(location.search);
if (shared.get("q")) searchInput.value = shared.get("q");
if (shared.get("category")) categorySelect.value = shared.get("category");
if (shared.get("store")) storeSelect.value = shared.get("store");
if (shared.get("min")) minDiscountSelect.value = shared.get("min");
if (shared.get("sort")) sortSelect.value = shared.get("sort");

for (const el of [searchInput, categorySelect, storeSelect, minDiscountSelect, sortSelect]) {
  el.addEventListener("input", () => {
    if (location.hash.startsWith("#/deal/")) location.hash = "#/";
    applyFilters();
  });
}
window.addEventListener("hashchange", route);

renderStats();
route();
