// Hearth Ledger — routing and events. One page per hash route; every
// control on every page works and re-renders from the same state.

import {
  addGoal, addTransaction, contributeToGoal, deleteTransaction, loadState,
  markAllBillsPaid, resetAll, saveState, setBudget, toggleBill,
} from './state.js';
import { renderDashboard } from './views-dashboard.js';
import { renderBudget } from './views-budget.js';
import { renderTransactions } from './views-transactions.js';
import { renderBills } from './views-bills.js';
import { renderGoals } from './views-goals.js';
import { renderInsights } from './views-insights.js';

let state = loadState();

// Transaction list filters live here so a re-render keeps them.
window.__ledgerFilter = { category: 'any', size: 'any' };

const ROUTES = {
  '/': renderDashboard,
  '/budget': renderBudget,
  '/transactions': renderTransactions,
  '/bills': renderBills,
  '/goals': renderGoals,
  '/insights': renderInsights,
};

const NAV = [
  { route: '/', label: 'Dashboard' },
  { route: '/budget', label: 'Budget' },
  { route: '/transactions', label: 'Transactions' },
  { route: '/bills', label: 'Bills' },
  { route: '/goals', label: 'Goals' },
  { route: '/insights', label: 'Insights' },
];

function currentRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1) || '/';
  return ROUTES[path] ? path : '/';
}

function render() {
  const route = currentRoute();
  const view = ROUTES[route];
  const app = document.getElementById('app');
  app.innerHTML = route === '/transactions'
    ? view(state, window.__ledgerFilter)
    : view(state);
  document.querySelectorAll('[data-route]').forEach((link) => {
    if (link.getAttribute('data-route') === route) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
  const titles = {
    '/': 'Hearth Ledger — Household Budget Planner',
    '/budget': 'Budget — Hearth Ledger',
    '/transactions': 'Transactions — Hearth Ledger',
    '/bills': 'Bills — Hearth Ledger',
    '/goals': 'Savings goals — Hearth Ledger',
    '/insights': 'Insights — Hearth Ledger',
  };
  document.title = titles[route] || titles['/'];
  const note = document.getElementById('tx-note');
  if (note) note.textContent = '';
  const goalNote = document.getElementById('goal-note');
  if (goalNote) goalNote.textContent = '';
  window.scrollTo(0, 0);
}

function updateCalc() {
  const input = document.getElementById('calc-monthly');
  const year = document.getElementById('calc-year');
  const five = document.getElementById('calc-five');
  if (!input || !year || !five) return;
  const monthly = Number(input.value) || 0;
  const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  year.textContent = fmt(monthly * 12);
  five.textContent = fmt(monthly * 60);
}

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.id === 'add-tx') {
    event.preventDefault();
    const data = new FormData(form);
    const result = addTransaction(state, {
      date: data.get('date'),
      payee: data.get('payee'),
      category: data.get('category'),
      amount: data.get('amount'),
    });
    const note = document.getElementById('tx-note');
    if (!result.ok) {
      if (note) note.textContent = result.error;
      return;
    }
    state = result.state;
    render();
    const after = document.getElementById('tx-note');
    if (after) after.textContent = 'Added — the ledger and the balance are updated.';
  }
  if (form.id === 'add-goal') {
    event.preventDefault();
    const data = new FormData(form);
    const result = addGoal(state, {
      name: data.get('name'),
      target: data.get('target'),
      note: data.get('note'),
    });
    const note = document.getElementById('goal-note');
    if (!result.ok) {
      if (note) note.textContent = result.error;
      return;
    }
    state = result.state;
    render();
    const after = document.getElementById('goal-note');
    if (after) after.textContent = 'Goal added — good luck with it.';
  }
});

document.addEventListener('change', (event) => {
  const el = event.target;
  if (el.matches('[data-budget]')) {
    state = setBudget(state, el.getAttribute('data-budget'), el.value);
    render();
    return;
  }
  if (el.matches('[data-filter]')) {
    const key = el.getAttribute('data-filter');
    window.__ledgerFilter[key] = el.value;
    render();
    return;
  }
  if (el.id === 'calc-monthly') updateCalc();
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'calc-monthly') updateCalc();
});

document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.getAttribute('data-action');
  if (action === 'delete-tx') {
    state = deleteTransaction(state, el.getAttribute('data-id'));
    render();
  }
  if (action === 'toggle-bill') {
    state = toggleBill(state, el.getAttribute('data-id'));
    render();
  }
  if (action === 'pay-all-bills') {
    state = markAllBillsPaid(state);
    render();
  }
  if (action === 'goal-add') {
    state = contributeToGoal(state, el.getAttribute('data-id'), el.getAttribute('data-amount'));
    render();
  }
  if (action === 'reset-budgets') {
    state = resetAll();
    render();
  }
});

window.addEventListener('hashchange', render);

render();
