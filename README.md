# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/miuoas47-gif/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/miuoas47-gif/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

PriceHound — a Black Friday deal finder that checks its deals instead of just listing them. 36 verified Black Friday & Cyber Monday 2026 deals, each with its product, store, sale price, usual price, discount, a named price source and a check date (28 Nov 2026), ranked by a transparent Deal Score (50% discount depth + 30% money saved, log-scaled + 20% verdict: new low, strong price, good value or fair deal). Search and filters by category, store and minimum discount that work, sorting by Deal Score, biggest %, most saved or price, a detail page per deal with the score broken into its three parts and a same-product price comparison across stores, and a phone layout.

Every deal was verified in the build session against the source named on the deal page — a retailer listing or a deals roundup that names the store and the price. The discount is computed from the two prices, never typed in. A deal with no source behind it is not listed, and the site says so: prices move fast on Black Friday, so confirm at the store before you buy.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library. To browse the site, serve `app/` with any static server — for example `python3 -m http.server --directory app 8080` — and open http://localhost:8080.

---

<sub>Entered on [make.fun](https://make.fun/?ref=6gvkzysc&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
