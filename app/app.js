// Bargain Beacon: renders the deal finder, its filters and its pages.
// No network calls: everything on screen comes from deals.js in this folder.

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function dealById(id) {
  for (var i = 0; i < DEALS.length; i++) {
    if (DEALS[i].id === id) return DEALS[i];
  }
  return null;
}

function totalSavings() {
  var sum = 0;
  for (var i = 0; i < DEALS.length; i++) sum += dollarsSaved(DEALS[i]);
  return sum;
}

function bestScore() {
  var best = 0;
  for (var i = 0; i < DEALS.length; i++) {
    var s = dealScore(DEALS[i]).score;
    if (s > best) best = s;
  }
  return best;
}

function categoryInitial(category) {
  return category.charAt(0);
}

function dealCard(deal) {
  var sc = dealScore(deal);
  return (
    '<article class="card">' +
      '<a class="card-tile cat-' + escapeHtml(deal.category.replace(/[^A-Za-z]/g, "")) + '" href="#/deal/' + deal.id + '" aria-label="' + escapeHtml(deal.name) + '">' +
        '<span class="tile-letter">' + escapeHtml(categoryInitial(deal.category)) + '</span>' +
        '<span class="tile-cat">' + escapeHtml(deal.category) + '</span>' +
      '</a>' +
      '<div class="card-body">' +
        '<h3><a href="#/deal/' + deal.id + '">' + escapeHtml(deal.name) + '</a></h3>' +
        '<p class="store">' + escapeHtml(deal.store) + ' &middot; ends ' + escapeHtml(deal.ends) + '</p>' +
        '<p class="prices"><span class="sale">' + money(deal.sale) + '</span> ' +
          '<span class="usual">' + moneyFull(deal.usual) + '</span> ' +
          '<span class="off">-' + pctText(deal) + '</span></p>' +
        '<p class="save-line">You save ' + moneyFull(dollarsSaved(deal)) + '</p>' +
        '<p class="signal signal-' + deal.signal + '">' + escapeHtml(signalLabel(deal)) + '</p>' +
        '<p class="meta">Deal Score <strong class="' + scoreClass(sc.score) + '">' + sc.score + '/100</strong> &middot; checked ' + escapeHtml(deal.checked) + '</p>' +
        '<p class="actions"><a class="btn" href="#/deal/' + deal.id + '">Why this score</a> ' +
          '<a class="btn btn-store" href="' + escapeHtml(deal.url) + '" target="_blank" rel="noopener">Shop at ' + escapeHtml(deal.store) + ' &rarr;</a></p>' +
      '</div>' +
    '</article>'
  );
}

function readFilters() {
  return {
    q: (document.getElementById("q").value || "").trim().toLowerCase(),
    cat: document.getElementById("f-cat").value,
    store: document.getElementById("f-store").value,
    minOff: parseInt(document.getElementById("f-off").value, 10) || 0,
    sort: document.getElementById("f-sort").value
  };
}

function applyFilters(list, f) {
  var out = [];
  for (var i = 0; i < list.length; i++) {
    var d = list[i];
    if (f.cat !== "all" && d.category !== f.cat) continue;
    if (f.store !== "all" && d.store !== f.store) continue;
    if (discountPct(d) < f.minOff) continue;
    if (f.q && (d.name + " " + d.store + " " + d.category).toLowerCase().indexOf(f.q) === -1) continue;
    out.push(d);
  }
  if (f.sort === "score") out.sort(function (a, b) { return dealScore(b).score - dealScore(a).score; });
  else if (f.sort === "pct") out.sort(function (a, b) { return discountPct(b) - discountPct(a); });
  else if (f.sort === "saved") out.sort(function (a, b) { return dollarsSaved(b) - dollarsSaved(a); });
  else if (f.sort === "price-asc") out.sort(function (a, b) { return a.sale - b.sale; });
  else if (f.sort === "price-desc") out.sort(function (a, b) { return b.sale - a.sale; });
  return out;
}

