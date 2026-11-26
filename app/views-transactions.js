// Transactions — the full ledger, with an add form and filters.

import { money, shortDate } from './format.js';
import { categoryName, totalIncome } from './state.js';

export function renderTransactions(state, filter) {
  const f = filter || { category: 'any', size: 'any' };
  const income = totalIncome(state);

  let shown = [...state.transactions].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  if (f.category !== 'any') shown = shown.filter((tx) => tx.category === f.category);
  if (f.size === 'big') shown = shown.filter((tx) => tx.amount >= 100);
  if (f.size === 'small') shown = shown.filter((tx) => tx.amount < 100);

  const shownTotal = shown.reduce((sum, tx) => sum + Number(tx.amount || 0), 0);

  const options = state.categories
    .map((c) => `<option value="${c.id}" ${f.category === c.id ? 'selected' : ''}>${c.name}</option>`)
    .join('');

  let balance = income;
  const rows = shown
    .map((tx) => {
      balance -= tx.amount;
      return `<tr>
        <td>${shortDate(tx.date)}</td>
        <td>${tx.payee}</td>
        <td class="cat-col">${categoryName(state, tx.category)}</td>
        <td class="amount">${money(tx.amount)}</td>
        <td class="amount">${money(balance)}</td>
        <td><button type="button" class="link-button" data-action="delete-tx" data-id="${tx.id}">Delete</button></td>
      </tr>`;
    })
    .join('');

  return `
  <section class="page-head">
    <h1>Transactions</h1>
    <p class="lede">Every dollar out of the Marlowe account in November, in the order it left. Add spending as it happens and the running balance keeps up.</p>
  </section>

  <section class="panel">
    <form id="add-tx" class="add-form">
      <label>Date <input type="date" name="date" value="2026-11-27" required></label>
      <label>What was it? <input type="text" name="payee" placeholder="e.g. Green Market — weekly shop" required></label>
      <label>Category <select name="category">${state.categories.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button class="button" type="submit">Add spending</button>
    </form>
    <p class="form-note" id="tx-note" aria-live="polite"></p>
  </section>

  <section class="panel">
    <div class="filters">
      <label>Category
        <select id="filter-category" data-filter="category">
          <option value="any" ${f.category === 'any' ? 'selected' : ''}>All categories</option>
          ${options}
        </select>
      </label>
      <label>Size
        <select id="filter-size" data-filter="size">
          <option value="any" ${f.size === 'any' ? 'selected' : ''}>Any amount</option>
          <option value="big" ${f.size === 'big' ? 'selected' : ''}>$100 and over</option>
          <option value="small" ${f.size === 'small' ? 'selected' : ''}>Under $100</option>
        </select>
      </label>
      <p class="count">${shown.length} entries, ${money(shownTotal)} shown</p>
    </div>
    <div class="table-scroll">
    <table class="ledger-table">
      <thead><tr><th>Date</th><th>What</th><th class="cat-col">Category</th><th>Amount</th><th>Balance</th><th></th></tr></thead>
      <tbody>${rows || '<tr><td colspan="6">Nothing matches these filters yet.</td></tr>'}</tbody>
    </table>
    </div>
    <p class="tip">The balance starts at the month's income, ${money(income)}, and falls with each row — the same arithmetic the household checks against its bank statement.</p>
  </section>`;
}
