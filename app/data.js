// Hearth Ledger — the Marlowe household's November 2026 figures.
// Every number on the site comes from this file; nothing is invented
// in the views. Amounts are US dollars.

export const HOUSEHOLD = {
  name: 'The Marlowe household',
  members: 'Maya & Tom Marlowe, with Lily (9) and Noah (6)',
  month: 'November 2026',
  currency: 'USD',
};

export const INCOME = [
  { id: 'inc-1', source: 'Maya — teaching salary', amount: 3400, date: '2026-11-01' },
  { id: 'inc-2', source: 'Tom — workshop salary', amount: 2450, date: '2026-11-01' },
];

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', budget: 1850, note: 'Rent, paid on the 1st' },
  { id: 'groceries', name: 'Groceries', budget: 720, note: 'Weekly market shop' },
  { id: 'utilities', name: 'Utilities', budget: 400, note: 'Power, water, internet, phone' },
  { id: 'transport', name: 'Transport', budget: 420, note: 'Fuel, bus passes, parking' },
  { id: 'dining', name: 'Dining out', budget: 240, note: 'Cafes, takeaway, restaurants' },
  { id: 'entertainment', name: 'Entertainment', budget: 180, note: 'Streaming, cinema, games' },
  { id: 'health', name: 'Health', budget: 260, note: 'Pharmacy, dentist, check-ups' },
  { id: 'clothing', name: 'Clothing', budget: 150, note: 'Shoes, jackets, school wear' },
  { id: 'home', name: 'Home & garden', budget: 200, note: 'Repairs, plants, tools' },
  { id: 'savings', name: 'Savings', budget: 900, note: 'Moved to savings on payday' },
  { id: 'kids', name: 'Kids & school', budget: 320, note: 'Lunches, books, activities' },
  { id: 'personal', name: 'Personal', budget: 200, note: 'Haircuts, gym, books' },
];

export const TRANSACTIONS = [
  { id: 'tx-01', date: '2026-11-01', payee: 'City Rentals — monthly rent', category: 'housing', amount: 1850 },
  { id: 'tx-02', date: '2026-11-01', payee: 'Transfer to savings account', category: 'savings', amount: 900 },
  { id: 'tx-03', date: '2026-11-02', payee: 'Fuel — Northside Petrol', category: 'transport', amount: 48.5 },
  { id: 'tx-04', date: '2026-11-03', payee: 'Green Market — weekly shop', category: 'groceries', amount: 96.4 },
  { id: 'tx-05', date: '2026-11-04', payee: 'Pharmacy — cold medicine', category: 'health', amount: 28.4 },
  { id: 'tx-06', date: '2026-11-05', payee: 'School lunches — Lily & Noah', category: 'kids', amount: 45 },
  { id: 'tx-07', date: '2026-11-05', payee: 'Netlink — internet', category: 'utilities', amount: 79 },
  { id: 'tx-08', date: '2026-11-06', payee: 'Corner Bistro — dinner', category: 'dining', amount: 42.8 },
  { id: 'tx-09', date: '2026-11-07', payee: 'Green Market — weekly shop', category: 'groceries', amount: 128.75 },
  { id: 'tx-10', date: '2026-11-07', payee: 'Haircut — Maya', category: 'personal', amount: 32 },
  { id: 'tx-11', date: '2026-11-08', payee: 'Streamly — monthly plan', category: 'entertainment', amount: 15.99 },
  { id: 'tx-12', date: '2026-11-09', payee: 'Fuel — Northside Petrol', category: 'transport', amount: 52 },
  { id: 'tx-13', date: '2026-11-10', payee: 'Bus passes — November', category: 'transport', amount: 64 },
  { id: 'tx-14', date: '2026-11-11', payee: 'Kids shoes — Lily', category: 'clothing', amount: 68 },
  { id: 'tx-15', date: '2026-11-12', payee: 'Green Market — weekly shop', category: 'groceries', amount: 84.2 },
  { id: 'tx-16', date: '2026-11-12', payee: 'Power Co — electricity', category: 'utilities', amount: 142.6 },
  { id: 'tx-17', date: '2026-11-13', payee: 'Hardware — tap washer & paint', category: 'home', amount: 46.8 },
  { id: 'tx-18', date: '2026-11-14', payee: 'Pizza night — takeaway', category: 'dining', amount: 28.5 },
  { id: 'tx-19', date: '2026-11-15', payee: 'Cinema — family film', category: 'entertainment', amount: 34 },
  { id: 'tx-20', date: '2026-11-15', payee: 'Water Board — quarterly', category: 'utilities', amount: 64.3 },
  { id: 'tx-21', date: '2026-11-16', payee: 'Fuel — Northside Petrol', category: 'transport', amount: 46.75 },
  { id: 'tx-22', date: '2026-11-17', payee: 'Green Market — weekly shop', category: 'groceries', amount: 112.9 },
  { id: 'tx-23', date: '2026-11-17', payee: 'School books — Noah', category: 'kids', amount: 38.5 },
  { id: 'tx-24', date: '2026-11-18', payee: 'Dentist — Tom check-up', category: 'health', amount: 120 },
  { id: 'tx-25', date: '2026-11-19', payee: 'Riverside Cafe — lunch', category: 'dining', amount: 18.4 },
  { id: 'tx-26', date: '2026-11-19', payee: 'Gym — monthly membership', category: 'personal', amount: 45 },
  { id: 'tx-27', date: '2026-11-20', payee: 'Mobile — family plan', category: 'utilities', amount: 96 },
  { id: 'tx-28', date: '2026-11-21', payee: 'Green Market — weekly shop', category: 'groceries', amount: 74.3 },
  { id: 'tx-29', date: '2026-11-21', payee: 'Board game — family night', category: 'entertainment', amount: 42.5 },
  { id: 'tx-30', date: '2026-11-22', payee: 'Takeaway — Sunday roast box', category: 'dining', amount: 36.9 },
  { id: 'tx-31', date: '2026-11-23', payee: 'Football kit — Noah', category: 'kids', amount: 74 },
  { id: 'tx-32', date: '2026-11-23', payee: 'Fuel — Northside Petrol', category: 'transport', amount: 51.2 },
  { id: 'tx-33', date: '2026-11-24', payee: 'Winter jacket — Tom', category: 'clothing', amount: 84 },
  { id: 'tx-34', date: '2026-11-25', payee: 'Green Market — weekly shop', category: 'groceries', amount: 88.15 },
  { id: 'tx-35', date: '2026-11-25', payee: 'Bookshop — two novels', category: 'personal', amount: 21.6 },
  { id: 'tx-36', date: '2026-11-26', payee: 'Garden centre — herbs & pots', category: 'home', amount: 32.4 },
  { id: 'tx-37', date: '2026-11-27', payee: 'Harbour Restaurant — anniversary', category: 'dining', amount: 58 },
];

