// Family Budget Hub — charts: plain inline SVG, drawn from the data.
// No library, no canvas, no network. Both functions return SVG strings.

const BAR_COLORS = { income: '#2e7d5b', spending: '#c96a3b' };
const DONUT_COLORS = [
  '#2e7d5b', '#3f8f6b', '#c96a3b', '#d9a441', '#5b7fa6',
  '#8a6fb8', '#b8577a', '#4a9e9e', '#7a9e4a', '#a67c52',
  '#6b7c93', '#c98a8a',
];

/** Grouped bar chart: income vs spending for each month. */
export function incomeSpendingChart(months) {
  const width = 640;
  const height = 300;
  const padLeft = 52;
  const padBottom = 30;
  const padTop = 14;
  const chartW = width - padLeft - 16;
  const chartH = height - padTop - padBottom;
  const max = Math.max(...months.flatMap((m) => [m.income, m.spending])) * 1.1;
  const groupW = chartW / months.length;
  const barW = Math.min(34, (groupW - 18) / 2);
  let bars = '';
  let labels = '';
  months.forEach((m, i) => {
    const x0 = padLeft + i * groupW + (groupW - barW * 2 - 8) / 2;
    const incomeH = (m.income / max) * chartH;
    const spendH = (m.spending / max) * chartH;
    const yBase = padTop + chartH;
    bars += `<rect x="${x0.toFixed(1)}" y="${(yBase - incomeH).toFixed(1)}" width="${barW}" height="${incomeH.toFixed(1)}" rx="3" fill="${BAR_COLORS.income}"><title>${m.month} income $${m.income.toLocaleString()}</title></rect>`;
    bars += `<rect x="${(x0 + barW + 8).toFixed(1)}" y="${(yBase - spendH).toFixed(1)}" width="${barW}" height="${spendH.toFixed(1)}" rx="3" fill="${BAR_COLORS.spending}"><title>${m.month} spending $${m.spending.toLocaleString()}</title></rect>`;
    labels += `<text x="${(padLeft + i * groupW + groupW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="13" fill="#5c5648">${m.month}</text>`;
  });
  const grid = [0.25, 0.5, 0.75, 1]
    .map((f) => {
      const y = padTop + chartH * (1 - f);
      return `<line x1="${padLeft}" y1="${y.toFixed(1)}" x2="${width - 16}" y2="${y.toFixed(1)}" stroke="#e5e0d3" stroke-width="1"/><text x="${padLeft - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#8a8272">$${Math.round((max * f) / 1000)}k</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart of monthly income versus spending, June to November 2026" style="width:100%;height:auto;display:block">${grid}${bars}<line x1="${padLeft}" y1="${padTop + chartH}" x2="${width - 16}" y2="${padTop + chartH}" stroke="#c9c2b0" stroke-width="1"/>${labels}</svg>`;
}

/** Donut chart of actual spend by category, with a legend-safe label list. */
export function spendingDonut(categories) {
  const size = 260;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 96;
  const thickness = 34;
  const total = categories.reduce((sum, c) => sum + c.actual, 0);
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  let segments = '';
  categories.forEach((c, i) => {
    const frac = c.actual / total;
    const dash = frac * circumference;
    const gap = Math.max(0, dash - 2);
    segments += `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="${DONUT_COLORS[i % DONUT_COLORS.length]}" stroke-width="${thickness}" stroke-dasharray="${gap.toFixed(2)} ${(circumference - gap).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"><title>${c.label}: $${c.actual.toLocaleString()} (${Math.round(frac * 100)}%)</title></circle>`;
    offset += dash;
  });
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart of November spending by category" style="width:100%;max-width:280px;height:auto;display:block;margin:0 auto"><circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="#f0ece1" stroke-width="${thickness}"/>${segments}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="#2e3d33">$${total.toLocaleString()}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#8a8272">spent in November</text></svg>`;
}

export function donutLegend(categories) {
  return categories
    .map(
      (c, i) =>
        `<li><span class="dot" style="background:${DONUT_COLORS[i % DONUT_COLORS.length]}"></span>${c.label}<strong>$${c.actual.toLocaleString()}</strong></li>`,
    )
    .join('');
}
