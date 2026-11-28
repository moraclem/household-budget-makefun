# HomeLedger — the household budget, balanced at a glance

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-2e6b4f)](https://make.fun/c/best-household-budget-site-20261126-1457)

HomeLedger is the Rivera household's budget site: income, spending, categories, savings goals, bills and reports in one place, with real figures and every control working.

Built for the [make.fun household budget bounty](https://make.fun/c/best-household-budget-site-20261126-1457) — a static site under `app/` with no build step. Serve it with `node serve.ts` and open http://localhost:8080.

## Pages

- **Dashboard** — income, spending, set-aside money and bills due at a glance, plus a spending donut and budget bars
- **Income** — every source of money, with an add-income form
- **Expenses** — the full expense list, filterable by category, with add and remove
- **Categories** — budget vs actual for every category
- **Savings goals** — four goals with progress bars and a contribute form
- **Bills** — what is due, what is paid, mark-paid buttons
- **Reports** — six-month spending trend and three things to act on

Switch months (October, November, December 2026) from the top bar — every page re-renders for that month.