export const BILLS = [
  { id: 'b-1', name: 'Rent — City Rentals', amount: 1850, dueDay: 1, paid: true },
  { id: 'b-2', name: 'Internet — Netlink', amount: 79, dueDay: 5, paid: true },
  { id: 'b-3', name: 'Gym — Riverside Fitness', amount: 45, dueDay: 7, paid: true },
  { id: 'b-4', name: 'Electricity — Power Co', amount: 142.6, dueDay: 12, paid: true },
  { id: 'b-5', name: 'Water — Water Board', amount: 64.3, dueDay: 15, paid: false },
  { id: 'b-6', name: 'Streaming — Streamly', amount: 15.99, dueDay: 18, paid: false },
  { id: 'b-7', name: 'Mobile — family plan', amount: 96, dueDay: 20, paid: false },
  { id: 'b-8', name: 'Car insurance — Shield', amount: 128, dueDay: 25, paid: false },
];

export const GOALS = [
  { id: 'g-1', name: 'Emergency fund', target: 6000, saved: 4350, note: 'Three months of essentials, kept in a separate account.' },
  { id: 'g-2', name: 'Summer holiday', target: 2400, saved: 980, note: 'A week by the coast in July — cottage booked, flights next.' },
  { id: 'g-3', name: 'New sofa', target: 1200, saved: 640, note: 'The old one has survived two kids and one dog. Time.' },
  { id: 'g-4', name: "Kids' bikes", target: 450, saved: 450, note: 'Done — Lily and Noah ride to school now.' },
];

export const MONTHS = [
  { label: 'Jun', income: 5850, spent: 4720 },
  { label: 'Jul', income: 5850, spent: 5105 },
  { label: 'Aug', income: 5980, spent: 4988 },
  { label: 'Sep', income: 5850, spent: 4860 },
  { label: 'Oct', income: 5850, spent: 5012 },
  { label: 'Nov', income: 5850, spent: 4891.84 },
];

// 50/30/20 buckets, worked out from the November spending above.
export const RULE_BUCKETS = [
  { id: 'needs', label: 'Needs', color: '#1d5c46', amount: 3384.95, pct: 57.9, detail: 'Housing, groceries, utilities, transport, health, kids & school' },
  { id: 'wants', label: 'Wants', color: '#c98a2e', amount: 606.89, pct: 10.4, detail: 'Dining out, entertainment, clothing, home & garden, personal' },
  { id: 'savings', label: 'Savings', color: '#4a7d8c', amount: 900, pct: 15.4, detail: 'Moved to savings on payday' },
  { id: 'unspent', label: 'Unspent', color: '#b7c9b3', amount: 958.16, pct: 16.4, detail: 'Left over at the end of the month' },
];
