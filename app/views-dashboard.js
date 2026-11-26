// Dashboard — the front page: the month at a glance.

import { HOUSEHOLD } from './data.js';
import { money, pctOne, shortDate } from './format.js';
import {
  billsDueTotal, moneyLeft, nextBill, savingsRate, spentByCategory, totalBudget, totalIncome, totalSpent,
} from './state.js';
import { donutChart } from './charts.js';

export function renderDashboard(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const left = moneyLeft(state);
  const budget = totalBudget(state);
  const rate = savingsRate(state);
  const byCat = spentByCategory(state);
  const top = state.categories
    .map((c) => ({ ...c, spent: byCat[c.id] || 0 }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 6);
  const next = nextBill(state);
  const due = billsDueTotal(state);
  const dueCount = state.bills.filter((b) => !b.paid).length;
  const recent = [...state.transactions].slice(-5).reverse();
  const donutParts = state.categories
    .map((c) => ({ label: c.name, value: byCat[c.id] || 0 }))
    .sort((a, b) => b.value - a.value);
  const goals = state.goals;

  const topRows = top
    .map((c) => {
      const share = budget > 0 ? (c.spent / budget) * 100 : 0;
      return `<li class="cat-row"><span class="cat-name">${c.name}</span><span class="cat-bar"><span style="width:${Math.min(100, share).toFixed(1)}%"></span></span><span class="cat-amount">${money(c.spent)}</span></li>`;
    })
    .join('');

  const goalRows = goals
    .map((g) => {
      const done = g.target > 0 ? Math.min(100, (g.saved / g.target) * 100) : 0;
      return `<li class="mini-goal"><span>${g.name}</span><span class="bar"><span style="width:${done.toFixed(1)}%"></span></span><span>${Math.round(done)}%</span></li>`;
    })
    .join('');

  const recentRows = recent
    .map((tx) => `<li><span>${shortDate(tx.date)}</span><span>${tx.payee}</span><span class="amount">${money(tx.amount)}</span></li>`)
    .join('');

  return `
  <section class="hero">
    <p class="eyebrow">${HOUSEHOLD.month} · ${HOUSEHOLD.members}</p>
    <h1>Your household, on budget.</h1>
    <p class="lede">Hearth Ledger keeps the Marlowe household's money in one place: what comes in, what goes out, what is still due, and what the family is saving for — all from real figures, updated as you spend.</p>
    <p class="hero-actions"><a class="button" href="#/budget">See the budget</a> <a class="button ghost" href="#/transactions">Add spending</a></p>
  </section>

  <section class="cards" aria-label="November summary">
    <article class="card"><h2>Income</h2><p class="big">${money(income)}</p><p class="sub">Two salaries, paid on the 1st</p></article>
    <article class="card"><h2>Spent</h2><p class="big">${money(spent)}</p><p class="sub">${pctOne(spent / budget)} of ${money(budget)} planned</p></article>
    <article class="card"><h2>Left</h2><p class="big">${money(left)}</p><p class="sub">Still in the account this month</p></article>
    <article class="card"><h2>Savings rate</h2><p class="big">${pctOne(rate)}</p><p class="sub">${money(byCat.savings || 0)} moved to savings</p></article>
  </section>

  <div class="grid-two">
    <section class="panel" aria-label="Where the money went">
      <h2>Where the money went</h2>
      ${donutChart(donutParts, spent, 220)}
      <ul class="cat-list">${topRows}</ul>
    </section>

    <section class="panel" aria-label="Coming up">
      <h2>Coming up</h2>
      ${next
        ? `<p class="next-bill">Next bill: <strong>${next.name}</strong> — ${money(next.amount)}, due on the ${next.dueDay}th. ${dueCount} bill${dueCount === 1 ? '' : 's'} still to pay, ${money(due)} in total.</p>`
        : `<p class="next-bill">Every bill this month is paid. Nothing is still due.</p>`}
      <h3>Savings goals</h3>
      <ul class="mini-goals">${goalRows}</ul>
      <p><a href="#/bills">See all bills →</a> &nbsp; <a href="#/goals">See all goals →</a></p>
    </section>
  </div>

  <section class="panel" aria-label="Recent spending">
    <h2>Recent spending</h2>
    <ul class="recent">${recentRows}</ul>
    <p><a href="#/transactions">See all ${state.transactions.length} transactions →</a></p>
  </section>`;
}
