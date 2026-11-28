// HomeLedger shell: hash routing, month state, and the controls that make
// every page work. All state lives in memory; figures come from data.js.

import { GOALS, MONTHS, MONTH_DATA, MONTH_LABELS } from './data.js';
import { renderBills, renderCategories, renderDashboard, renderExpenses, renderGoals, renderIncome, renderReports } from './pages.js';

const app = document.getElementById('app');
const monthSelect = document.getElementById('month-select');

const state = {
  month: '2026-11',
  route: '',
  expenseFilter: '',
};

const ROUTES = {
  '': renderDashboard,
  income: renderIncome,
  expenses: renderExpenses,
  categories: renderCategories,
  goals: renderGoals,
  bills: renderBills,
  reports: renderReports,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return hash.split('/')[0];
}

function render() {
  state.route = currentRoute();
  const renderPage = ROUTES[state.route] || renderDashboard;
  app.innerHTML = renderPage(state);
  document.querySelectorAll('.mainnav a').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === state.route);
  });
  document.title = `HomeLedger — ${MONTH_LABELS[state.month]}`;
  window.scrollTo(0, 0);
}

function rerender() {
  render();
}

monthSelect.innerHTML = MONTHS.map((m) => `<option value="${m}" ${m === state.month ? 'selected' : ''}>${MONTH_LABELS[m]}</option>`).join('');
monthSelect.addEventListener('change', () => {
  state.month = monthSelect.value;
  state.expenseFilter = '';
  rerender();
});

window.addEventListener('hashchange', render);

// One delegated listener handles every control on every page.
app.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const record = MONTH_DATA[state.month];

  if (form.id === 'add-expense-form') {
    const data = new FormData(form);
    record.expenses.push({
      date: String(data.get('date')),
      merchant: String(data.get('merchant')).trim(),
      category: String(data.get('category')),
      amount: Math.round(Number(data.get('amount'))),
      note: String(data.get('note') || '').trim() || 'Added by hand',
    });
    rerender();
    const note = document.getElementById('expense-form-note');
    if (note) note.textContent = 'Added — it is in the list above and the totals already include it.';
    return;
  }

  if (form.id === 'add-income-form') {
    const data = new FormData(form);
    record.income.push({
      source: String(data.get('source')).trim(),
      amount: Math.round(Number(data.get('amount'))),
      when: String(data.get('when')).trim(),
    });
    rerender();
    const note = document.getElementById('income-form-note');
    if (note) note.textContent = 'Added — the income table and the dashboard totals already include it.';
    return;
  }

  if (form.classList.contains('goal-form')) {
    const goal = GOALS.find((g) => g.id === form.dataset.goal);
    if (goal) {
      goal.saved += Math.round(Number(new FormData(form).get('amount')));
      if (goal.saved > goal.target) goal.saved = goal.target;
      rerender();
    }
  }
});

app.addEventListener('change', (event) => {
  if (event.target.id === 'expense-filter') {
    state.expenseFilter = event.target.value;
    rerender();
  }
});

app.addEventListener('click', (event) => {
  const target = event.target;
  const removeKey = target.dataset && target.dataset.removeExpense;
  if (removeKey) {
    const [date, merchant, amount] = removeKey.split('|');
    const record = MONTH_DATA[state.month];
    const index = record.expenses.findIndex(
      (e) => e.date === date && e.merchant === merchant && String(e.amount) === amount,
    );
    if (index !== -1) {
      record.expenses.splice(index, 1);
      rerender();
    }
    return;
  }
  const payIndex = target.dataset && target.dataset.payBill;
  if (payIndex !== undefined && payIndex !== '') {
    const bill = MONTH_DATA[state.month].bills[Number(payIndex)];
    if (bill) {
      bill.paid = true;
      rerender();
    }
  }
});

render();
