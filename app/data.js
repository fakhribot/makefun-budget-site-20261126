// Demo figures for the Rahma household, November 2026. Every number here is
// the seed the site loads on first visit; the household edits it from the site
// itself afterwards. Amounts are US dollars.

export const MONTH_LABEL = 'November 2026';
export const MONTH_DAYS = 30;
export const DAY_IN_MONTH = 28; // "today" inside the demo month

export const CATEGORIES = [
  'Groceries',
  'Transport',
  'Utilities',
  'School & Kids',
  'Health',
  'Fun & Eating Out',
  'Home',
];

export const BUDGETS_SEED = [
  { category: 'Groceries', limit: 650 },
  { category: 'Transport', limit: 320 },
  { category: 'Utilities', limit: 280 },
  { category: 'School & Kids', limit: 420 },
  { category: 'Health', limit: 180 },
  { category: 'Fun & Eating Out', limit: 260 },
  { category: 'Home', limit: 240 },
];

export const GOALS_SEED = [
  { id: 'emergency', name: 'Emergency fund', target: 5000, saved: 3150, note: 'Six months of essentials, for peace of mind.' },
  { id: 'holiday', name: 'Family holiday', target: 1800, saved: 720, note: 'A week by the sea next summer.' },
  { id: 'laptop', name: 'New laptop', target: 1200, saved: 480, note: 'Replacing the one that overheats every afternoon.' },
];

// Six months of income and spending, for the trend chart.
export const HISTORY_SEED = [
  { month: 'Jun', income: 3400, spent: 2180 },
  { month: 'Jul', income: 3400, spent: 2340 },
  { month: 'Aug', income: 3550, spent: 2410 },
  { month: 'Sep', income: 3400, spent: 2265 },
  { month: 'Oct', income: 3400, spent: 2120 },
  { month: 'Nov', income: 3400, spent: 1924.8 },
];

// id, date (2026-11-*), kind, category, note, amount. Expenses are positive
// amounts; income rows carry kind 'income' and no budget category.
export const TRANSACTIONS_SEED = [
  { id: 't01', date: '2026-11-01', kind: 'income', category: '', note: 'Monthly salary', amount: 2850 },
  { id: 't02', date: '2026-11-02', kind: 'expense', category: 'Groceries', note: 'Weekly market', amount: 86.2 },
  { id: 't03', date: '2026-11-03', kind: 'expense', category: 'Transport', note: 'Fuel', amount: 45 },
  { id: 't04', date: '2026-11-04', kind: 'expense', category: 'School & Kids', note: 'School fees, installment', amount: 220 },
  { id: 't05', date: '2026-11-05', kind: 'expense', category: 'Utilities', note: 'Electricity bill', amount: 98.4 },
  { id: 't06', date: '2026-11-06', kind: 'expense', category: 'Groceries', note: 'Supermarket', amount: 74.5 },
  { id: 't07', date: '2026-11-06', kind: 'expense', category: 'Home', note: 'Cleaning supplies', amount: 27.45 },
  { id: 't08', date: '2026-11-07', kind: 'expense', category: 'Transport', note: 'Bus and train passes', amount: 32.5 },
  { id: 't09', date: '2026-11-07', kind: 'expense', category: 'Health', note: 'Pharmacy', amount: 34.75 },
  { id: 't10', date: '2026-11-08', kind: 'expense', category: 'Utilities', note: 'Internet', amount: 45 },
  { id: 't11', date: '2026-11-08', kind: 'expense', category: 'Fun & Eating Out', note: 'Family dinner out', amount: 58.4 },
  { id: 't12', date: '2026-11-09', kind: 'expense', category: 'Groceries', note: 'Bakery and fruit', amount: 38.4 },
  { id: 't13', date: '2026-11-10', kind: 'expense', category: 'School & Kids', note: "Kids' books", amount: 64.5 },
  { id: 't14', date: '2026-11-11', kind: 'expense', category: 'Transport', note: 'Fuel', amount: 48.25 },
  { id: 't15', date: '2026-11-12', kind: 'expense', category: 'Utilities', note: 'Water bill', amount: 28.7 },
  { id: 't16', date: '2026-11-13', kind: 'expense', category: 'Groceries', note: 'Weekly market', amount: 92.75 },
  { id: 't17', date: '2026-11-13', kind: 'expense', category: 'Home', note: 'Light bulbs and tools', amount: 48.9 },
  { id: 't18', date: '2026-11-14', kind: 'income', category: '', note: 'Side project payout', amount: 350 },
  { id: 't19', date: '2026-11-14', kind: 'expense', category: 'Fun & Eating Out', note: 'Movie night', amount: 32 },
  { id: 't20', date: '2026-11-15', kind: 'expense', category: 'Health', note: 'Dental checkup', amount: 61.75 },
  { id: 't21', date: '2026-11-16', kind: 'expense', category: 'Groceries', note: 'Supermarket', amount: 68.9 },
  { id: 't22', date: '2026-11-17', kind: 'expense', category: 'School & Kids', note: 'Art class', amount: 58 },
  { id: 't23', date: '2026-11-18', kind: 'expense', category: 'Transport', note: 'Ride-hailing', amount: 28 },
  { id: 't24', date: '2026-11-18', kind: 'expense', category: 'Home', note: 'Curtain repair', amount: 62 },
  { id: 't25', date: '2026-11-19', kind: 'expense', category: 'Utilities', note: 'Mobile plans', amount: 71 },
  { id: 't26', date: '2026-11-20', kind: 'income', category: '', note: 'Cashback and refunds', amount: 200 },
  { id: 't27', date: '2026-11-20', kind: 'expense', category: 'Groceries', note: 'Bulk rice and pantry', amount: 81.3 },
  { id: 't28', date: '2026-11-21', kind: 'expense', category: 'Transport', note: 'Fuel', amount: 52 },
  { id: 't29', date: '2026-11-21', kind: 'expense', category: 'Fun & Eating Out', note: 'Cafe with friends', amount: 24.6 },
  { id: 't30', date: '2026-11-22', kind: 'expense', category: 'Fun & Eating Out', note: 'Pizza night', amount: 41.8 },
  { id: 't31', date: '2026-11-23', kind: 'expense', category: 'Groceries', note: 'Weekly market', amount: 70.35 },
  { id: 't32', date: '2026-11-24', kind: 'expense', category: 'School & Kids', note: 'School lunch top-up', amount: 42.5 },
  { id: 't33', date: '2026-11-25', kind: 'expense', category: 'Transport', note: 'Parking and tolls', amount: 33 },
  { id: 't34', date: '2026-11-25', kind: 'expense', category: 'Home', note: 'Plant and pots', amount: 48.9 },
  { id: 't35', date: '2026-11-26', kind: 'expense', category: 'Fun & Eating Out', note: 'Ice cream and snacks', amount: 18.5 },
  { id: 't36', date: '2026-11-27', kind: 'expense', category: 'Transport', note: 'Ride-hailing', amount: 30 },
  { id: 't37', date: '2026-11-28', kind: 'expense', category: 'Fun & Eating Out', note: 'Weekend brunch', amount: 56.5 },
];
