// Family Budget Hub — Reports view: six months of income vs spending,
// where November's money went, and plain-language insights.

import { INSIGHTS, MONTHLY_HISTORY } from './data.js';
import { donutLegend, incomeSpendingChart, spendingDonut } from './charts.js';
import { getCategories } from './store.js';

export function renderReports() {
  const categories = getCategories();
  const history = MONTHLY_HISTORY;
  const avgSpending = Math.round(history.reduce((sum, m) => sum + m.spending, 0) / history.length);
  const bestMonth = [...history].sort((a, b) => a.spending - b.spending)[0];
  const insights = INSIGHTS.map((i) => `<li><strong>${i.title}.</strong> ${i.body}</li>`).join('');

  return `
  <section class="page-head">
    <div>
      <p class="eyebrow">June – November 2026</p>
      <h1>Reports</h1>
      <p class="lede">Six months at a glance: average spending <strong>$${avgSpending.toLocaleString()}</strong>
      a month against steady $6,850 income. The cheapest month was <strong>${bestMonth.month}</strong>
      ($${bestMonth.spending.toLocaleString()}); November is the priciest, driven by Thanksgiving and winter fees.</p>
    </div>
  </section>

  <section class="panel">
    <h2>Income vs spending <span class="legend"><i class="swatch income"></i>Income <i class="swatch spending"></i>Spending</span></h2>
    ${incomeSpendingChart(history)}
  </section>

  <section class="grid-2">
    <article class="panel">
      <h2>Where November went</h2>
      ${spendingDonut(categories)}
      <ul class="donut-legend">${donutLegend(categories)}</ul>
    </article>
    <article class="panel">
      <h2>What the numbers say</h2>
      <ul class="insights">${insights}</ul>
    </article>
  </section>`;
}

export function bindReports() {
  // Reports are read-only charts and text; nothing to wire up.
}
