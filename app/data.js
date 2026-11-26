// Family Budget Hub — the Rivera family's November 2026 budget data.
// Every figure is fixed here and shared by every view, so the dashboard,
// budget table, transactions, bills, goals and reports always agree.

export const FAMILY = {
  name: 'The Rivera Family',
  members: 'Maya & Jordan Rivera, with Sofia (9) and Leo (6)',
  month: 'November 2026',
  asOf: '25 November 2026',
  currency: 'USD',
};

export const INCOME_SOURCES = [
  { label: "Maya's salary", detail: 'Product designer, Northwind Studio', amount: 4200 },
  { label: "Jordan's salary", detail: 'High-school teacher, Lincoln High', amount: 2150 },
  { label: 'Side income', detail: 'Weekend photography sessions', amount: 500 },
];

export const MONTHLY_INCOME = 6850;

// Planned budget per category, November 2026. Planned total: $6,350.
// The remaining $500 of income stays unallocated as a buffer.
export const CATEGORIES = [
  { id: 'housing', label: 'Housing', planned: 1850, actual: 1850, icon: '⌂', note: 'Rent + renter insurance' },
  { id: 'groceries', label: 'Groceries', planned: 720, actual: 694, icon: '🛒', note: 'Weekly shops + bulk buy' },
  { id: 'transport', label: 'Transport', planned: 480, actual: 512, icon: '🚗', note: 'Fuel, transit passes, parking' },
  { id: 'utilities', label: 'Utilities', planned: 310, actual: 298, icon: '💡', note: 'Electric, internet, water, mobile' },
  { id: 'dining', label: 'Dining Out', planned: 260, actual: 287, icon: '🍽', note: 'Restaurants + takeaway' },
  { id: 'entertainment', label: 'Entertainment', planned: 180, actual: 165, icon: '🎬', note: 'Streaming, movies, games' },
  { id: 'health', label: 'Health', planned: 240, actual: 240, icon: '✚', note: 'Pharmacy, dentist, gym' },
  { id: 'kids', label: 'Kids & School', planned: 420, actual: 455, icon: '🎒', note: 'Tutoring, soccer, supplies' },
  { id: 'clothing', label: 'Clothing', planned: 150, actual: 132, icon: '👕', note: 'Seasonal clothes for the kids' },
  { id: 'savings', label: 'Savings', planned: 1200, actual: 1200, icon: '🐷', note: 'Auto-transfer on payday' },
  { id: 'debt', label: 'Debt', planned: 350, actual: 350, icon: '💳', note: 'Car loan payment' },
  { id: 'misc', label: 'Miscellaneous', planned: 190, actual: 203, icon: '⋯', note: 'Gifts, household bits' },
];

export const PLANNED_TOTAL = 6350;
export const ACTUAL_TOTAL = 6386; // sum of the category actuals above
export const SAVED_TOTAL = 1200;
export const REMAINING_TOTAL = MONTHLY_INCOME - ACTUAL_TOTAL; // 464

// Every transaction of November 2026, newest last. Category sums match the
// actuals in CATEGORIES exactly, so the budget page and this list agree.
export const TRANSACTIONS = [
  { id: 1, date: '2026-11-01', merchant: 'Maple Court Apartments', category: 'housing', amount: 1850.0, note: 'November rent' },
  { id: 2, date: '2026-11-02', merchant: 'Metro Transit', category: 'transport', amount: 120.0, note: 'Monthly transit passes x2' },
  { id: 3, date: '2026-11-02', merchant: 'Rivera Savings Account', category: 'savings', amount: 1200.0, note: 'Auto-transfer on payday' },
  { id: 4, date: '2026-11-03', merchant: 'Whole Foods Market', category: 'groceries', amount: 86.4, note: 'Weekly shop' },
  { id: 5, date: '2026-11-04', merchant: 'Pharmacy Plus', category: 'health', amount: 48.6, note: 'Prescriptions + vitamins' },
  { id: 6, date: '2026-11-05', merchant: 'Shell', category: 'transport', amount: 142.1, note: 'Fuel, both cars' },
  { id: 7, date: '2026-11-06', merchant: 'Olive Garden', category: 'dining', amount: 128.4, note: 'Family dinner out' },
  { id: 8, date: '2026-11-07', merchant: 'Costco', category: 'groceries', amount: 148.9, note: 'Bulk pantry + paper goods' },
  { id: 9, date: '2026-11-08', merchant: 'Netflix', category: 'entertainment', amount: 15.49, note: 'Monthly subscription' },
  { id: 10, date: '2026-11-09', merchant: 'Bright Smiles Dentist', category: 'health', amount: 191.4, note: 'Leo check-up + cleaning' },
  { id: 11, date: '2026-11-10', merchant: 'City Auto Finance', category: 'debt', amount: 350.0, note: 'Car loan, November' },
  { id: 12, date: '2026-11-10', merchant: 'Spotify', category: 'entertainment', amount: 11.99, note: 'Family plan' },
  { id: 13, date: '2026-11-11', merchant: 'Math Tutoring — Ms. Chen', category: 'kids', amount: 120.0, note: 'Sofia, 4 sessions' },
  { id: 14, date: '2026-11-12', merchant: 'City Power & Light', category: 'utilities', amount: 128.0, note: 'Electricity, October usage' },
  { id: 15, date: '2026-11-13', merchant: 'Costco', category: 'groceries', amount: 214.35, note: 'Bulk buy + Thanksgiving prep' },
  { id: 16, date: '2026-11-14', merchant: 'Chevron', category: 'transport', amount: 168.75, note: 'Fuel + road trip top-up' },
  { id: 17, date: '2026-11-15', merchant: 'Chipotle', category: 'dining', amount: 86.25, note: 'Lunch after soccer practice' },
  { id: 18, date: '2026-11-15', merchant: 'Northlink Internet', category: 'utilities', amount: 79.0, note: 'Broadband, monthly' },
  { id: 19, date: '2026-11-16', merchant: 'Amazon', category: 'misc', amount: 118.65, note: 'Household bits + birthday gift' },
  { id: 20, date: '2026-11-17', merchant: 'Youth Soccer League', category: 'kids', amount: 185.0, note: 'Winter season fees, both kids' },
  { id: 21, date: '2026-11-18', merchant: 'City Water Works', category: 'utilities', amount: 64.0, note: 'Water + sewer' },
  { id: 22, date: '2026-11-19', merchant: 'AMC Theatres', category: 'entertainment', amount: 137.52, note: 'Family movie night + snacks' },
  { id: 23, date: '2026-11-20', merchant: 'Costco', category: 'groceries', amount: 244.35, note: 'Thanksgiving week shop' },
  { id: 24, date: '2026-11-21', merchant: 'School Supply Co.', category: 'kids', amount: 150.0, note: 'Books + art supplies' },
  { id: 25, date: '2026-11-22', merchant: "Domino's Pizza", category: 'dining', amount: 72.35, note: 'Friday pizza night' },
  { id: 26, date: '2026-11-23', merchant: 'Old Navy', category: 'clothing', amount: 132.0, note: 'Winter jackets for the kids' },
  { id: 27, date: '2026-11-24', merchant: 'Target', category: 'misc', amount: 84.35, note: 'Home goods + batteries' },
  { id: 28, date: '2026-11-25', merchant: 'Uber', category: 'transport', amount: 81.15, note: 'Airport ride + two trips' },
  { id: 29, date: '2026-11-25', merchant: 'Sky Mobile', category: 'utilities', amount: 27.0, note: 'Family mobile plan top-up' },
];

