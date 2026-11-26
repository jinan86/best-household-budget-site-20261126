// Family Budget Hub — router and boot.
// The first load is small on purpose: only this file, data.js and store.js.
// Each page's view module is fetched by import() when its route opens.

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.nav a')];

const ROUTES = {
  '/dashboard': { title: 'Dashboard', load: () => import('./views-dashboard.js'), render: (m) => m.renderDashboard() },
  '/budget': { title: 'Budget', load: () => import('./views-budget.js'), render: (m) => m.renderBudget(), bind: (m, root, again) => m.bindBudget(root, again) },
  '/transactions': { title: 'Transactions', load: () => import('./views-transactions.js'), render: (m) => m.renderTransactions(), bind: (m, root, again) => m.bindTransactions(root, again) },
  '/bills': { title: 'Bills & Subscriptions', load: () => import('./views-bills.js'), render: (m) => m.renderBills(), bind: (m, root, again) => m.bindBills(root, again) },
  '/goals': { title: 'Savings Goals', load: () => import('./views-goals.js'), render: (m) => m.renderGoals(), bind: (m, root, again) => m.bindGoals(root, again) },
  '/reports': { title: 'Reports', load: () => import('./views-reports.js'), render: (m) => m.renderReports(), bind: (m, root, again) => m.bindReports(root, again) },
  '/tools': { title: 'Budget Tools', load: () => import('./views-tools.js'), render: (m) => m.renderTools(), bind: (m, root, again) => m.bindTools(root, again) },
};

const cache = new Map();

async function showRoute() {
  const path = (location.hash.replace(/^#/, '') || '/dashboard').split('?')[0];
  const route = ROUTES[path] || ROUTES['/dashboard'];
  const key = ROUTES[path] ? path : '/dashboard';
  document.title = `${route.title} · Family Budget Hub`;
  navLinks.forEach((a) => {
    const active = a.getAttribute('href') === `#${key}`;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  app.innerHTML = '<p class="loading">Loading…</p>';
  let module = cache.get(key);
  if (!module) {
    module = await route.load();
    cache.set(key, module);
  }
  const renderAgain = () => showRoute();
  app.innerHTML = route.render(module);
  if (route.bind) route.bind(module, app, renderAgain);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', showRoute);
window.addEventListener('budget:changed', () => {
  // Planned amounts changed on the Budget page; other pages re-read the
  // store when they open, so nothing to do here.
});
showRoute();
