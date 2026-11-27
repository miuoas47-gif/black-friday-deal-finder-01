# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/miuoas47-gif/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/miuoas47-gif/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Black Friday Deal Finder 2026 — a self-contained deal finder with 47 real, verified Black Friday deals across 6 retailers and 9 categories, ranked by an open, documented Deal Score. Every was/sale price pair was checked against live Black Friday 2026 reporting on 27 November 2026 (retailer releases, Benzinga/TradingView, Yahoo Shopping, and ad roundups); deals without a published was-price were left out rather than guessed. Each deal shows its product, store, store link, sale price, usual price, discount, check time and source, plus an honest verdict on whether it is really a deal.

The site (`app/`) has search, category/store/discount filters, sorting, a Top 10 table by Deal Score, a best pick per category and a sale calendar — all client-side, no network. `screenshots/` holds real browser renders of the site, including a phone view and two visibly filtered views. `main.ts` hands the site in: it copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library. Output is fully deterministic — two runs are byte-identical.

## Run it

```sh
node main.ts
```

This writes `out/app/`, `out/screenshots/` and `out/dossier.json` (or `$MAKEFUN_OUTPUT_DIR` if set). To view the site, serve `app/` (for example `python3 -m http.server` inside `app/`) and open `index.html` — it needs no network.

See `SPEC.md` for the data sources, the Deal Score formula, and the ranking rules.

---

<sub>Entered on [make.fun](https://make.fun/?ref=6gvkzysc&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
