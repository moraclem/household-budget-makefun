// HomeLedger charts: hand-rolled SVG, no library. Every chart is built from
// the month's figures in data.js and returns an SVG string.

import { CATEGORY_COLORS } from './data.js';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Donut of spending by category. Centre shows the month's total spent.
export function donutChart(byCategory, total, size = 220) {
  const entries = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 26;
  let angle = -Math.PI / 2;
  const slices = [];
  for (const [category, amount] of entries) {
    const frac = amount / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const ix1 = cx + inner * Math.cos(a1);
    const iy1 = cy + inner * Math.sin(a1);
    const ix0 = cx + inner * Math.cos(a0);
    const iy0 = cy + inner * Math.sin(a0);
    const color = CATEGORY_COLORS[category] || '#888888';
    slices.push(
      `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${ix1.toFixed(1)} ${iy1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${ix0.toFixed(1)} ${iy0.toFixed(1)} Z" fill="${color}"><title>${esc(category)}: $${amount.toLocaleString('en-US')}</title></path>`,
    );
  }
  const legend = entries
    .map(
      ([category, amount]) =>
        `<li><span class="dot" style="background:${CATEGORY_COLORS[category] || '#888'}"></span>${esc(category)} <b>$${amount.toLocaleString('en-US')}</b></li>`,
    )
    .join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category, total $${total.toLocaleString('en-US')}">
      ${slices.join('')}
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">$${total.toLocaleString('en-US')}</text>
      <text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-label">spent</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

// Vertical bars: monthly spending trend (and income as a faint line of dots).
export function trendChart(rows, width = 560, height = 220) {
  const padL = 44;
  const padB = 26;
  const padT = 14;
  const max = Math.max(...rows.map((r) => r.income)) * 1.05;
  const slot = (width - padL - 8) / rows.length;
  const barW = Math.min(44, slot * 0.5);
  const y = (v) => padT + (height - padB - padT) * (1 - v / max);
  const bars = rows
    .map((row, i) => {
      const x = padL + i * slot + (slot - barW) / 2;
      return `<rect x="${x.toFixed(1)}" y="${y(row.spent).toFixed(1)}" width="${barW}" height="${(height - padB - y(row.spent)).toFixed(1)}" rx="3" fill="#2e6b4f"><title>${esc(row.month)}: spent $${row.spent.toLocaleString('en-US')} of $${row.income.toLocaleString('en-US')} income</title></rect>
      <text x="${(x + barW / 2).toFixed(1)}" y="${(y(row.spent) - 5).toFixed(1)}" text-anchor="middle" class="chart-value">$${(row.spent / 1000).toFixed(1)}k</text>
      <text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="chart-label">${esc(row.month)}</text>`;
    })
    .join('');
  const incomePoints = rows
    .map((row, i) => {
      const x = padL + i * slot + slot / 2;
      return `${x.toFixed(1)},${y(row.income).toFixed(1)}`;
    })
    .join(' ');
  const incomeDots = rows
    .map((row, i) => {
      const x = padL + i * slot + slot / 2;
      return `<circle cx="${x.toFixed(1)}" cy="${y(row.income).toFixed(1)}" r="3.5" fill="#d9a441" stroke="#fffdf8" stroke-width="1.5"><title>${esc(row.month)} income $${row.income.toLocaleString('en-US')}</title></circle>`;
    })
    .join('');
  const grid = [0.25, 0.5, 0.75, 1]
    .map((f) => {
      const gy = padT + (height - padB - padT) * (1 - f);
      return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - 8}" y2="${gy.toFixed(1)}" class="grid-line"/><text x="${padL - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end" class="chart-label">$${Math.round((max * f) / 1000)}k</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="Monthly spending trend, June to November 2026">
    ${grid}${bars}
    <polyline points="${incomePoints}" fill="none" stroke="#d9a441" stroke-width="2" />
    ${incomeDots}
    <line x1="${padL}" y1="${height - padB}" x2="${width - 8}" y2="${height - padB}" class="axis-line"/>
  </svg>
  <p class="chart-key"><span class="key-bar"></span> Spent &nbsp; <span class="key-dot"></span> Income</p>`;
}

// Horizontal budget-vs-actual bars, one row per category.
export function budgetBars(byCategory, budgets) {
  const rows = Object.keys(budgets)
    .map((category) => ({ category, budget: budgets[category], actual: byCategory[category] || 0 }))
    .sort((a, b) => b.actual - a.actual);
  const max = Math.max(...rows.map((r) => Math.max(r.budget, r.actual)));
  return rows
    .map(({ category, budget, actual }) => {
      const over = actual > budget;
      const pct = Math.min(100, Math.round((actual / max) * 100));
      const budgetPct = Math.round((budget / max) * 100);
      return `<div class="budget-row ${over ? 'over' : ''}">
        <div class="budget-head"><span>${esc(category)}</span><span><b>$${actual.toLocaleString('en-US')}</b> of $${budget.toLocaleString('en-US')}</span></div>
        <div class="budget-track">
          <div class="budget-fill" style="width:${pct}%;background:${CATEGORY_COLORS[category] || '#888'}"></div>
          <div class="budget-marker" style="left:${budgetPct}%"></div>
        </div>
        <div class="budget-note">${over ? `Over budget by $${(actual - budget).toLocaleString('en-US')}` : `$${(budget - actual).toLocaleString('en-US')} left`}</div>
      </div>`;
    })
    .join('');
}
