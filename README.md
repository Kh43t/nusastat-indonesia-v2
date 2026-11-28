# NusaStat — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Kh43t/nusastat-indonesia-v2/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Kh43t/nusastat-indonesia-v2/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An original, offline national statistics site for Indonesia. Population,
economy, health and education for 281.6 million people — every figure with
its source and year (BPS and the Ministry of Health, 2024), every chart with
its data table, nothing guessed.

- **Home** — 8 headline indicators plus GDP-growth and inflation charts.
- **Population, Economy, Health, Education** — one theme per page.
- **Regions** — the 10 largest provinces, searchable and sortable.
- **Sources & methods** — every publisher, and how each number was derived.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

Or open `app/index.html` in a browser (ES modules need `http://`, not `file://`).

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) stages `app/` and `screenshots/`
into the output directory and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts`. It clears the output directory's contents
rather than the directory itself, so it also runs where the output path is
a mount point.

Built for the [make.fun bounty "Make the best national statistics site"](https://make.fun/bounty/best-national-statistics-site-20261126-0539).
