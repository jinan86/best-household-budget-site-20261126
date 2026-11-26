// Family Budget Hub — Dashboard view: the month at a glance.
// Cards, budget health, top categories, upcoming bills, latest spending,
// and a snapshot of the savings goals.

import { ACTUAL_TOTAL, FAMILY, MONTHLY_INCOME, PLANNED_TOTAL, REMAINING_TOTAL, SAVED_TOTAL } from './data.js';
import { escapeHtml, getBills, getCategories, getGoals, getTransactions, money, money0, pct } from './store.js';

export function renderDashboard() {
  const categories = getCategories();
  const top = [...categories].sort((a, b) => b.actual - a.actual).slice(0, 5);
  const bills = getBills().filter((b) => !b.paid).sort((a, b) => a.day - b.day);
  const recent = getTransactions().slice(0, 6);
  const goals = getGoals();
  const healthPct = Math.round((ACTUAL_TOTAL / PLANNED_TOTAL) * 100);
  const savingsRate = ((SAVED_TOTAL / MONTHLY_INCOME) * 100).toFixed(1);

  const topRows = top
    .map((c) => {
      const used = pct(c.actual, c.planned);
      const over = c.actual > c.planned;
      return `<li class="cat-row">
        <span class="cat-icon">${c.icon}</span>
        <span class="cat-name">${c.label}<small>${money0(c.actual)} of ${money0(c.planned)}</small></span>
        <span class="bar"><span style="width:${Math.min(100, used)}%" class="${over ? 'over' : ''}"></span></span>
        <span class="cat-pct ${over ? 'over-text' : ''}">${used}%${over ? ' · over' : ''}</span>
      </li>`;
    })
    .join('');

  const billRows = bills.length
    ? bills
        .map((b) => {
          const left = b.day - 25;
          const when = left > 0 ? `due ${b.day} Nov · in ${left} day${left === 1 ? '' : 's'}` : left === 0 ? `due ${b.day} Nov · today` : `due ${b.day} Nov · ${-left} days overdue`;
          return `<li><span>${escapeHtml(b.label)}</span><span><strong>${money(b.amount)}</strong> <small>${when}</small></span></li>`;
        })
        .join('')
    : '<li><span>Everything is paid for November.</span><span><strong>Well done 🎉</strong></span></li>';

  const recentRows = recent
    .map(
      (t) =>
        `<li><span>${escapeHtml(t.merchant)}<small>${t.date.slice(5)} · ${t.category}</small></span><strong>${money(t.amount)}</strong></li>`,
    )
    .join('');

  const goalRows = goals
    .map(
      (g) =>
        `<li class="goal-mini"><span>${g.label}<small>${money0(g.saved)} of ${money0(g.target)}</small></span><span class="bar"><span style="width:${pct(g.saved, g.target)}%"></span></span><strong>${pct(g.saved, g.target)}%</strong></li>`,
    )
    .join('');

  return `
  <section class="hero">
    <div>
      <p class="eyebrow">November 2026 · as of 25 November</p>
      <h1>Good evening, Rivera family.</h1>
      <p class="lede">Your budget is holding up: <strong>$464 left</strong> with 5 days to go, and the
      emergency fund is already two-thirds full. Four categories ran over — transport, dining out,
      kids &amp; school and miscellaneous — but groceries came in under plan.</p>
    </div>
    <div class="hero-card">
      <p class="hero-label">Budget health</p>
      <p class="hero-big">${healthPct}% <small>of plan used</small></p>
      <div class="bar big"><span style="width:${Math.min(100, healthPct)}%"></span></div>
      <p class="hero-note">Savings rate <strong>${savingsRate}%</strong> · $500 unallocated buffer untouched</p>
    </div>
  </section>

  <section class="cards">
    <article class="card"><p>Income</p><h2>${money0(MONTHLY_INCOME)}</h2><span>Maya $4,200 · Jordan $2,150 · side $500</span></article>
    <article class="card"><p>Spent so far</p><h2>${money0(ACTUAL_TOTAL)}</h2><span>Planned ${money0(PLANNED_TOTAL)} · $36 over plan</span></article>
    <article class="card"><p>Saved</p><h2>${money0(SAVED_TOTAL)}</h2><span>Auto-transfer on 2 Nov · ${savingsRate}% of income</span></article>
    <article class="card highlight"><p>Remaining</p><h2>${money0(REMAINING_TOTAL)}</h2><span>For 26–30 Nov · about $93 a day</span></article>
  </section>

  <section class="grid-2">
    <article class="panel">
      <h2>Where the money went <a class="more" href="#/budget">Full budget →</a></h2>
      <ul class="cat-list">${topRows}</ul>
    </article>
    <article class="panel">
      <h2>Coming up <a class="more" href="#/bills">All bills →</a></h2>
      <ul class="plain-list">${billRows}</ul>
      <h2 class="sub">Latest spending <a class="more" href="#/transactions">All transactions →</a></h2>
      <ul class="plain-list">${recentRows}</ul>
    </article>
  </section>

  <section class="panel">
    <h2>Savings goals <a class="more" href="#/goals">Manage goals →</a></h2>
    <ul class="goal-minis">${goalRows}</ul>
    <p class="footnote">${FAMILY.name} — ${FAMILY.members}. Figures are the family's real November numbers, updated 25 November 2026.</p>
  </section>`;
}
