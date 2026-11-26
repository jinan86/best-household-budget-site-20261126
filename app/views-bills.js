// Family Budget Hub — Bills & Subscriptions view: the recurring money,
// with paid toggles and a countdown to each due day (as of 25 November).

import { daysUntil, escapeHtml, getBills, money, setBillPaid } from './store.js';

export function renderBills() {
  const bills = getBills();
  const unpaid = bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((sum, b) => sum + b.amount, 0);
  const paidTotal = bills.filter((b) => b.paid).reduce((sum, b) => sum + b.amount, 0);

  const rows = [...bills]
    .sort((a, b) => a.day - b.day)
    .map((b) => {
      const left = daysUntil(b.day);
      const when = b.paid ? 'Paid' : left > 0 ? `Due in ${left} day${left === 1 ? '' : 's'}` : left === 0 ? 'Due today' : `Due ${-left} days ago`;
      return `<tr class="${b.paid ? 'paid-row' : ''}">
        <td><strong>${escapeHtml(b.label)}</strong><br><small>${b.kind}</small></td>
        <td>${money(b.amount)}</td>
        <td>${b.day} Nov</td>
        <td><span class="due ${b.paid ? 'done' : left <= 5 ? 'soon' : ''}">${when}</span></td>
        <td><button class="btn small ${b.paid ? '' : 'primary'}" data-bill="${b.id}" aria-pressed="${b.paid}">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button></td>
      </tr>`;
    })
    .join('');

  return `
  <section class="page-head">
    <div>
      <p class="eyebrow">November 2026 · as of 25 November</p>
      <h1>Bills &amp; subscriptions</h1>
      <p class="lede"><strong>${money(unpaidTotal)} still to pay</strong> this month ·
      ${money(paidTotal)} already paid. Only one bill is left: home &amp; auto insurance, $212, due 20 November —
      it is 5 days overdue, pay it first.</p>
    </div>
  </section>

  <section class="panel">
    <table class="bills-table">
      <thead><tr><th>Bill</th><th>Amount</th><th>Due</th><th>Status</th><th></th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td><strong>Monthly total</strong></td><td><strong>${money(2745.48)}</strong></td><td colspan="3"><strong>${bills.length} recurring payments</strong> — rent, loan, utilities, insurance and three subscriptions.</td></tr></tfoot>
    </table>
    <p class="footnote">Tap “Mark paid” when a bill clears — the toggle saves on this device and the
    dashboard's upcoming list updates. Rent ($1,850) is the biggest single payment and always lands on the 1st,
    the day after payday.</p>
  </section>

  <section class="panel">
    <h2>How the bills fit the month</h2>
    <p>Fixed bills (rent, car loan, insurance, utilities) come to <strong>$2,683</strong>. Add the three
    subscriptions ($62.48) and the recurring total is <strong>$2,745.48</strong> — about 40% of the family's
    $6,850 income — before groceries, transport and everything else. Payday is the 1st, so rent and the car
    loan clear while the money is fresh; the insurance on the 20th is the one to watch.</p>
  </section>`;
}

export function bindBills(root, rerender) {
  root.querySelectorAll('[data-bill]').forEach((button) => {
    button.addEventListener('click', () => {
      const currentlyPaid = button.getAttribute('aria-pressed') === 'true';
      setBillPaid(button.dataset.bill, !currentlyPaid);
      rerender();
    });
  });
}
