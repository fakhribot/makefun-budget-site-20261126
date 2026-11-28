// The site's wiring: hash routes for the five pages, and the controls on
// each page. window.__shotReady is false while a page renders and true once
// it is on screen, so a screenshot script knows when to capture.

import { CATEGORIES } from './data.js';
import { addToGoal, addTransaction, deleteTransaction, resetDemo, setBudget, state } from './store.js';
import { budgetsPage, dashboard, goalsPage, insightsPage, missingPage, transactionsPage } from './views.js';
import { drawTrend } from './chart.js';

const app = document.getElementById('app');
const nav = document.querySelectorAll('[data-nav]');

const PAGES = {
  '/': { title: 'Rahma Family Budget', view: dashboard },
  '/transactions': { title: 'Transactions | Rahma Family Budget', view: () => transactionsPage(currentFilter()) },
  '/budgets': { title: 'Budgets | Rahma Family Budget', view: budgetsPage },
  '/goals': { title: 'Savings goals | Rahma Family Budget', view: goalsPage },
  '/insights': { title: 'Insights | Rahma Family Budget', view: insightsPage },
};

function currentFilter() {
  const match = location.hash.match(/[?&]cat=([^&]+)/);
  if (!match) return 'All';
  const name = decodeURIComponent(match[1]);
  return CATEGORIES.includes(name) ? name : 'All';
}

function route() {
  const path = (location.hash.match(/^#(\/[^?]*)?/) || [])[1] || '/';
  return PAGES[path] ? path : null;
}

function render() {
  window.__shotReady = false;
  const path = route();
  const page = path ? PAGES[path] : null;
  document.title = page ? page.title : 'Not found | Rahma Family Budget';
  app.innerHTML = page ? page.view() : missingPage();
  nav.forEach((a) => {
    const here = a.getAttribute('href') === `#${path ?? '/missing'}`;
    a.classList.toggle('on', here);
    if (here) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (path === '/insights') {
    drawTrend(document.getElementById('trend-chart'), state.history);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function rerender() {
  render();
}

// One delegated listener covers every control the pages render.
app.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.id === 'add-form') {
    event.preventDefault();
    const amount = Number(form.amount.value);
    const note = form.note.value;
    const date = form.date.value;
    const kind = form.kind.value;
    const category = form.category.value;
    const hint = document.getElementById('form-note');
    if (!Number.isFinite(amount) || amount <= 0 || !date || !note.trim()) {
      hint.textContent = 'Please fill in an amount, a date and a note.';
      return;
    }
    addTransaction({ kind, amount, category, note, date });
    hint.textContent = 'Added. The totals everywhere already include it.';
    form.reset();
    form.date.value = '2026-11-28';
    render();
    return;
  }
  if (form.classList.contains('goal-form')) {
    event.preventDefault();
    const input = form.querySelector('input');
    const amount = Number(input.value);
    if (Number.isFinite(amount) && amount > 0) {
      addToGoal(form.dataset.goal, amount);
      render();
    }
  }
});

app.addEventListener('click', (event) => {
  const del = event.target.closest('[data-del]');
  if (del) {
    deleteTransaction(del.dataset.del);
    render();
    return;
  }
  if (event.target.id === 'reset-demo') {
    resetDemo();
    render();
  }
});

app.addEventListener('change', (event) => {
  const input = event.target.closest('[data-budget]');
  if (!input) return;
  const limit = Number(input.value);
  if (Number.isFinite(limit) && limit >= 0) {
    setBudget(input.dataset.budget, limit);
    render();
  }
});

window.addEventListener('hashchange', render);
render();
