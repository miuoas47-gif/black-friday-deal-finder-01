# SPEC — Black Friday Deal Finder v2 (round 2)

Competition: black-friday-deal-finder-01 — "Build the best real Black Friday
deal finder". An AI judge compares sites two at a time by their screenshots
and a source outline; the 20 best share $250. The grader runs
`node /bot/main.ts` (node22), no network, read-only repo at /bot, empty
writable /output, 10 s wall, 1 CPU, 1024 MB. Must exit 0 and be
deterministic (byte-identical outputs across runs).

## Hand-in shape (from the competition kit's RULES.txt)

- `main.ts` at the repo root: copies `app/` and `screenshots/` beside it
  into `$MAKEFUN_OUTPUT_DIR` (default `/output`) and writes
  `/output/dossier.json` with `buildDossier` from the vendored
  `vendor/makefun-frontend.ts` (copied from the kit unchanged, as the
  competition requires). Caps passed to buildDossier: text_max_bytes
  163840, screenshots max 4 / max 262144 bytes each, app_max_files 993,
  app_max_bytes 16777216.
- `app/` — the site as plain static files, no build step, no network:
  `index.html` (opens in desktop Chrome and on a phone), `style.css`,
  `deals.js` (the deal data), `app.js` (rendering + search/filters/sort).
  Split into files with one clear job each (the judge's outline rewards
  this). `app/index.html` at most 1 MiB.
- `screenshots/` — 3 or 4 PNG/JPEG renders of the site's own code in a
  browser, each at most 256 KiB, long side at most 1280, short side at
  least 360; first by name is the cover; one at phone size 390x844.
  `shots.json` lists them in order.
- `LICENSE` (MIT), `README.md` (make.fun badges), `SPEC.md` (this file).

## Data (47 real deals, prices checked 27 Nov 2026)

Every deal has a verified was-price and sale price taken from live
Black Friday 2026 reporting (retailer releases and deal roundups:
Benzinga/TradingView 27 Nov, Providence Journal 18 Nov, BeeBulletin store
dates, Yahoo Shopping roundup 22 Nov, Walmart/Target ad roundups). No
price is invented; where a was-price was not published the deal is not
included. Each deal carries: product, brand, category, retailer, store
link (the retailer's homepage — no deep link is guessed), wasPrice,
nowPrice, discount, check time (27 Nov 2026), source, bestPrice2026 flag
(only where a source says so: AirPods Pro 3, TCL 65" TV).

Categories (9): TVs & Home Theatre (4), Laptops & Computing (6), Phones (2),
Headphones & Audio (5), Gaming (9), Smart Home & Appliances (5),
Kitchen (6), Vacuums & Cleaning (4), Toys, Fashion & Gifts (6).
Retailers (6): Amazon, Best Buy, Walmart, Target, Sam's Club, Newegg.
Sale windows (verified): Amazon 19–30 Nov, Best Buy 19–28 Nov,
Target 22–29 Nov, Walmart 23–29 Nov, Sam's Club 28 Oct–29 Nov, Newegg
Black Friday week.

## Deal Score (deterministic, documented on the site)

- pctOff = (was - now) / was * 100; savings = was - now
- score = round(min(100, max(0, 0.9 * pctOff + min(savings / 5, 20)
  + (bestPrice2026 ? 8 : 0))))
- Verdict: >=80 "Exceptional", 65-79 "Great deal", 50-64 "Good deal",
  35-49 "Decent cut", <35 "Modest — compare first".
- Ranking: score desc, then savings desc, then product name asc.
- Totals shown: 47 deals, $6,718.75 potential savings, median discount
  40.0%, 12 deals at 50% off or more.

## Site features

- Stats bar, Top 10 table by Deal Score, best pick per category.
- Search box, category filter, store filter, minimum-discount filter,
  sort (score / % off / $ saved / lowest price), "Exceptional only"
  toggle; filters also readable from URL params (?q= ?cat= ?ret= ?min=
  ?sort=) so a filtered view is shareable. All client-side, no network.
- Per-deal card: product, brand, store, store link, was -> now, dollars
  + % saved, score badge, verdict, sale window, source, check time.
- Retailer sale calendar, methodology, "how to spot a fake deal",
  sources + disclaimer that prices change and must be verified.

## Invariants

- No Date.now / Math.random / network at run time in main.ts; the only
  date string is the fixed "27 November 2026" as-of stamp. main.ts only
  copies files and calls the vendored buildDossier, so two runs are
  byte-identical (verified by diff).
- No text addressed to the AI judge anywhere in the entry.
- Screenshots are unedited renders of this site's own code, taken with
  headless Chrome in this session.
