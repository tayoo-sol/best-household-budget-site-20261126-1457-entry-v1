// Bills — what is still due this month, and what is already paid.

import { money } from './format.js';
import { billsDue, billsDueTotal } from './state.js';

export function renderBills(state) {
  const due = billsDue(state);
  const dueTotal = billsDueTotal(state);
  const paid = state.bills.filter((b) => b.paid).sort((a, b) => a.dueDay - b.dueDay);

  const dueRows = due
    .map((b) => `<li class="bill due"><span><strong>${b.name}</strong><br><span class="note">Due on the ${b.dueDay}th of November</span></span><span class="amount">${money(b.amount)}</span><button type="button" class="button small" data-action="toggle-bill" data-id="${b.id}">Mark paid</button></li>`)
    .join('');

  const paidRows = paid
    .map((b) => `<li class="bill paid"><span><strong>${b.name}</strong><br><span class="note">Paid on the ${b.dueDay}th</span></span><span class="amount">${money(b.amount)}</span><span class="paid-mark">✓ Paid</span></li>`)
    .join('');

  return `
  <section class="page-head">
    <h1>Bills</h1>
    <p class="lede">The regular bills of the Marlowe household, in the order they fall due. Pay each one the day after payday and the month never surprises you.</p>
  </section>

  <section class="panel">
    <h2>Still to pay — ${due.length} bill${due.length === 1 ? '' : 's'}, ${money(dueTotal)}</h2>
    ${due.length
      ? `<ul class="bills">${dueRows}</ul>
         <p class="actions"><button class="button" type="button" data-action="pay-all-bills">Mark all bills paid</button></p>`
      : `<p>Nothing is still due — every bill this month is paid.</p>`}
  </section>

  <section class="panel">
    <h2>Paid — ${paid.length} bill${paid.length === 1 ? '' : 's'}</h2>
    <ul class="bills">${paidRows}</ul>
    <p class="tip">Paying the day after payday works because the money is there before the month's spending starts. Rent and the big bills go first; the small ones follow in due order.</p>
  </section>`;
}
