// Goals — what the household is saving for, and how close it is.

import { money } from './format.js';

export function renderGoals(state) {
  const totalTarget = state.goals.reduce((sum, g) => sum + g.target, 0);
  const totalSaved = state.goals.reduce((sum, g) => sum + g.saved, 0);

  const cards = state.goals
    .map((g) => {
      const done = g.target > 0 ? Math.min(100, (g.saved / g.target) * 100) : 0;
      const finished = g.saved >= g.target;
      return `<article class="goal-card ${finished ? 'done' : ''}">
        <h2>${g.name} ${finished ? '<span class="badge">Done</span>' : ''}</h2>
        <p class="goal-figures"><strong>${money(g.saved)}</strong> of ${money(g.target)} saved</p>
        <p class="bar"><span style="width:${done.toFixed(1)}%"></span></p>
        <p class="goal-pct">${Math.round(done)}% there · ${money(Math.max(0, g.target - g.saved))} to go</p>
        <p class="note">${g.note || ''}</p>
        ${finished
          ? '<p class="fully-funded">Fully funded — the goal is reached.</p>'
          : `<p class="goal-add">
              <button type="button" class="button small" data-action="goal-add" data-id="${g.id}" data-amount="25">+$25</button>
              <button type="button" class="button small" data-action="goal-add" data-id="${g.id}" data-amount="50">+$50</button>
              <button type="button" class="button small" data-action="goal-add" data-id="${g.id}" data-amount="100">+$100</button>
            </p>`}
      </article>`;
    })
    .join('');

  return `
  <section class="page-head">
    <h1>Savings goals</h1>
    <p class="lede">Four things the Marlowe household is working towards. Small, regular contributions beat one big gesture — the emergency fund grew $25 at a time.</p>
  </section>

  <section class="goals-grid">${cards}</section>

  <section class="panel">
    <p class="totals-line"><strong>${money(totalSaved)}</strong> saved towards <strong>${money(totalTarget)}</strong> across ${state.goals.length} goals.</p>
    <form id="add-goal" class="add-form">
      <label>New goal <input type="text" name="name" placeholder="e.g. New washing machine" required></label>
      <label>Target ($) <input type="number" name="target" min="1" step="1" placeholder="500" required></label>
      <label>Why it matters <input type="text" name="note" placeholder="A sentence to keep you going"></label>
      <button class="button" type="submit">Add goal</button>
    </form>
    <p class="form-note" id="goal-note" aria-live="polite"></p>
  </section>`;
}
