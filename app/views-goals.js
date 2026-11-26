// Family Budget Hub — Savings Goals view: the four things the family is
// saving for, with progress bars and a working contribute button.

import { contributeToGoal, escapeHtml, getGoals, money, money0, pct } from './store.js';

export function renderGoals() {
  const goals = getGoals();
  const totalSaved = goals.reduce((sum, g) => sum + g.saved, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.target, 0);

  const cards = goals
    .map((g) => {
      const progress = pct(g.saved, g.target);
      const left = Math.max(0, g.target - g.saved);
      return `<article class="goal-card">
        <h2>${g.label}</h2>
        <p class="goal-amount"><strong>${money0(g.saved)}</strong> <span>of ${money0(g.target)}</span></p>
        <div class="bar big"><span style="width:${Math.min(100, progress)}%"></span></div>
        <p class="goal-meta">${progress}% funded · ${money0(left)} to go</p>
        <p class="goal-note">${escapeHtml(g.note)}</p>
        <form class="contribute" data-goal="${g.id}">
          <label class="sr-only" for="add-${g.id}">Add to ${g.label}</label>
          <input id="add-${g.id}" name="amount" type="number" min="1" step="1" placeholder="$ amount" required>
          <button class="btn primary" type="submit">Contribute</button>
        </form>
        <p class="save-note" id="saved-${g.id}" aria-live="polite"></p>
      </article>`;
    })
    .join('');

  return `
  <section class="page-head">
    <div>
      <p class="eyebrow">November 2026</p>
      <h1>Savings goals</h1>
      <p class="lede"><strong>${money0(totalSaved)} saved</strong> toward ${money0(totalTarget)} of goals —
      ${pct(totalSaved, totalTarget)}% of the way there. The $1,200 monthly savings transfer is split
      across these goals on payday; add extra money any time with the contribute box.</p>
    </div>
  </section>

  <section class="goals-grid">${cards}</section>

  <section class="panel">
    <h2>How the $1,200 monthly saving is split</h2>
    <p>Emergency Fund gets <strong>$500</strong> — it is the safety net and comes first. New Car gets
    <strong>$300</strong>, Kids Education <strong>$250</strong> and the Family Vacation <strong>$150</strong>.
    At that pace the emergency fund is full in about 8 months, and the vacation is paid for by June.</p>
  </section>`;
}

export function bindGoals(root) {
  root.querySelectorAll('.contribute').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const goalId = form.dataset.goal;
      const added = contributeToGoal(goalId, form.amount.value);
      if (added > 0) {
        const note = root.querySelector(`#saved-${goalId}`);
        if (note) note.textContent = `Added ${money(added)} — nice work!`;
        form.reset();
        window.dispatchEvent(new CustomEvent('goals:changed', { detail: { goalId } }));
        // Refresh the numbers in place without losing the note.
        const card = form.closest('.goal-card');
        const goal = getGoals().find((g) => g.id === goalId);
        if (card && goal) {
          const strong = card.querySelector('.goal-amount strong');
          if (strong) strong.textContent = money0(goal.saved);
          const bar = card.querySelector('.bar span');
          if (bar) bar.style.width = `${Math.min(100, pct(goal.saved, goal.target))}%`;
          const meta = card.querySelector('.goal-meta');
          if (meta) meta.textContent = `${pct(goal.saved, goal.target)}% funded · ${money0(Math.max(0, goal.target - goal.saved))} to go`;
        }
      }
    });
  });
}
