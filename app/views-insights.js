// Insights — what the numbers mean, and what to do next.

import { MONTHS } from './data.js';
import { money, pctOne } from './format.js';
import { bucketSplit, moneyLeft, totalSpent } from './state.js';
import { monthBars, splitBar } from './charts.js';

export function renderInsights(state) {
  const buckets = bucketSplit(state);
  const left = moneyLeft(state);
  const spent = totalSpent(state);
  const monthly = 900;

  const legend = buckets
    .map((b) => `<li><span class="swatch" style="background:${b.color}"></span> <strong>${b.label}</strong> — ${money(b.amount)} (${pctOne(b.pct)})<br><span class="note">${b.detail}</span></li>`)
    .join('');

  const monthMin = Math.min(...MONTHS.map((m) => m.spent));
  const monthMax = Math.max(...MONTHS.map((m) => m.spent));

  return `
  <section class="page-head">
    <h1>Insights</h1>
    <p class="lede">The numbers, read back as advice. November is nearly over, the plan held, and three small moves would make December easier.</p>
  </section>

  <section class="panel">
    <h2>The 50 / 30 / 20 rule</h2>
    <p>Needs should take about half of what comes in, wants about a third, and savings a fifth. The Marlowes sit differently — and that is the story of this month.</p>
    ${splitBar(buckets)}
    <ul class="legend-list">${legend}</ul>
    <p>Rent is the squeeze: at ${money(1850)} it is nearly a third of the household's income on its own, so needs run at ${pctOne(buckets[0].pct)} instead of 50%. The household answers it by keeping wants low — ${pctOne(buckets[1].pct)} — and saving ${pctOne(buckets[2].pct)} anyway. That is the right trade while the rent is what it is.</p>
  </section>

  <section class="panel">
    <h2>Savings calculator</h2>
    <p>Set aside the same amount every month and see where it lands. The household's usual ${money(monthly)} a month is already in the box.</p>
    <label class="calc-label">Save each month ($) <input id="calc-monthly" type="number" min="0" step="10" value="${monthly}"></label>
    <p class="calc-result">In one year: <strong id="calc-year">${money(monthly * 12)}</strong> · in five years: <strong id="calc-five">${money(monthly * 60)}</strong></p>
    <p class="note">No interest counted — this is the plain sum, the floor of what regular saving builds.</p>
  </section>

  <section class="panel">
    <h2>Six months of spending</h2>
    ${monthBars(MONTHS)}
    <p>Spending ran between ${money(monthMin)} and ${money(monthMax)} a month for six months, and stayed below income every single month. The household's most expensive month was July at ${money(5105)}; its cheapest was June at ${money(4720)}. Steady, not lucky — the plan is doing the work.</p>
  </section>

  <section class="panel">
    <h2>Three things to do next</h2>
    <ol class="tips">
      <li><strong>Move the unspent ${money(left)} to savings.</strong> The emergency fund needs ${money(1650)} more to reach its ${money(6000)} target — this month's leftover covers more than half of it in one move.</li>
      <li><strong>Watch clothing and dining in December.</strong> Together they cost ${money(336.6)} in November and are the two envelopes most likely to overshoot when the holidays arrive.</li>
      <li><strong>Shop the market once, not twice.</strong> Six market trips in November averaged ${money(97.45)} each — a single bigger weekly shop with a list usually beats two quick ones.</li>
    </ol>
  </section>`;
}