function optionList(values, current, allLabel) {
  var html = '<option value="all"' + (current === "all" ? " selected" : "") + '>' + escapeHtml(allLabel) + '</option>';
  for (var i = 0; i < values.length; i++) {
    html += '<option value="' + escapeHtml(values[i]) + '"' + (current === values[i] ? " selected" : "") + '>' + escapeHtml(values[i]) + '</option>';
  }
  return html;
}

function renderHome() {
  var f = { q: "", cat: "all", store: "all", minOff: 0, sort: "score" };
  var app = document.getElementById("app");
  app.innerHTML =
    '<section class="hero">' +
      '<h1>Bargain Beacon</h1>' +
      '<p class="tagline">Real Black Friday &amp; Cyber Monday deals, checked price by price — with a Deal Score you can recompute yourself.</p>' +
      '<p class="stats"><strong>' + DEALS.length + ' deals</strong> &middot; <strong>' + moneyFull(totalSavings()) + ' total savings</strong> &middot; <strong>best score ' + bestScore() + '/100</strong> &middot; <strong>4 stores</strong></p>' +
      '<p class="checked-note">Every price was read at its store or in a deals source that names the store, on 27–28 Nov 2026. Prices move — always confirm at checkout.</p>' +
    '</section>' +
    '<section class="filters" aria-label="Search and filters">' +
      '<input id="q" type="search" placeholder="Search deals — try &quot;airpods&quot; or &quot;tv&quot;" aria-label="Search deals">' +
      '<label>Category <select id="f-cat">' + optionList(CATEGORIES, "all", "All categories") + '</select></label>' +
      '<label>Store <select id="f-store">' + optionList(STORES, "all", "All stores") + '</select></label>' +
      '<label>At least <select id="f-off">' +
        '<option value="0">Any discount</option><option value="25">25% off</option><option value="40">40% off</option><option value="50">50% off</option>' +
      '</select></label>' +
      '<label>Sort by <select id="f-sort">' +
        '<option value="score">Deal Score (best first)</option><option value="pct">Biggest % off</option><option value="saved">Most dollars saved</option><option value="price-asc">Lowest price</option><option value="price-desc">Highest price</option>' +
      '</select></label>' +
    '</section>' +
    '<p class="count" id="count"></p>' +
    '<section class="grid" id="grid"></section>' +
    '<section class="explain">' +
      '<h2>How to read a deal here</h2>' +
      '<p>Each card shows the sale price, the usual price, the discount, the day the price was checked, and a Deal Score. ' +
      'The score is <a href="#/how-scored">one open formula</a> — discount size, price history, dollars saved — with its inputs printed on every deal page, so you can check the maths. ' +
      'A “Routine sale” label means what it says: the price is real, but nothing special. ' +
      '<a href="#/compare">Compare the same product across stores</a> before you buy.</p>' +
    '</section>';

  function refresh() {
    var filters = readFilters();
    var list = applyFilters(DEALS, filters);
    var grid = document.getElementById("grid");
    var html = "";
    for (var i = 0; i < list.length; i++) html += dealCard(list[i]);
    grid.innerHTML = html || '<p class="empty">No deals match those filters. Clear the search or lower the discount bar.</p>';
    document.getElementById("count").textContent =
      "Showing " + list.length + " of " + DEALS.length + " deals, sorted by " +
      document.getElementById("f-sort").selectedOptions[0].textContent.toLowerCase() + ".";
  }

  ["q", "f-cat", "f-store", "f-off", "f-sort"].forEach(function (id) {
    var el = document.getElementById(id);
    el.addEventListener("input", refresh);
    el.addEventListener("change", refresh);
  });
  refresh();
}

function scoreBar(label, value, weight) {
  return (
    '<div class="bar-row"><span class="bar-label">' + label + ' <em>(' + weight + ')</em></span>' +
    '<span class="bar"><span class="bar-fill" style="width:' + Math.round(value) + '%"></span></span>' +
    '<span class="bar-value">' + value + '/100</span></div>'
  );
}

