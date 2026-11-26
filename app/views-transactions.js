// Family Budget Hub — Transactions view: every November transaction,
// filterable by category, searchable, with an add form and delete buttons.

import { getCategories } from './store.js';
import { addTransaction, deleteTransaction, escapeHtml, getTransactions, money } from './store.js';

function categoryOptions(selected) {
  return getCategories()
    .map((c) => `<option value="${c.id}" ${c.id === selected ? 'selected' : ''}>${c.label}</option>`)
    .join('');
}

function transactionRow(t) {
  return `<tr>
    <td>${t.date.slice(5)}<br><small>Nov ${Number(t.date.slice(8))}</small></td>
    <td><strong>${escapeHtml(t.merchant)}</strong><br><small>${escapeHtml(t.note || '')}</small></td>
    <td>${t.category}</td>
    <td class="amount">${money(t.amount)}</td>
    <td><button class="btn small danger" data-delete="${t.id}" aria-label="Delete ${escapeHtml(t.merchant)}">Delete</button></td>
  </tr>`;
}

export function renderTransactions() {
  const all = getTransactions();
  const total = all.reduce((sum, t) => sum + t.amount, 0);
  const rows = all.map(transactionRow).join('');
  const filterOptions = ['<option value="all">All categories</option>']
    .concat(getCategories().map((c) => `<option value="${c.id}">${c.label}</option>`))
    .join('');

  return `
  <section class="page-head">
    <div>
      <p class="eyebrow">November 2026 · 1–25 Nov</p>
      <h1>Transactions</h1>
      <p class="lede"><strong>${all.length} transactions · ${money(total)} total.</strong>
      Filter by category or search for a shop — then add your own spending below and it counts
      toward the budget straight away.</p>
    </div>
  </section>

  <section class="panel">
    <div class="filter-bar">
      <label>Category <select id="tx-filter">${filterOptions}</select></label>
      <label>Search <input id="tx-search" type="search" placeholder="e.g. Costco, Shell, pizza…"></label>
      <span id="tx-count" class="count" aria-live="polite">${all.length} shown</span>
    </div>
    <div class="table-wrap">
      <table class="tx-table">
        <thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Amount</th><th></th></tr></thead>
        <tbody id="tx-body">${rows}</tbody>
      </table>
    </div>
    <p id="tx-empty" class="footnote" hidden>No transactions match that filter.</p>
  </section>

  <section class="panel">
    <h2>Add a transaction</h2>
    <form id="tx-form" class="form-grid">
      <label>Date <input name="date" type="date" value="2026-11-25" required></label>
      <label>Merchant <input name="merchant" type="text" placeholder="e.g. Whole Foods Market" maxlength="80" required></label>
      <label>Category <select name="category">${categoryOptions('groceries')}</select></label>
      <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button class="btn primary" type="submit">Add transaction</button>
    </form>
    <p id="tx-added" class="save-note" aria-live="polite"></p>
  </section>`;
}

export function bindTransactions(root, rerender) {
  const body = root.querySelector('#tx-body');
  const filter = root.querySelector('#tx-filter');
  const search = root.querySelector('#tx-search');
  const count = root.querySelector('#tx-count');
  const empty = root.querySelector('#tx-empty');

  function applyFilter() {
    const cat = filter.value;
    const q = search.value.trim().toLowerCase();
    const shown = getTransactions().filter(
      (t) => (cat === 'all' || t.category === cat) && (!q || t.merchant.toLowerCase().includes(q) || (t.note || '').toLowerCase().includes(q)),
    );
    body.innerHTML = shown.map(transactionRow).join('');
    count.textContent = `${shown.length} shown`;
    empty.hidden = shown.length > 0;
  }

  filter.addEventListener('change', applyFilter);
  search.addEventListener('input', applyFilter);

  body.addEventListener('click', (event) => {
    const button = event.target.closest('[data-delete]');
    if (!button) return;
    deleteTransaction(button.dataset.delete);
    rerender();
  });

  root.querySelector('#tx-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.target;
    const entry = addTransaction({
      date: form.date.value,
      merchant: form.merchant.value.trim(),
      category: form.category.value,
      amount: form.amount.value,
    });
    const message = `Added — ${entry.merchant} ${money(entry.amount)} on ${entry.date}.`;
    // Re-rendering rebuilds the page (and the note with it), so write the
    // confirmation into the fresh page once it is in place.
    Promise.resolve(rerender()).then(() => {
      const note = document.querySelector('#tx-added');
      if (note) note.textContent = message;
    });
  });
}