// Recurring bills and subscriptions. `day` is the day of the month it is due.
export const BILLS = [
  { id: 'rent', label: 'Rent — Maple Court Apartments', amount: 1850, day: 1, kind: 'Bill', paid: true },
  { id: 'car', label: 'Car loan — City Auto Finance', amount: 350, day: 10, kind: 'Bill', paid: true },
  { id: 'electric', label: 'Electricity — City Power & Light', amount: 128, day: 12, kind: 'Bill', paid: true },
  { id: 'internet', label: 'Internet — Northlink', amount: 79, day: 15, kind: 'Bill', paid: true },
  { id: 'water', label: 'Water — City Water Works', amount: 64, day: 18, kind: 'Bill', paid: true },
  { id: 'insurance', label: 'Home & auto insurance', amount: 212, day: 20, kind: 'Bill', paid: false },
  { id: 'netflix', label: 'Netflix', amount: 15.49, day: 8, kind: 'Subscription', paid: true },
  { id: 'spotify', label: 'Spotify Family', amount: 11.99, day: 10, kind: 'Subscription', paid: true },
  { id: 'gym', label: 'FitLife Gym', amount: 35, day: 5, kind: 'Subscription', paid: true },
];

export const GOALS = [
  { id: 'emergency', label: 'Emergency Fund', target: 12000, saved: 8160, note: '6 months of essentials — the safety net first.' },
  { id: 'vacation', label: 'Family Vacation', target: 2400, saved: 1080, note: 'Beach trip in July — flights + a week by the sea.' },
  { id: 'car', label: 'New Car', target: 8000, saved: 1760, note: 'Replace the 2012 sedan before next winter.' },
  { id: 'education', label: 'Kids Education', target: 5000, saved: 1550, note: 'College fund starter for Sofia and Leo.' },
];

// Income vs spending, June–November 2026, for the Reports bar chart.
export const MONTHLY_HISTORY = [
  { month: 'Jun', income: 6850, spending: 6102 },
  { month: 'Jul', income: 6850, spending: 6248 },
  { month: 'Aug', income: 6850, spending: 5987 },
  { month: 'Sep', income: 6850, spending: 6310 },
  { month: 'Oct', income: 6850, spending: 6195 },
  { month: 'Nov', income: 6850, spending: 6386 },
];

export const INSIGHTS = [
  { title: 'Transport is 6.7% over budget', body: 'Three fuel stops and the airport Uber pushed Transport to $512 against a $480 plan. Filling up on weekdays and sharing one car on school runs should pull December back under.' },
  { title: 'Dining Out is $27 over', body: 'Two family dinners out this month. One home-cooked “restaurant night” a week would cover the gap and still feel like a treat.' },
  { title: 'Kids & School ran $35 over', body: 'Winter soccer fees ($185) landed in one month. Spreading activity fees across two months in the plan would smooth this out.' },
  { title: 'Groceries came in $26 under', body: 'The two Costco bulk buys replaced four smaller shops. Groceries are the best-controlled category this month.' },
  { title: 'Savings rate is 17.5%', body: '$1,200 of $6,850 income went straight to savings on payday. Keeping that auto-transfer is the single best habit in this budget.' },
  { title: 'Miscellaneous crept $13 over', body: 'Small household buys add up — $203 against $190. A $10-a-week “household bits” envelope would cap it.' },
];