function renderDeal(id) {
  var deal = dealById(id);
  var app = document.getElementById("app");
  if (!deal) {
    app.innerHTML = '<p class="empty">No deal with that name. <a href="#/">Back to all deals</a>.</p>';
    return;
  }
  var sc = dealScore(deal);
  app.innerHTML =
    '<p class="crumbs"><a href="#/">&larr; All deals</a> &middot; ' + escapeHtml(deal.category) + ' &middot; ' + escapeHtml(deal.store) + '</p>' +
    '<article class="detail">' +
      '<h1>' + escapeHtml(deal.name) + '</h1>' +
      '<p class="detail-store">' + escapeHtml(deal.store) + ' &middot; sale ends ' + escapeHtml(deal.ends) + '</p>' +
      '<div class="detail-cols">' +
        '<div class="price-box">' +
          '<p class="big-sale">' + moneyFull(deal.sale) + '</p>' +
          '<p>Usual price <s>' + moneyFull(deal.usual) + '</s></p>' +
          '<p class="big-off">-' + pctText(deal) + ' &middot; you save ' + moneyFull(dollarsSaved(deal)) + '</p>' +
          '<p class="signal signal-' + deal.signal + '">' + escapeHtml(signalLabel(deal)) + '</p>' +
          '<p class="signal-note">' + escapeHtml(deal.signalNote) + '</p>' +
          '<p><a class="btn btn-store btn-big" href="' + escapeHtml(deal.url) + '" target="_blank" rel="noopener">Shop this deal at ' + escapeHtml(deal.store) + ' &rarr;</a></p>' +
          '<p class="note">' + escapeHtml(deal.note) + '</p>' +
        '</div>' +
        '<div class="score-box">' +
          '<h2>Deal Score: <span class="' + scoreClass(sc.score) + '">' + sc.score + ' / 100</span></h2>' +
          '<p class="formula">Score = 0.50 &times; Discount + 0.30 &times; Price history + 0.20 &times; Savings</p>' +
          scoreBar("Discount (" + pctText(deal) + " off)", sc.discount, "50%") +
          scoreBar("Price history (" + escapeHtml(signalLabel(deal)) + ")", sc.history, "30%") +
          scoreBar("Savings (" + moneyFull(dollarsSaved(deal)) + " saved)", sc.savings, "20%") +
          '<p class="recompute">Recompute it: discount ' + Math.round(discountPct(deal) * 10) / 10 + '% &rarr; min(%, 70)/70&times;100 = ' + sc.discount +
          '; history ' + escapeHtml(deal.signal) + ' = ' + sc.history +
          '; saved ' + moneyFull(dollarsSaved(deal)) + ' &rarr; min($, 500)/500&times;100 = ' + sc.savings +
          '; 0.5&times;' + sc.discount + ' + 0.3&times;' + sc.history + ' + 0.2&times;' + sc.savings + ' = ' + sc.score + '.</p>' +
          '<p><a href="#/how-scored">How the Deal Score works &rarr;</a></p>' +
        '</div>' +
      '</div>' +
      '<section class="provenance">' +
        '<h2>Where this price was checked</h2>' +
        '<p><strong>Checked:</strong> ' + escapeHtml(deal.checked) + '</p>' +
        '<p><strong>Source:</strong> ' + escapeHtml(deal.source) + '</p>' +
        '<p><strong>Store link:</strong> <a href="' + escapeHtml(deal.url) + '" target="_blank" rel="noopener">' + escapeHtml(deal.url) + '</a></p>' +
        '<p>Prices move during Black Friday weekend — confirm the price at checkout before you pay.</p>' +
      '</section>' +
    '</article>';
}

function renderCompare() {
  var html = '<h1>Same product, several stores</h1>' +
    '<p class="lede">One product can cost different amounts at different stores on the same day. These are the products we found at more than one store, with the price each store showed on 27–28 Nov 2026.</p>';
  for (var g = 0; g < COMPARE_GROUPS.length; g++) {
    var group = COMPARE_GROUPS[g];
    html += '<section class="compare-group"><h2>' + escapeHtml(group.product) + '</h2><table><thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Discount</th><th>Verdict</th><th></th></tr></thead><tbody>';
    var best = null;
    for (var i = 0; i < group.rows.length; i++) {
      if (best === null || group.rows[i].price < best) best = group.rows[i].price;
    }
    for (var j = 0; j < group.rows.length; j++) {
      var row = group.rows[j];
      var pct = Math.round((1 - row.price / row.usual) * 100);
      html += '<tr' + (row.price === best ? ' class="best-row"' : '') + '><td>' + escapeHtml(row.store) + '</td><td><strong>' + moneyFull(row.price) + '</strong></td><td><s>' + moneyFull(row.usual) + '</s></td><td>-' + pct + '%</td><td>' + escapeHtml(row.note) + '</td><td><a class="btn btn-store" href="' + escapeHtml(row.url) + '" target="_blank" rel="noopener">Shop &rarr;</a></td></tr>';
    }
    html += '</tbody></table></section>';
  }
  html += '<p><a href="#/">&larr; Back to all deals</a></p>';
  document.getElementById("app").innerHTML = html;
}

