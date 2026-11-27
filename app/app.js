// Rendering, scoring and filtering for the Black Friday Deal Finder.
// Deal Score = round(0.9 * %off + min(dollars saved / 5, 20)
//   + 8 if a source calls it the best price of 2026), capped at 100.
// Verdicts: 80+ Exceptional, 65-79 Great deal, 50-64 Good deal,
// 35-49 Decent cut, under 35 Modest — compare first.
import { AS_OF, DEALS, SALE_WINDOWS, STORES } from "./deals.js";

function pctOff(d) {
  return ((d.was - d.now) / d.was) * 100;
}
function savings(d) {
  return d.was - d.now;
}
function dealScore(d) {
  const s = 0.9 * pctOff(d) + Math.min(savings(d) / 5, 20) + (d.best ? 8 : 0);
  return Math.max(0, Math.min(100, Math.round(s)));
}
function verdict(score) {
  if (score >= 80) return "Exceptional";
  if (score >= 65) return "Great deal";
  if (score >= 50) return "Good deal";
  if (score >= 35) return "Decent cut";
  return "Modest — compare first";
}
function verdictClass(score) {
  if (score >= 80) return "v-exceptional";
  if (score >= 65) return "v-great";
  if (score >= 50) return "v-good";
  if (score >= 35) return "v-decent";
  return "v-modest";
}
function money(n) {
  const parts = n.toFixed(2).split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return "$" + parts[0] + "." + parts[1];
}
function pctStr(p) {
  return p.toFixed(1) + "%";
}
function median(nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

const SCORED = DEALS.map((d) => ({
  ...d,
  pct: pctOff(d),
  save: savings(d),
  score: dealScore(d),
})).sort((a, b) => b.score - a.score || b.save - a.save || (a.product < b.product ? -1 : 1));
SCORED.forEach((d) => { d.verdict = verdict(d.score); });

const CATEGORIES = [...new Set(DEALS.map((d) => d.category))].sort();
const RETAILERS = [...new Set(DEALS.map((d) => d.retailer))].sort();

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function cardHtml(d) {
  const bestTag = d.best ? ' <span class="best-tag">★ Best price of 2026</span>' : "";
  return '<article class="card" data-category="' + esc(d.category) + '" data-retailer="' + esc(d.retailer) +
    '" data-pct="' + d.pct.toFixed(1) + '" data-save="' + d.save.toFixed(2) + '" data-price="' + d.now.toFixed(2) +
    '" data-score="' + d.score + '" data-name="' + esc(d.product.toLowerCase()) + '">' +
    "<h3>" + esc(d.product) + bestTag + "</h3>" +
    '<p class="meta">' + esc(d.brand) + " · " + esc(d.retailer) + " · Sale " + esc(d.window) + "</p>" +
    '<p class="price"><s>' + money(d.was) + "</s> <strong>" + money(d.now) + "</strong> " +
    '<span class="save">save ' + money(d.save) + " (" + pctStr(d.pct) + " off)</span></p>" +
    '<p><span class="badge ' + verdictClass(d.score) + '">Deal Score ' + d.score + " · " + d.verdict + "</span></p>" +
    '<p class="shop"><a href="' + STORES[d.retailer] + '" target="_blank" rel="noopener">Shop at ' + esc(d.retailer) + " →</a></p>" +
    '<p class="source">Checked ' + AS_OF + " · Source: " + esc(d.source) + "</p>" +
    "</article>";
}

function renderStats() {
  const totalSave = SCORED.reduce((t, d) => t + d.save, 0);
  const medPct = median(SCORED.map((d) => d.pct));
  const over50 = SCORED.filter((d) => d.pct >= 50).length;
  document.getElementById("stat-deals").textContent = SCORED.length;
  document.getElementById("stat-save").textContent = money(totalSave);
  document.getElementById("stat-median").textContent = pctStr(medPct);
  document.getElementById("stat-over50").textContent = over50;
  document.getElementById("stat-stores").textContent = RETAILERS.length;
  document.getElementById("asof").textContent = AS_OF;
}

function renderTop10() {
  const rows = SCORED.slice(0, 10).map((d, i) =>
    "<tr><td>" + (i + 1) + "</td><td>" + esc(d.product) + "</td><td>" + esc(d.retailer) + "</td><td>" +
    money(d.was) + " &rarr; <strong>" + money(d.now) + "</strong></td><td>" + money(d.save) + " (" + pctStr(d.pct) +
    ")</td><td><span class=\"badge " + verdictClass(d.score) + "\">" + d.score + " · " + d.verdict + "</span></td></tr>"
  ).join("\n");
  document.getElementById("top10-body").innerHTML = rows;
}

function renderSections() {
  const host = document.getElementById("deal-sections");
  host.innerHTML = CATEGORIES.map((cat) => {
    const deals = SCORED.filter((d) => d.category === cat);
    return "<section><h2>" + esc(cat) + ' <span class="count">(' + deals.length + " deals)</span></h2>" +
      '<div class="grid">' + deals.map(cardHtml).join("\n") + "</div></section>";
  }).join("\n");
}

function renderBestPicks() {
  document.getElementById("best-picks").innerHTML = CATEGORIES.map((cat) => {
    const d = SCORED.filter((x) => x.category === cat)[0];
    return "<li><strong>" + esc(cat) + ":</strong> " + esc(d.product) + " — " + money(d.now) +
      " (was " + money(d.was) + ", " + pctStr(d.pct) + " off, score " + d.score + ")</li>";
  }).join("\n");
}

function renderCalendar() {
  document.getElementById("calendar-body").innerHTML = SALE_WINDOWS.map((w) =>
    "<tr><td><strong>" + esc(w.retailer) + "</strong></td><td>" + esc(w.window) + "</td><td>" + esc(w.note) + "</td></tr>"
  ).join("\n");
}

function fillFilters() {
  const cat = document.getElementById("cat");
  CATEGORIES.forEach((c) => {
    const o = document.createElement("option");
    o.value = c; o.textContent = c; cat.appendChild(o);
  });
  const ret = document.getElementById("ret");
  RETAILERS.forEach((r) => {
    const o = document.createElement("option");
    o.value = r; o.textContent = r; ret.appendChild(o);
  });
}

function applyFilters() {
  const q = document.getElementById("q");
  const cat = document.getElementById("cat");
  const ret = document.getElementById("ret");
  const minpct = document.getElementById("minpct");
  const sort = document.getElementById("sort");
  const exc = document.getElementById("exc");
  const shown = document.getElementById("shown");
  const noresults = document.getElementById("noresults");
  const needle = q.value.trim().toLowerCase();
  let shownCount = 0;
  document.querySelectorAll(".card").forEach((c) => {
    const ok = (!needle || c.getAttribute("data-name").indexOf(needle) !== -1)
      && (!cat.value || c.getAttribute("data-category") === cat.value)
      && (!ret.value || c.getAttribute("data-retailer") === ret.value)
      && (parseFloat(c.getAttribute("data-pct")) >= parseFloat(minpct.value))
      && (!exc.checked || parseInt(c.getAttribute("data-score"), 10) >= 80);
    c.style.display = ok ? "" : "none";
    if (ok) shownCount++;
  });
  document.querySelectorAll("#deal-sections section").forEach((s) => {
    let any = false;
    s.querySelectorAll(".card").forEach((c) => { if (c.style.display !== "none") any = true; });
    s.style.display = any ? "" : "none";
  });
  const key = sort.value;
  const dir = key === "price" ? 1 : -1;
  const attr = key === "pct" ? "data-pct" : key === "save" ? "data-save" : key === "price" ? "data-price" : "data-score";
  document.querySelectorAll(".grid").forEach((g) => {
    const items = Array.from(g.querySelectorAll(".card"));
    items.sort((a, b) => (parseFloat(a.getAttribute(attr)) - parseFloat(b.getAttribute(attr))) * dir);
    items.forEach((c) => g.appendChild(c));
  });
  shown.textContent = shownCount;
  noresults.style.display = shownCount === 0 ? "block" : "none";
}

function readUrlParams() {
  const p = new URLSearchParams(window.location.search);
  if (p.get("q")) document.getElementById("q").value = p.get("q");
  if (p.get("cat")) document.getElementById("cat").value = p.get("cat");
  if (p.get("ret")) document.getElementById("ret").value = p.get("ret");
  if (p.get("min")) document.getElementById("minpct").value = p.get("min");
  if (p.get("sort")) document.getElementById("sort").value = p.get("sort");
  if (p.get("exc") === "1") document.getElementById("exc").checked = true;
}

renderStats();
renderTop10();
renderSections();
renderBestPicks();
renderCalendar();
fillFilters();
readUrlParams();
["q", "cat", "ret", "minpct", "sort", "exc"].forEach((id) => {
  const el = document.getElementById(id);
  el.addEventListener("input", applyFilters);
  el.addEventListener("change", applyFilters);
});
applyFilters();
// A fragment link (#finder, …) must land after the deal sections render,
// not at load time when the page is still short.
if (window.location.hash) {
  const target = document.querySelector(window.location.hash);
  if (target) target.scrollIntoView();
}
