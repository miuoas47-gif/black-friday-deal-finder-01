// Deal Score: one number, 0-100, built from three visible parts so a shopper
// can see why a deal ranks where it does. No hidden inputs, no randomness.
//
//   50%  discount depth — the percentage off the usual price.
//   30%  money saved — log-scaled, so $100 saved matters a lot and $1,700
//        saved matters only a little more (a dollar is a dollar, but a
//        68%-off TV should not win on size alone).
//   20%  verdict — how the deal reads against its own history: a new low
//        beats a routine cut at the same percentage.
//
// A shallow cut on a big ticket (Switch 2 bundle, 9%) scores low on purpose:
// the score rewards price cuts, and the verdict chip explains the value.
export const VERDICTS = {
  'new-low': { label: 'New low', points: 100, note: 'Lowest price ever tracked for this product.' },
  strong: { label: 'Strong price', points: 80, note: 'A deep cut on a well-reviewed product.' },
  'good-value': { label: 'Good value', points: 70, note: 'Small headline cut, but the bundle is worth more than the discount.' },
  fair: { label: 'Fair deal', points: 55, note: 'A real discount, but shallow or routine for this product.' },
};

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saved(deal) {
  return deal.usual - deal.sale;
}

function savingsPoints(deal) {
  // $11 saved -> 43, $50 -> 68, $100 -> 80, $330 -> 100 (capped).
  return Math.min(100, 40 * Math.log10(1 + saved(deal)));
}

export function scoreParts(deal) {
  const pct = discountPct(deal);
  const savePts = savingsPoints(deal);
  const verdictPts = VERDICTS[deal.verdict].points;
  return {
    discount: pct,
    savings: Math.round(savePts),
    verdict: verdictPts,
    total: Math.round(0.5 * pct + 0.3 * savePts + 0.2 * verdictPts),
  };
}

export function dealScore(deal) {
  return scoreParts(deal).total;
}

export function scoreClass(score) {
  if (score >= 75) return 'score-top';
  if (score >= 60) return 'score-high';
  if (score >= 45) return 'score-mid';
  return 'score-low';
}

export function formatPrice(n) {
  const s = n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return '$' + s.replace(/\.00$/, '');
}
