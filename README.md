# Family Budget Hub

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/jinan86/best-household-budget-site-20261126/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/jinan86/best-household-budget-site-20261126/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

A working household budget site for the Rivera family — Maya & Jordan, with Sofia (9)
and Leo (6) — for November 2026. Built for the
[make.fun "Make the best household budget site" bounty](https://make.fun/c/best-household-budget-site-20261126-1457).

## What it does

Seven pages, all reachable from the top navigation, all working, all sharing the
same real November numbers (income $6,850, planned $6,350, spent $6,386, saved
$1,200, $464 left):

- **Dashboard** — income, spent, saved and remaining cards, budget health, the five
  biggest categories, upcoming bills, latest spending and a savings-goal snapshot.
- **Budget** — planned vs actual vs remaining for all 12 categories, with over-budget
  flags. Planned amounts are editable and saved in the browser.
- **Transactions** — all 29 November transactions (they add up to the $6,386 actual,
  category by category), filterable by category, searchable, with an add form and
  delete buttons.
- **Bills & Subscriptions** — rent, loan, utilities, insurance and three
  subscriptions, with paid/unpaid toggles and days-until-due countdowns.
- **Goals** — Emergency Fund, Family Vacation, New Car and Kids Education, with
  working contribute buttons.
- **Reports** — income vs spending bar chart for June–November, a spending donut,
  and plain-language insights (transport 6.7% over budget, and why).
- **Tools** — a 50/30/20 calculator and a paycheck planner that divides any
  paycheque across the family's real categories.

Everything is stored in `localStorage`; there are no accounts, no tracking and no
network requests at all — the site runs fully offline from its own files.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to
`/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `/output/dossier.json` with
`buildDossier` from `vendor/makefun-frontend.ts` (the kit's copy, unchanged):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

```
app/
  index.html            the page (loads style.css + main.js)
  style.css             the whole design, system fonts only
  data.js               the Rivera family's November figures
  store.js              state + localStorage (edits, toggles, contributions)
  charts.js             SVG income/spending bars + spending donut
  views-dashboard.js    dashboard page
  views-budget.js       budget table page
  views-transactions.js transactions page
  views-bills.js        bills & subscriptions page
  views-goals.js        savings goals page
  views-reports.js      reports page
  views-tools.js        50/30/20 + paycheck planner page
  main.js               hash router, lazy-loads each view
main.ts                 the entry program
serve.ts                local static server for testing
screenshots/           4 real renders of the site (desktop + phone)
vendor/
  makefun-frontend.ts   make.fun dossier library, unchanged from the kit
```

First load is 3 files (index.html, style.css, main.js — 4,564 bytes gzip-9);
each view loads later by `import()` when its route opens.

## License

MIT — see [LICENSE](LICENSE).
