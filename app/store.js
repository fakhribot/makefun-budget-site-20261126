// The household's state: what the site remembers in localStorage, and the
// sums every page reads. First visit seeds the demo figures from data.js;
// afterwards the household's own edits are what loads.

import { BUDGETS_SEED, GOALS_SEED, HISTORY_SEED, TRANSACTIONS_SEED } from './data.js';

const KEY = 'rahma-budget-v1';

function seed() {
  return {
    transactions: TRANSACTIONS_SEED.map((t) => ({ ...t })),
    budgets: BUDGETS_SEED.map((b) => ({ ...b })),
    goals: GOALS_SEED.map((g) => ({ ...g })),
    history: HISTORY_SEED.map((h) => ({ ...h })),
  };
}

function readStored() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.budgets)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export const state = readStored() ?? seed();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or a full store: the page still works for this visit.
  }
}

export function resetDemo() {
  const fresh = seed();
  state.transactions = fresh.transactions;
  state.budgets = fresh.budgets;
  state.goals = fresh.goals;
  state.history = fresh.history;
  save();
}

let nextId = 100;
export function addTransaction({ kind, amount, category, note, date }) {
  const row = {
    id: `u${nextId++}`,
    date,
    kind,
    category: kind === 'income' ? '' : category,
    note: note.trim() || (kind === 'income' ? 'Income' : 'Expense'),
    amount: Math.round(amount * 100) / 100,
  };
  state.transactions.push(row);
  if (kind === 'expense') syncHistory();
  save();
  return row;
}

export function deleteTransaction(id) {
  const at = state.transactions.findIndex((t) => t.id === id);
  if (at === -1) return false;
  const [gone] = state.transactions.splice(at, 1);
  if (gone.kind === 'expense') syncHistory();
  save();
  return true;
}

export function setBudget(category, limit) {
  const row = state.budgets.find((b) => b.category === category);
  if (!row) return false;
  row.limit = Math.max(0, Math.round(limit * 100) / 100);
  save();
  return true;
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return false;
  goal.saved = Math.min(goal.target, Math.round((goal.saved + amount) * 100) / 100);
  save();
  return true;
}

// Keep November's history row honest when the household edits its spending.
function syncHistory() {
  const spent = totalSpent();
  const row = state.history.find((h) => h.month === 'Nov');
  if (row) row.spent = Math.round(spent * 100) / 100;
}

export function totalIncome() {
  return state.transactions
    .filter((t) => t.kind === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
}

export function totalSpent() {
  return state.transactions
    .filter((t) => t.kind === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
}

export function spentByCategory(category) {
  return state.transactions
    .filter((t) => t.kind === 'expense' && t.category === category)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function totalBudget() {
  return state.budgets.reduce((sum, b) => sum + b.limit, 0);
}

export function byDateDesc(rows) {
  return [...rows].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}
