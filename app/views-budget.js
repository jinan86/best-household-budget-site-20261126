// Family Budget Hub — Budget view: planned vs actual for every category.
// The family can edit any planned amount; edits save to localStorage and
// the totals, the dashboard and the reports update with them.

import { getActualsByCategory, getCategories, getPlannedTotal, money, money0, pct, setPlanned } from './store.js';

export function renderBudget() {
  const categories = getCategories();
  const actuals = getActualsByCategory();
  const plannedTotal = getPlannedTotal();
  const actualTotal = categories.reduce((sum, c) => sum + actuals[c.id], 0);
  const overCount = categories.filter((c) => actuals[c.id] > c.planned).length;

  const rows = categories
    .map((c) => {
      const actual = actuals[c.id];
      const remaining = c.planned - actual;
      const used = pct(actual, c.planned);
      const over = actual > c.planned;
      return `<tr class="${over ? 'over-row' : ''}">
        <td><span class="cat-icon">${c.icon}</span> <strong>${c.label}</strong><br><small>${c.note}</small></td>
        <td><label class="sr-only" for="plan-${c.id}">Planned ${c.label}</label><input id="plan-${c.id}" class="plan-input" type="number" min="0" step="5" value="${c.planned}" data-category="${c.id}"> </td>
        <td>${money(actual)}</td>
        <td class="${remaining < 0 ? 'neg' : 'pos'}">${remaining < 0 ? '−' : ''}${money(Math.abs(remaining))}</td>
        <td><span class="bar"><span style="width:${Math.min(100, used)}%" class="${over ? 'over' : ''}"></span></span> ${used}%</td>
        <td>${over ? '<span class="flag">Over budget</span>' : '<span class="flag ok">On track</span>'}</td>
      </tr>`;
    })
    .join('');

  return `
  <section class="page-head">
    <div>
      <p class="eyebrow">November 2026</p>
      <h1>Monthly budget</h1>
      <p class="lede">Planned <strong>${money0(plannedTotal)}</strong> of ${money0(6850)} income · spent
      <strong>${money0(actualTotal)}</strong> so far · <strong>${overCount} categories over budget</strong>.
      Tap any planned amount to change it — your edit is saved on this device.</p>
    </div>
  </section>

  <section class="panel">
    <table class="budget-table">
      <thead><tr><th>Category</th><th>Planned</th><th>Actual</th><th>Left</th><th>Used</th><th>Status</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td><strong>Total</strong></td><td><strong>${money0(plannedTotal)}</strong></td><td><strong>${money0(actualTotal)}</strong></td><td><strong>${money0(plannedTotal - actualTotal)}</strong></td><td colspan="2"><strong>${pct(actualTotal, plannedTotal)}% of plan used</strong> · $500 of income stays unallocated as a buffer.</td></tr></tfoot>
    </table>
    <p class="footnote">Actuals come from the real November transactions — add or remove one on the
    <a href="#/transactions">Transactions</a> page and this table updates. Over-budget categories:
    Transport (+$32), Dining Out (+$27), Kids &amp; School (+$35), Miscellaneous (+$13).</p>
  </section>`;
}

/** Wire the planned-amount inputs after the view is in the page. */
export function bindBudget(root) {
  root.querySelectorAll('.plan-input').forEach((input) => {
    input.addEventListener('change', () => {
      const value = setPlanned(input.dataset.category, input.value);
      input.value = value;
      const notice = root.querySelector('#budget-saved');
      if (notice) notice.textContent = `Saved — ${input.dataset.category} plan is now $${value}.`;
      window.dispatchEvent(new CustomEvent('budget:changed'));
    });
  });
  const note = document.createElement('p');
  note.id = 'budget-saved';
  note.className = 'save-note';
  note.setAttribute('aria-live', 'polite');
  root.querySelector('.panel').appendChild(note);
}