function renderHowScored() {
  document.getElementById("app").innerHTML =
    '<h1>How the Deal Score works</h1>' +
    '<p class="lede">A deal finder should not ask you to trust a black box. Every Deal Score on this site comes from one formula, and every deal page prints the formula with its own inputs, so you can recompute the score with a pocket calculator.</p>' +
    '<section class="formula-box"><h2>The formula</h2>' +
    '<p class="formula-big">Deal Score = 0.50 &times; Discount + 0.30 &times; Price history + 0.20 &times; Savings</p>' +
    '<ul>' +
    '<li><strong>Discount (50%):</strong> min(discount %, 70) / 70 &times; 100. A 70% cut earns the full 100.</li>' +
    '<li><strong>Price history (30%):</strong> 100 for an all-time low, 80 for the lowest in 12 months, 55 for a strong price, 30 for a routine sale.</li>' +
    '<li><strong>Savings (20%):</strong> min(dollars saved, 500) / 500 &times; 100. Saving $500 or more earns the full 100.</li>' +
    '</ul>' +
    '<p>Example — the Hisense 98-inch TV: 68% off &rarr; 97.1; “Strong price” &rarr; 55; $1,700 saved &rarr; 100. Score = 0.5&times;97.1 + 0.3&times;55 + 0.2&times;100 = 85.</p>' +
    '</section>' +
    '<section><h2>What the signal means</h2>' +
    '<ul>' +
    '<li><strong>All-time low:</strong> a source states this is the lowest price the product has had, or every store agrees on the same floor price.</li>' +
    '<li><strong>Lowest in 12 months:</strong> the cheapest this product has been in the last year, short of an all-time low.</li>' +
    '<li><strong>Strong price:</strong> a big cut, but no low-price record is claimed for it.</li>' +
    '<li><strong>Routine sale:</strong> the product’s normal sale price — real, but nothing special. A routine sale can still be worth buying; it just is not a bargain to chase.</li>' +
    '</ul></section>' +
    '<section><h2>How each deal was checked</h2>' +
    '<p>Every price was read on 27–28 Nov 2026, either on the store’s own product page (Best Buy and Target listings were read directly) or in a deals roundup that names the store and the price (The Shortcut, Benzinga, Mythpost, Beebulletin, BuyVia). Each deal page names its source and the day it was checked, and links to the product at its store. No price was invented, and no deal is listed from a price seen before Black Friday week.</p>' +
    '<p>Five store pages were read directly on the store’s own site on 28 Nov 2026: the Hisense 98-inch TV, the LG C6 OLED, the Sony WH-1000XM5 and the iPhone Air at Best Buy, and the iPad (A16) at Target.</p></section>' +
    '<p><a href="#/">&larr; Back to all deals</a></p>';
}

function route() {
  var hash = location.hash || "#/";
  var parts = hash.replace(/^#\//, "").split("/");
  window.scrollTo(0, 0);
  if (parts[0] === "deal" && parts[1]) renderDeal(parts[1]);
  else if (parts[0] === "compare") renderCompare();
  else if (parts[0] === "how-scored") renderHowScored();
  else renderHome();
  var active = document.querySelectorAll("nav a");
  for (var i = 0; i < active.length; i++) {
    var href = active[i].getAttribute("href");
    active[i].classList.toggle("active", href === hash || (href === "#/" && (hash === "#/" || hash === "")));
  }
}

window.addEventListener("hashchange", route);
route();
