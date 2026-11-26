// Budget — the twelve envelopes, editable, with spent against planned.

import { money, pct } from './format.js';
import { spentByCategory, totalBudget, totalSpent } from './state.js';

export function renderBudget(state) {
  const byCat = spentByCategory(state);
  const budget = totalBudget(state);
  const spent = totalSpent(state);

  const rows = state.categories
    .map((c) => {
      const used = byCat[c.id] || 0;
      const left = c.budget - used;
      const usedPct = c.budget > 0 ? used / c.budget : 0;
      const over = left < 0;
      const leftText = over
        ? `<span class="over">${money(-left)} over</span>`
        : `${money(left)} left`;
      return `<tr>
        <td><strong>${c.name}</strong><br><span class="note">${c.note}</span></td>
        <td><label class="visually-hidden" for="budget-${c.id}">Planned for ${c.name}</label><input id="budget-${c.id}" type="number" min="0" step="1" value="${c.budget}" data-budget="${c.id}" aria-label="Planned budget for ${c.name}"></td>
        <td>${money(used)}</td>
        <td>${leftText}</td>
        <td><span class="bar ${over ? 'over' : ''}"><span style="width:${Math.min(100, usedPct * 100).toFixed(1)}%"></span></span> ${pct(usedPct)}</td>
      </tr>`;
    })
    .join('');

  return `
  <section class="page-head">
    <h1>The November budget</h1>
    <p class="lede">Twelve envelopes, one for each part of the household's month. Change a planned figure and the totals move with it — the budget is a plan, not a prison.</p>
  </section>

  <section class="panel">
    <table class="budget-table">
      <thead><tr><th>Category</th><th>Planned</th><th>Spent</th><th>Left</th><th>Used</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td><strong>Total</strong></td><td><strong>${money(budget)}</strong></td><td><strong>${money(spent)}</strong></td><td><strong>${money(budget - spent)}</strong></td><td><strong>${pct(spent / budget)}</strong></td></tr></tfoot>
    </table>
    <p class="actions"><button class="button ghost" type="button" data-action="reset-budgets">Reset to the November plan</button></p>
    <p class="tip">Flexible envelopes: if groceries run over one week, take the extra from dining out — never from savings. The plan only works if the money you move is money you can see.</p>
  </section>`;
}
