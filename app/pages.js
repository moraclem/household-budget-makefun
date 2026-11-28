// HomeLedger pages: one render function per section. Each returns HTML for
// the month in state; main.js swaps it into #app and wires the controls.

import { CATEGORY_BUDGETS, GOALS, MONTH_DATA, MONTH_LABELS, TREND, money, spentByCategory, totalIncome, totalSpent } from './data.js';
import { budgetBars, donutChart, trendChart } from './charts.js';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function pageHead(title, intro) {
  return `<div class="page-head"><h1>${esc(title)}</h1><p>${intro}</p></div>`;
}

function statCard(label, value, sub) {
  return `<div class="stat"><span class="stat-label">${esc(label)}</span><span class="stat-value">${value}</span><span class="stat-sub">${sub}</span></div>`;
}

// ---- Dashboard -----------------------------------------------------------

export function renderDashboard(state) {
  const { month } = state;
  const record = MONTH_DATA[month];
  const income = totalIncome(month);
  const spent = totalSpent(month);
  const saved = income - spent;
  const rate = Math.round((saved / income) * 100);
  const byCat = spentByCategory(month);
  const billsDue = record.bills.filter((b) => !b.paid);
  const billsDueTotal = billsDue.reduce((s, b) => s + b.amount, 0);
  const topCategory = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];
  const overBudget = Object.keys(CATEGORY_BUDGETS).filter((c) => (byCat[c] || 0) > CATEGORY_BUDGETS[c]);
  const inProgress = month === '2026-12';
  const recent = [...record.expenses].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);

  return `${pageHead(
    MONTH_LABELS[month],
    inProgress
      ? 'December is still in progress — figures below cover 1–15 December. The Riveras check in here every Sunday night.'
      : `The Rivera household's money at a glance. Income ${money(income)}, spending ${money(spent)}, ${money(saved)} set aside.`,
  )}
  <section class="stats" aria-label="Month summary">
    ${statCard('Income', money(income), '3 sources this month')}
    ${statCard('Spent', money(spent), `${record.expenses.length} expenses recorded`)}
    ${statCard('Set aside', money(saved), `${rate}% savings rate`)}
    ${statCard('Bills still due', money(billsDueTotal), `${billsDue.length} bill${billsDue.length === 1 ? '' : 's'} left to pay`)}
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Where the money went</h2>
      ${donutChart(byCat, spent)}
      <p class="card-note">Biggest slice: <b>${esc(topCategory[0])}</b> at ${money(topCategory[1])}. ${
        overBudget.length
          ? `${overBudget.length} categor${overBudget.length === 1 ? 'y' : 'ies'} over budget: ${overBudget.map(esc).join(', ')}.`
          : 'Every category inside its budget this month.'
      }</p>
    </article>
    <article class="card">
      <h2>Budget vs actual</h2>
      ${budgetBars(byCat, CATEGORY_BUDGETS)}
      <p class="card-note"><a href="#/categories">See every category →</a></p>
    </article>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Latest spending</h2>
      <div class="table-scroll">
      <table class="table">
        <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
        <tbody>${recent.map((e) => `<tr><td>${e.date.slice(5)}</td><td>${esc(e.merchant)}</td><td>${esc(e.category)}</td><td class="num">${money(e.amount)}</td></tr>`).join('')}</tbody>
      </table>
      </div>
      <p class="card-note"><a href="#/expenses">All expenses →</a></p>
    </article>
    <article class="card">
      <h2>Bills coming up</h2>
      <ul class="bill-list">
        ${record.bills
          .map(
            (b) =>
              `<li class="${b.paid ? 'paid' : 'due'}"><span>${esc(b.name)}</span><span>${esc(b.due)} · <b>${money(b.amount)}</b> · ${b.paid ? 'Paid ✓' : 'Due'}</span></li>`,
          )
          .join('')}
      </ul>
      <p class="card-note"><a href="#/bills">Manage bills →</a></p>
    </article>
  </section>`;
}

// ---- Income --------------------------------------------------------------

export function renderIncome(state) {
  const { month } = state;
  const record = MONTH_DATA[month];
  const income = totalIncome(month);
  const spent = totalSpent(month);
  return `${pageHead('Income', `Money coming in for ${MONTH_LABELS[month]}. Three sources, ${money(income)} in total — and ${money(income - spent)} of it still unspent.`)}
  <section class="card">
    <table class="table">
      <thead><tr><th>Source</th><th>When</th><th class="num">Amount</th></tr></thead>
      <tbody>${record.income.map((r) => `<tr><td>${esc(r.source)}</td><td>${esc(r.when)}</td><td class="num">${money(r.amount)}</td></tr>`).join('')}
      <tr class="total-row"><td colspan="2">Total income</td><td class="num">${money(income)}</td></tr></tbody>
    </table>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Add income</h2>
      <form id="add-income-form" class="form">
        <label>Source<input name="source" required maxlength="80" placeholder="e.g. Babysitting — neighbours"></label>
        <label>Amount (USD)<input name="amount" type="number" min="1" step="1" required placeholder="150"></label>
        <label>When<input name="when" required maxlength="30" placeholder="e.g. 15 Nov"></label>
        <button type="submit">Add income</button>
      </form>
      <p class="form-note" id="income-form-note">Added income appears in the table and the dashboard totals at once.</p>
    </article>
    <article class="card">
      <h2>How the month balances</h2>
      <p class="big-line">Income <b>${money(income)}</b><br>minus spending <b>${money(spent)}</b><br>= <b>${money(income - spent)}</b> set aside.</p>
      <p>That is a <b>${Math.round(((income - spent) / income) * 100)}% savings rate</b>. The Riveras move the set-aside money to their savings goals on the 1st of the next month — see <a href="#/goals">Savings goals</a>.</p>
      <p class="card-note">Payday is the 1st for both salaries; the market stall brings in $180–$240 on weekends.</p>
    </article>
  </section>`;
}

// ---- Expenses ------------------------------------------------------------

export function renderExpenses(state) {
  const { month, expenseFilter } = state;
  const record = MONTH_DATA[month];
  const categories = Object.keys(CATEGORY_BUDGETS);
  const rows = [...record.expenses]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .filter((e) => !expenseFilter || e.category === expenseFilter);
  const shownTotal = rows.reduce((s, e) => s + e.amount, 0);
  return `${pageHead('Expenses', `${record.expenses.length} expenses in ${MONTH_LABELS[month]}, ${money(totalSpent(month))} in total. Filter by category or add one below — the totals update as you type.`)}
  <section class="card">
    <div class="filter-row">
      <label for="expense-filter">Show category</label>
      <select id="expense-filter">
        <option value="">All categories</option>
        ${categories.map((c) => `<option value="${esc(c)}" ${expenseFilter === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
      </select>
      <span class="filter-total">Showing ${rows.length} expense${rows.length === 1 ? '' : 's'} · ${money(shownTotal)}</span>
    </div>
    <div class="table-scroll">
    <table class="table">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th>Note</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${rows
        .map(
          (e, i) =>
            `<tr><td>${e.date.slice(5)}</td><td>${esc(e.merchant)}</td><td>${esc(e.category)}</td><td>${esc(e.note)}</td><td class="num">${money(e.amount)}</td><td><button class="link-btn" data-remove-expense="${e.date}|${esc(e.merchant)}|${e.amount}">Remove</button></td></tr>`,
        )
        .join('')}</tbody>
    </table>
    </div>
  </section>
  <section class="card">
    <h2>Add an expense</h2>
    <form id="add-expense-form" class="form form-inline">
      <label>Date<input name="date" type="date" value="${month}-28" required></label>
      <label>What<input name="merchant" required maxlength="80" placeholder="e.g. GreenCart Market"></label>
      <label>Category<select name="category">${categories.map((c) => `<option>${esc(c)}</option>`).join('')}</select></label>
      <label>Amount (USD)<input name="amount" type="number" min="1" step="1" required placeholder="42"></label>
      <label>Note<input name="note" maxlength="80" placeholder="e.g. Weekly shop"></label>
      <button type="submit">Add expense</button>
    </form>
    <p class="form-note" id="expense-form-note">New expenses join the list above and count toward the category budget at once.</p>
  </section>`;
}

// ---- Categories ----------------------------------------------------------

export function renderCategories(state) {
  const { month } = state;
  const byCat = spentByCategory(month);
  const totalBudget = Object.values(CATEGORY_BUDGETS).reduce((s, v) => s + v, 0);
  const spent = totalSpent(month);
  const over = Object.keys(CATEGORY_BUDGETS).filter((c) => (byCat[c] || 0) > CATEGORY_BUDGETS[c]);
  return `${pageHead('Categories', `The monthly plan is ${money(totalBudget)} across ${Object.keys(CATEGORY_BUDGETS).length} categories. So far ${money(spent)} is spent — ${over.length ? `${over.length} categor${over.length === 1 ? 'y' : 'ies'} over plan` : 'everything inside plan'}.`)}
  <section class="card">
    ${budgetBars(byCat, CATEGORY_BUDGETS)}
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>What “over budget” means here</h2>
      <p>Groceries ran ${money((byCat.Groceries || 0) - CATEGORY_BUDGETS.Groceries)} over in ${MONTH_LABELS[month]} — the Riveras hosted Maya’s birthday dinner and stocked the pantry for winter. Dining out is over too, by ${money((byCat['Dining out'] || 0) - CATEGORY_BUDGETS['Dining out'])}.</p>
      <p>When a category goes over, the dashboard flags it and the next month’s plan gets a second look — nothing is hidden, and the overspend is covered by the set-aside money, not by a card.</p>
    </article>
    <article class="card">
      <h2>How the plan is set</h2>
      <p>Each category’s budget is fixed on the 1st of the month, from the last three months’ average plus a little room. Rent is fixed; groceries and transport move with the season.</p>
      <p>Budgets are a plan, not a punishment: the point is to see the drift early — a $20 drift in week one is a conversation, a $200 drift in week four is a surprise.</p>
    </article>
  </section>`;
}

// ---- Savings goals -------------------------------------------------------

export function renderGoals(state) {
  const savedTotal = GOALS.reduce((s, g) => s + g.saved, 0);
  const targetTotal = GOALS.reduce((s, g) => s + g.target, 0);
  return `${pageHead('Savings goals', `${money(savedTotal)} saved toward ${money(targetTotal)} of goals. Every dollar set aside at month’s end goes to one of these — pick a goal and add to it.`)}
  <section class="goal-grid">
    ${GOALS.map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      return `<article class="card goal-card">
        <h2>${esc(g.name)}</h2>
        <p class="goal-note">${esc(g.note)}</p>
        <div class="goal-numbers"><b>${money(g.saved)}</b> of ${money(g.target)} <span>${pct}%</span></div>
        <div class="goal-track"><div class="goal-fill" style="width:${pct}%"></div></div>
        <p class="goal-left">${money(g.target - g.saved)} to go</p>
        <form class="goal-form" data-goal="${g.id}">
          <label>Add $<input type="number" name="amount" min="1" step="1" value="50" required aria-label="Amount to add to ${esc(g.name)}"></label>
          <button type="submit">Add to goal</button>
        </form>
      </article>`;
    }).join('')}
  </section>
  <section class="card">
    <h2>The rule the Riveras live by</h2>
    <p>Pay the bills, buy the groceries, then move what is left to the goals before the new month starts. The emergency fund comes first — three months of rent, so one bad month never becomes a crisis. Once it is full, the same money flows to the holiday and the washing machine.</p>
  </section>`;
}

// ---- Bills ---------------------------------------------------------------

export function renderBills(state) {
  const { month } = state;
  const record = MONTH_DATA[month];
  const due = record.bills.filter((b) => !b.paid);
  const paid = record.bills.filter((b) => b.paid);
  const dueTotal = due.reduce((s, b) => s + b.amount, 0);
  return `${pageHead('Bills', `${due.length} bill${due.length === 1 ? '' : 's'} still due in ${MONTH_LABELS[month]} — ${money(dueTotal)} to pay. Tick one off when it is paid and it moves to the paid list.`)}
  <section class="grid-2">
    <article class="card">
      <h2>Still to pay</h2>
      ${due.length === 0 ? '<p class="empty-note">Nothing due — every bill this month is paid. 🎉</p>' : `<ul class="bill-list big">${record.bills.map((b, i) => b.paid ? '' : `<li class="due"><span>${esc(b.name)}<small>Due ${esc(b.due)}</small></span><span><b>${money(b.amount)}</b> <button class="btn-small" data-pay-bill="${i}">Mark paid</button></span></li>`).join('')}</ul>`}
    </article>
    <article class="card">
      <h2>Paid this month</h2>
      ${paid.length === 0 ? '<p class="empty-note">Nothing paid yet this month.</p>' : `<ul class="bill-list big">${paid.map((b) => `<li class="paid"><span>${esc(b.name)}<small>Due ${esc(b.due)}</small></span><span><b>${money(b.amount)}</b> · Paid ✓</span></li>`).join('')}</ul>`}
    </article>
  </section>
  <section class="card">
    <h2>Never miss one again</h2>
    <p>Rent lands on the 1st, utilities mid-month, insurance on the 22nd. The Riveras check this page every Sunday: anything due in the next seven days sits at the top, and the dashboard shows the same total so the money is already set aside before the bill arrives.</p>
  </section>`;
}

// ---- Reports -------------------------------------------------------------

export function renderReports(state) {
  const { month } = state;
  const byCat = spentByCategory(month);
  const spent = totalSpent(month);
  const income = totalIncome(month);
  const sorted = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  const top = sorted[0];
  const over = Object.keys(CATEGORY_BUDGETS)
    .filter((c) => (byCat[c] || 0) > CATEGORY_BUDGETS[c])
    .map((c) => ({ category: c, overBy: (byCat[c] || 0) - CATEGORY_BUDGETS[c] }));
  const prevMonth = month === '2026-11' ? '2026-10' : month === '2026-12' ? '2026-11' : null;
  const prevSpent = prevMonth ? totalSpent(prevMonth) : null;
  const change = prevSpent ? Math.round(((spent - prevSpent) / prevSpent) * 100) : null;
  return `${pageHead('Reports & insights', `Six months of the Rivera household, June to November 2026 — what the money did, and what to do about it.`)}
  <section class="card">
    <h2>Spending vs income, last six months</h2>
    ${trendChart(TREND)}
    <p class="card-note">November spending rose ${change !== null ? `${Math.abs(change)}% ${change >= 0 ? 'from' : 'below'} October` : ''} — mostly the birthday dinner, winter coats and the car service. Income stayed steady at ${money(income)}.</p>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Where November went</h2>
      <ol class="rank-list">
        ${sorted.slice(0, 5).map(([c, a], i) => `<li><span>${esc(c)}</span> <b>${money(a)}</b> <span class="muted">(${Math.round((a / spent) * 100)}% of spending)</span></li>`).join('')}
      </ol>
      <p class="card-note">${esc(top[0])} is ${Math.round((top[1] / spent) * 100)}% of everything spent — rent is the one number that never moves.</p>
    </article>
    <article class="card">
      <h2>Three things to act on</h2>
      <ol class="insight-list">
        <li><b>Groceries ran $${(byCat.Groceries || 0) - CATEGORY_BUDGETS.Groceries} over.</b> Two big shops and the birthday dinner. A $720 plan held in October; keep the weekly shop list and it holds again.</li>
        <li><b>Dining out is $${(byCat['Dining out'] || 0) - CATEGORY_BUDGETS['Dining out']} over.</b> Three dinners out plus takeaway. Two more home-cooked Fridays a month covers it.</li>
        <li><b>The savings rate is ${Math.round(((income - spent) / income) * 100)}%.</b> ${money(income - spent)} set aside in November — on track to fill the emergency fund by February.</li>
      </ol>
      ${over.length ? `<p class="card-note">Over-budget categories: ${over.map((o) => `${esc(o.category)} (+${money(o.overBy)})`).join(', ')}.</p>` : ''}
    </article>
  </section>`;
}
