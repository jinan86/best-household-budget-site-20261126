// Family Budget Hub — state: the fixed November data from data.js plus the
// family's own edits, kept in localStorage so they survive a reload.
// Nothing here ever touches the network.

import { BILLS, CATEGORIES, GOALS, TRANSACTIONS } from './data.js';

const STORAGE_KEY = 'family-budget-hub-v1';

function blankOverrides() {
  return { planned: {}, addedTransactions: [], deletedTransactionIds: [], billPaid: {}, goalAdded: {} };
}

function loadOverrides() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return blankOverrides();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return blankOverrides();
    return {
      planned: parsed.planned && typeof parsed.planned === 'object' ? parsed.planned : {},
      addedTransactions: Array.isArray(parsed.addedTransactions) ? parsed.addedTransactions : [],
      deletedTransactionIds: Array.isArray(parsed.deletedTransactionIds) ? parsed.deletedTransactionIds : [],
      billPaid: parsed.billPaid && typeof parsed.billPaid === 'object' ? parsed.billPaid : {},
      goalAdded: parsed.goalAdded && typeof parsed.goalAdded === 'object' ? parsed.goalAdded : {},
    };
  } catch {
    return blankOverrides();
  }
}

let overrides = loadOverrides();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
  } catch {
    // Storage full or unavailable: the page still works for this session.
  }
}

export function resetAllEdits() {
  overrides = blankOverrides();
  persist();
}

/** Categories with the family's edited planned amounts applied. */
export function getCategories() {
  return CATEGORIES.map((c) => ({
    ...c,
    planned: Number.isFinite(overrides.planned[c.id]) ? overrides.planned[c.id] : c.planned,
  }));
}

export function setPlanned(categoryId, amount) {
  const value = Math.max(0, Math.round(Number(amount) || 0));
  overrides.planned[categoryId] = value;
  persist();
  return value;
}

export function getPlannedTotal() {
  return getCategories().reduce((sum, c) => sum + c.planned, 0);
}

/** All transactions: the November set, minus deletions, plus the family's own. */
export function getTransactions() {
  const deleted = new Set(overrides.deletedTransactionIds);
  const base = TRANSACTIONS.filter((t) => !deleted.has(t.id));
  return [...base, ...overrides.addedTransactions].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id));
}

export function addTransaction({ merchant, category, amount, date }) {
  const id = Date.now();
  const entry = {
    id,
    date: date || new Date().toISOString().slice(0, 10),
    merchant: String(merchant || 'Untitled').slice(0, 80),
    category,
    amount: Math.round(Number(amount) * 100) / 100,
    note: 'Added by the family',
  };
  overrides.addedTransactions.push(entry);
  persist();
  return entry;
}

export function deleteTransaction(id) {
  const numeric = Number(id);
  overrides.addedTransactions = overrides.addedTransactions.filter((t) => t.id !== numeric);
  if (TRANSACTIONS.some((t) => t.id === numeric)) overrides.deletedTransactionIds.push(numeric);
  persist();
}

/** Actual spend per category, recomputed from the live transaction list. */
export function getActualsByCategory() {
  const totals = {};
  for (const c of CATEGORIES) totals[c.id] = 0;
  for (const t of getTransactions()) {
    if (totals[t.category] !== undefined) totals[t.category] += t.amount;
  }
  return totals;
}

export function getTotalSpent() {
  return getTransactions().reduce((sum, t) => sum + t.amount, 0);
}

/** Bills with the family's paid/unpaid toggles applied. */
export function getBills() {
  return BILLS.map((b) => ({
    ...b,
    paid: overrides.billPaid[b.id] !== undefined ? overrides.billPaid[b.id] : b.paid,
  }));
}

export function setBillPaid(billId, paid) {
  overrides.billPaid[billId] = Boolean(paid);
  persist();
}

/** Savings goals with the family's contributions added on top. */
export function getGoals() {
  return GOALS.map((g) => ({
    ...g,
    saved: g.saved + (Number(overrides.goalAdded[g.id]) || 0),
  }));
}

export function contributeToGoal(goalId, amount) {
  const value = Math.max(0, Math.round(Number(amount) || 0));
  if (value <= 0) return 0;
  overrides.goalAdded[goalId] = (Number(overrides.goalAdded[goalId]) || 0) + value;
  persist();
  return value;
}

/** Days from the as-of date (25 Nov) until a bill's due day this month. */
export function daysUntil(dayOfMonth) {
  return dayOfMonth - 25;
}

export function money(amount) {
  return '$' + Number(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function money0(amount) {
  return '$' + Math.round(Number(amount)).toLocaleString('en-US');
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
