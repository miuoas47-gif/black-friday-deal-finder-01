// The Deal Score: one transparent formula, shown on every deal page.
//
//   Deal Score = round( 0.50 x Discount + 0.30 x Price history + 0.20 x Savings )
//
//   Discount      = min(discount %, 70) / 70 x 100
//                   A 70% cut (or more) earns the full 100 here.
//   Price history = 100 for an all-time low, 80 for the lowest in 12 months,
//                   55 for a strong price, 30 for a routine sale.
//   Savings       = min(dollars saved, 500) / 500 x 100
//                   $500 or more saved earns the full 100 here.
//
// Every input is a fact on the deal itself (its two prices and its signal),
// so anyone can recompute the score from the numbers on the page. The
// weights are fixed: the size of the cut matters most, then whether the
// price is genuinely low, then how many dollars it saves.

const SIGNAL_POINTS = { low: 100, year: 80, strong: 55, routine: 30 };

const SIGNAL_LABELS = {
  low: "All-time low",
  year: "Lowest in 12 months",
  strong: "Strong price",
  routine: "Routine sale"
};

function discountPct(deal) {
  return (1 - deal.sale / deal.usual) * 100;
}

function dollarsSaved(deal) {
  return deal.usual - deal.sale;
}

function discountPoints(deal) {
  return Math.min(discountPct(deal), 70) / 70 * 100;
}

function historyPoints(deal) {
  return SIGNAL_POINTS[deal.signal] || 30;
}

function savingsPoints(deal) {
  return Math.min(dollarsSaved(deal), 500) / 500 * 100;
}

// Returns { score, discount, history, savings } — the three 0-100 inputs
// and the final 0-100 score, each rounded to one decimal for display.
function dealScore(deal) {
  const discount = discountPoints(deal);
  const history = historyPoints(deal);
  const savings = savingsPoints(deal);
  const score = 0.5 * discount + 0.3 * history + 0.2 * savings;
  return {
    score: Math.round(score),
    discount: Math.round(discount * 10) / 10,
    history: history,
    savings: Math.round(savings * 10) / 10
  };
}

function signalLabel(deal) {
  return SIGNAL_LABELS[deal.signal] || "Routine sale";
}

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function moneyFull(n) {
  return "$" + n.toFixed(2);
}

function pctText(deal) {
  return Math.round(discountPct(deal)) + "%";
}

function scoreClass(score) {
  if (score >= 80) return "score-great";
  if (score >= 65) return "score-good";
  if (score >= 50) return "score-ok";
  return "score-weak";
}
