// State: the seed data from data.js, copied into localStorage so the
// household can edit budgets, add spending, pay bills and feed goals,
// and every page re-renders from the same numbers.

import { BILLS, CATEGORIES, GOALS, INCOME, TRANSACTIONS } from './data.js';

export const STORAGE_KEY = 'hearth-ledger-v1';

function clone(v) {
  return JSON.parse(JSON.stringify(v));
}

export function seedState() {
  return {
    income: clone(INCOME),
    categories: clone(CATEGORIES),
    transactions: clone(TRANSACTIONS),
    bills: clone(BILLS),
    goals: clone(GOALS),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions) || !Array.isArray(parsed.categories)) {
      return seedState();
    }
    return parsed;
  } catch {
    return seedState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the page still works in memory.
  }
}

export function resetAll() {
  const fresh = seedState();
  saveState(fresh);
  return fresh;
}

export function totalIncome(state) {
  return state.income.reduce((sum, row) => sum + Number(row.amount || 0), 0);
}

export function totalBudget(state) {
  return state.categories.reduce((sum, row) => sum + Number(row.budget || 0), 0);
}

export function spentByCategory(state) {
  const spent = {};
  for (const cat of state.categories) spent[cat.id] = 0;
  for (const tx of state.transactions) {
    if (spent[tx.category] === undefined) spent[tx.category] = 0;
    spent[tx.category] += Number(tx.amount || 0);
  }
  return spent;
}

export function totalSpent(state) {
  return state.transactions.reduce((sum, tx) => sum + Number(tx.amount || 0), 0);
}

export function moneyLeft(state) {
  return totalIncome(state) - totalSpent(state);
}

export function savingsRate(state) {
  const income = totalIncome(state);
  if (!income) return 0;
  const saved = spentByCategory(state).savings || 0;
  return saved / income;
}

export function categoryName(state, id) {
  const found = state.categories.find((c) => c.id === id);
  return found ? found.name : id;
}

export function bucketSplit(state) {
  const spent = spentByCategory(state);
  const pick = (ids) => ids.reduce((sum, id) => sum + (spent[id] || 0), 0);
  const income = totalIncome(state);
  const needs = pick(['housing', 'groceries', 'utilities', 'transport', 'health', 'kids']);
  const wants = pick(['dining', 'entertainment', 'clothing', 'home', 'personal']);
  const savings = spent.savings || 0;
  const unspent = Math.max(0, income - totalSpent(state));
  const share = (v) => (income ? v / income : 0);
  return [
    { id: 'needs', label: 'Needs', color: '#1d5c46', amount: needs, pct: share(needs), detail: 'Housing, groceries, utilities, transport, health, kids & school' },
    { id: 'wants', label: 'Wants', color: '#c98a2e', amount: wants, pct: share(wants), detail: 'Dining out, entertainment, clothing, home & garden, personal' },
    { id: 'savings', label: 'Savings', color: '#4a7d8c', amount: savings, pct: share(savings), detail: 'Moved to savings on payday' },
    { id: 'unspent', label: 'Unspent', color: '#b7c9b3', amount: unspent, pct: share(unspent), detail: 'Left over at the end of the month' },
  ];
}

export function billsDue(state) {
  return state.bills.filter((b) => !b.paid).sort((a, b) => a.dueDay - b.dueDay);
}

export function billsDueTotal(state) {
  return billsDue(state).reduce((sum, b) => sum + Number(b.amount || 0), 0);
}

export function nextBill(state) {
  return billsDue(state)[0] || null;
}

export function addTransaction(state, fields) {
  const payee = String(fields.payee || '').trim();
  const category = String(fields.category || '');
  const amount = Number(fields.amount);
  const date = String(fields.date || '');
  if (!payee) return { ok: false, error: 'Give the spending a name.' };
  if (!state.categories.some((c) => c.id === category)) return { ok: false, error: 'Pick a category.' };
  if (!Number.isFinite(amount) || amount <= 0) return { ok: false, error: 'Amount must be more than $0.' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { ok: false, error: 'Pick a date.' };
  const tx = {
    id: 'tx-' + Date.now().toString(36),
    date,
    payee,
    category,
    amount: Math.round(amount * 100) / 100,
  };
  const next = clone(state);
  next.transactions.push(tx);
  next.transactions.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  saveState(next);
  return { ok: true, state: next, tx };
}

export function deleteTransaction(state, id) {
  const next = clone(state);
  next.transactions = next.transactions.filter((tx) => tx.id !== id);
  saveState(next);
  return next;
}

export function setBudget(state, categoryId, amount) {
  const value = Number(amount);
  if (!Number.isFinite(value) || value < 0) return state;
  const next = clone(state);
  const cat = next.categories.find((c) => c.id === categoryId);
  if (!cat) return state;
  cat.budget = Math.round(value * 100) / 100;
  saveState(next);
  return next;
}

export function toggleBill(state, id) {
  const next = clone(state);
  const bill = next.bills.find((b) => b.id === id);
  if (!bill) return state;
  bill.paid = !bill.paid;
  saveState(next);
  return next;
}

export function markAllBillsPaid(state) {
  const next = clone(state);
  for (const bill of next.bills) bill.paid = true;
  saveState(next);
  return next;
}

export function contributeToGoal(state, id, amount) {
  const value = Number(amount);
  if (!Number.isFinite(value) || value <= 0) return state;
  const next = clone(state);
  const goal = next.goals.find((g) => g.id === id);
  if (!goal) return state;
  goal.saved = Math.min(goal.target, goal.saved + value);
  saveState(next);
  return next;
}

export function addGoal(state, fields) {
  const name = String(fields.name || '').trim();
  const target = Number(fields.target);
  if (!name) return { ok: false, error: 'Give the goal a name.' };
  if (!Number.isFinite(target) || target <= 0) return { ok: false, error: 'Target must be more than $0.' };
  const next = clone(state);
  next.goals.push({
    id: 'g-' + Date.now().toString(36),
    name,
    target: Math.round(target * 100) / 100,
    saved: 0,
    note: String(fields.note || '').trim(),
  });
  saveState(next);
  return { ok: true, state: next };
}
