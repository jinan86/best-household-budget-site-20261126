// Family Budget Hub — Tools view: two calculators the family actually uses.
// The 50/30/20 split and a paycheck planner that divides a paycheque
// across the family's real budget categories.

import { CATEGORIES, MONTHLY_INCOME } from './data.js';
import { money, money0 } from './store.js';

const DEFAULT_INCOME = MONTHLY_INCOME;

function split503020(income) {
  return { needs: income * 0.5, wants: income * 0.3, savings: income * 0.2 };
}

export function renderTools() {
  const split = split503020(DEFAULT_INCOME);
  const plan = CATEGORIES.map((c) => ({ ...c, share: (c.planned / 6350) * 100 }));

  const planRows = plan
    .map((c) => `<tr><td><strong>${c.label}</strong></td><td>${c.share.toFixed(1)}%</td><td class="amount" data-plan="${c.id}">${money(c.planned)}</td></tr>`)
    .join('');

  return `
  <section class="page-head">
    <div>
      <p class="eyebrow">Plan before you spend it</p>
      <h1>Budget tools</h1>
      <p class="lede">Two calculators, both live: check any income against the 50/30/20 rule, and see how a
      paycheque divides across the Rivera family's real categories.</p>
    </div>
  </section>

  <section class="grid-2">
    <article class="panel">
      <h2>50 / 30 / 20 calculator</h2>
      <p>Spend 50% on needs, 30% on wants, 20% on savings and debt payoff.</p>
      <form id="rule-form" class="form-grid">
        <label>Monthly income ($) <input id="rule-income" name="income" type="number" min="0" step="10" value="${DEFAULT_INCOME}" required></label>
        <button class="btn primary" type="submit">Calculate</button>
      </form>
      <dl class="split">
        <div><dt>Needs · 50%</dt><dd id="rule-needs">${money(split.needs)}</dd></div>
        <div><dt>Wants · 30%</dt><dd id="rule-wants">${money(split.wants)}</dd></div>
        <div><dt>Savings · 20%</dt><dd id="rule-savings">${money(split.savings)}</dd></div>
      </dl>
      <p class="footnote" id="rule-note">On the Rivera income of ${money0(DEFAULT_INCOME)}, the rule allows
      ${money0(split.needs)} of needs. The family's real plan spends ${money0(4370)} on needs, ${money0(780)} on
      wants and ${money0(1200)} on savings — heavier on needs than the rule, because rent alone is $1,850.</p>
    </article>

    <article class="panel">
      <h2>Paycheck planner</h2>
      <p>Type a paycheque and it is divided across the family's categories, in the same proportions as their plan.</p>
      <form id="pay-form" class="form-grid">
        <label>Paycheque amount ($) <input id="pay-amount" name="amount" type="number" min="0" step="10" value="3425" required></label>
        <button class="btn primary" type="submit">Plan this paycheque</button>
      </form>
      <table class="plan-table">
        <thead><tr><th>Category</th><th>Share</th><th>Amount</th></tr></thead>
        <tbody id="pay-body">${planRows}</tbody>
        <tfoot><tr><td><strong>Total</strong></td><td><strong>100%</strong></td><td class="amount"><strong id="pay-total">${money(3425)}</strong></td></tr></tfoot>
      </table>
      <p class="footnote">Half a month's income ($3,425) covers rent and the savings transfer with room to spare —
      the planner keeps the same shares whatever amount you type.</p>
    </article>
  </section>`;
}

export function bindTools(root) {
  const ruleForm = root.querySelector('#rule-form');
  ruleForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const income = Math.max(0, Number(root.querySelector('#rule-income').value) || 0);
    const split = split503020(income);
    root.querySelector('#rule-needs').textContent = money(split.needs);
    root.querySelector('#rule-wants').textContent = money(split.wants);
    root.querySelector('#rule-savings').textContent = money(split.savings);
    root.querySelector('#rule-note').textContent =
      `On ${money0(income)} a month, the rule allows ${money0(split.needs)} for needs, ${money0(split.wants)} for wants and ${money0(split.savings)} for savings.`;
  });

  const payForm = root.querySelector('#pay-form');
  payForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const amount = Math.max(0, Number(root.querySelector('#pay-amount').value) || 0);
    let assigned = 0;
    CATEGORIES.forEach((c, i) => {
      const cell = root.querySelector(`[data-plan="${c.id}"]`);
      if (!cell) return;
      const value = i === CATEGORIES.length - 1 ? amount - assigned : Math.round((c.planned / 6350) * amount * 100) / 100;
      assigned += value;
      cell.textContent = money(value);
    });
    root.querySelector('#pay-total').textContent = money(amount);
  });
}
