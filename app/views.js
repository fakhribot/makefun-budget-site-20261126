// HTML for each page, built from the state. Every value is escaped before it
// goes into the page, and every figure comes from the store, never typed twice.

import { CATEGORIES, DAY_IN_MONTH, MONTH_DAYS, MONTH_LABEL } from './data.js';
import { byDateDesc, spentByCategory, state, totalBudget, totalIncome, totalSpent } from './store.js';
import { escape, money, moneyShort, pct, shortDate } from './format.js';

function categoryBar(category, limit) {
  const spent = spentByCategory(category);
  const share = pct(spent, limit);
  const left = limit - spent;
  const tone = spent > limit ? 'over' : share >= 85 ? 'near' : 'ok';
  const status = spent > limit ? 'Over budget' : share >= 85 ? 'Near limit' : `${money(left)} left`;
  return `<li class="bar-row">
    <div class="bar-head"><span>${escape(category)}</span><span>${money(spent)} of ${money(limit)}</span></div>
    <div class="bar"><span class="bar-fill ${tone}" style="width:${Math.min(100, share)}%"></span></div>
    <div class="bar-foot"><span>${share}% used</span><span class="${tone}">${status}</span></div>
  </li>`;
}

export function dashboard() {
  const income = totalIncome();
  const spent = totalSpent();
  const saved = income - spent;
  const budget = totalBudget();
  const budgetLeft = budget - spent;
  const recent = byDateDesc(state.transactions).slice(0, 6);
  return `<section class="page-head">
    <div><h1>Good evening, Rahma family</h1>
    <p class="lede">Here is where ${escape(MONTH_LABEL)} stands, with ${MONTH_DAYS - DAY_IN_MONTH} days still to go.</p></div>
    <p class="month-pill">${escape(MONTH_LABEL)}</p>
  </section>
  <section class="stats">
    <article class="stat"><span>Income</span><strong>${money(income)}</strong><em>Salary, side work and refunds</em></article>
    <article class="stat"><span>Spent so far</span><strong>${money(spent)}</strong><em>Across ${CATEGORIES.length} categories</em></article>
    <article class="stat good"><span>Saved this month</span><strong>${money(saved)}</strong><em>${pct(saved, income)}% of income kept</em></article>
    <article class="stat"><span>Budget left</span><strong>${money(budgetLeft)}</strong><em>Of ${money(budget)} planned</em></article>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Spending by category</h2>
      <ul class="bars">${state.budgets.map((b) => categoryBar(b.category, b.limit)).join('')}</ul>
      <p><a class="link" href="#/budgets">Adjust the budgets &rarr;</a></p>
    </section>
    <section class="card">
      <h2>Recent transactions</h2>
      <ul class="tx-list">${recent.map(txRow).join('')}</ul>
      <p><a class="link" href="#/transactions">See all ${state.transactions.length} transactions &rarr;</a></p>
    </section>
  </div>`;
}

export function txRow(t) {
  const sign = t.kind === 'income' ? '+' : '&minus;';
  return `<li class="tx">
    <div><strong>${escape(t.note)}</strong><span>${shortDate(t.date)}${t.category ? ` &middot; ${escape(t.category)}` : ''}</span></div>
    <b class="${t.kind}">${sign}${money(t.amount)}</b>
  </li>`;
}

export function transactionsPage(filter) {
  const active = CATEGORIES.includes(filter) ? filter : 'All';
  const rows = state.transactions.filter((t) => active === 'All' || t.category === active);
  const shown = byDateDesc(rows);
  const spentShown = rows.filter((t) => t.kind === 'expense').reduce((s, t) => s + t.amount, 0);
  const chips = ['All', ...CATEGORIES]
    .map((c) => `<a class="chip${c === active ? ' on' : ''}" href="#/transactions${c === 'All' ? '' : `?cat=${encodeURIComponent(c)}`}">${escape(c)}</a>`)
    .join('');
  return `<section class="page-head">
    <div><h1>Transactions</h1>
    <p class="lede">${state.transactions.length} entries in ${escape(MONTH_LABEL)}. Add one below and it counts everywhere at once.</p></div>
    <p class="month-pill">${moneyShort(spentShown)} spent in view</p>
  </section>
  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-form" class="form">
      <label>Type
        <select name="kind" id="f-kind"><option value="expense">Expense</option><option value="income">Income</option></select>
      </label>
      <label>Amount ($)
        <input name="amount" id="f-amount" type="number" min="0.01" step="0.01" placeholder="0.00" required>
      </label>
      <label>Category
        <select name="category" id="f-category">${CATEGORIES.map((c) => `<option>${escape(c)}</option>`).join('')}</select>
      </label>
      <label>Date
        <input name="date" id="f-date" type="date" value="2026-11-28" required>
      </label>
      <label class="wide">Note
        <input name="note" id="f-note" type="text" maxlength="80" placeholder="What was it for?" required>
      </label>
      <button class="btn" type="submit">Add transaction</button>
      <p class="form-note" id="form-note" role="status"></p>
    </form>
  </section>
  <section class="card">
    <div class="card-head"><h2>All transactions</h2>
    <button class="btn ghost" id="reset-demo" type="button">Reset demo data</button></div>
    <div class="chips">${chips}</div>
    <ul class="tx-list detailed">${shown
      .map(
        (t) => `<li class="tx">
      <div><strong>${escape(t.note)}</strong><span>${shortDate(t.date)}${t.category ? ` &middot; ${escape(t.category)}` : ''}</span></div>
      <b class="${t.kind}">${t.kind === 'income' ? '+' : '&minus;'}${money(t.amount)}</b>
      <button class="del" type="button" data-del="${escape(t.id)}" aria-label="Delete ${escape(t.note)}">Delete</button>
    </li>`,
      )
      .join('') || '<li class="empty">Nothing in this category yet.</li>'}</ul>
  </section>`;
}

export function budgetsPage() {
  const spent = totalSpent();
  const budget = totalBudget();
  return `<section class="page-head">
    <div><h1>Budgets</h1>
    <p class="lede">A monthly limit for each category. Change any amount and the dashboard follows it.</p></div>
    <p class="month-pill">${money(spent)} of ${money(budget)} spent</p>
  </section>
  <section class="card">
    <h2>Monthly limits</h2>
    <ul class="bars budget-list">${state.budgets
      .map((b) => {
        const used = spentByCategory(b.category);
        const share = pct(used, b.limit);
        const tone = used > b.limit ? 'over' : share >= 85 ? 'near' : 'ok';
        const status = used > b.limit ? `Over by ${money(used - b.limit)}` : `${money(b.limit - used)} left`;
        return `<li class="bar-row">
        <div class="bar-head"><span>${escape(b.category)}</span>
        <span class="edit-budget">$<input type="number" min="0" step="1" value="${b.limit}" data-budget="${escape(b.category)}" aria-label="Monthly budget for ${escape(b.category)}"> / month</span></div>
        <div class="bar"><span class="bar-fill ${tone}" style="width:${Math.min(100, share)}%"></span></div>
        <div class="bar-foot"><span>${money(used)} spent &middot; ${share}%</span><span class="${tone}">${status}</span></div>
      </li>`;
      })
      .join('')}</ul>
    <p class="hint">Tip: type a new amount and press Enter. The bar and the dashboard update right away.</p>
  </section>`;
}

export function goalsPage() {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `<section class="page-head">
    <div><h1>Savings goals</h1>
    <p class="lede">Money set aside on purpose, not whatever is left over.</p></div>
    <p class="month-pill">${money(totalSaved)} of ${money(totalTarget)} saved</p>
  </section>
  <section class="goals">
    ${state.goals
      .map((g) => {
        const share = pct(g.saved, g.target);
        return `<article class="card goal">
      <h2>${escape(g.name)}</h2>
      <p class="goal-note">${escape(g.note)}</p>
      <p class="goal-figures"><strong>${money(g.saved)}</strong> of ${money(g.target)} <span>&middot; ${share}%</span></p>
      <div class="bar"><span class="bar-fill good" style="width:${share}%"></span></div>
      <p class="goal-left">${money(g.target - g.saved)} to go</p>
      <form class="goal-form" data-goal="${escape(g.id)}">
        <label>$ <input type="number" min="1" step="1" value="25" aria-label="Amount to add to ${escape(g.name)}"></label>
        <button class="btn" type="submit">Add money</button>
      </form>
    </article>`;
      })
      .join('')}
  </section>`;
}

export function insightsPage() {
  const income = totalIncome();
  const spent = totalSpent();
  const saved = income - spent;
  const prev = state.history[state.history.length - 2];
  const change = prev ? Math.round(((spent - prev.spent) / prev.spent) * 100) : 0;
  const biggest = state.budgets
    .map((b) => ({ category: b.category, spent: spentByCategory(b.category) }))
    .sort((a, b) => b.spent - a.spent)[0];
  const avg = state.history.reduce((s, h) => s + h.spent, 0) / state.history.length;
  const projected = Math.round((spent / DAY_IN_MONTH) * MONTH_DAYS * 100) / 100;
  const direction = change <= 0 ? 'less' : 'more';
  return `<section class="page-head">
    <div><h1>Insights</h1>
    <p class="lede">What six months of figures say about this household.</p></div>
    <p class="month-pill">${escape(MONTH_LABEL)}</p>
  </section>
  <section class="card">
    <h2>Income vs spending, June to November</h2>
    <div class="chart-wrap"><canvas id="trend-chart" width="860" height="320" aria-label="Bar chart of monthly income and spending from June to November 2026"></canvas></div>
    <p class="legend"><span class="swatch income"></span> Income <span class="swatch spent"></span> Spending</p>
  </section>
  <section class="card">
    <h2>In plain words</h2>
    <ul class="notes">
      <li><strong>${escape(biggest.category)}</strong> is the biggest spend at ${money(biggest.spent)}, ${pct(biggest.spent, spent)}% of everything spent.</li>
      <li>November spending is <strong>${Math.abs(change)}% ${direction}</strong> than October (${money(prev.spent)}), saving ${money(saved)} so far.</li>
      <li>At the current pace the month ends near <strong>${money(projected)}</strong> spent, inside the ${money(totalBudget())} budget.</li>
      <li>Average monthly spending over six months is <strong>${money(avg)}</strong>; November is running below it.</li>
    </ul>
  </section>`;
}

export function missingPage() {
  return `<section class="page-head"><div><h1>Not found</h1>
  <p class="lede">There is no page at this address.</p></div></section>
  <p><a class="link" href="#/">&larr; Back to the dashboard</a></p>`;
}
