// HomeLedger data: the Rivera household's own budget records.
// One record per month. Every figure on the site comes from here; the
// month switcher swaps the active record and every page re-renders.

export const HOUSEHOLD = {
  name: 'Rivera household',
  members: 'Maya & Daniel Rivera, with Noor (9) and Sam (6)',
  home: '3-bedroom house, Portland',
  currency: 'USD',
};

export const MONTHS = ['2026-10', '2026-11', '2026-12'];

export const MONTH_LABELS = {
  '2026-10': 'October 2026',
  '2026-11': 'November 2026',
  '2026-12': 'December 2026',
};

// Budget set at the start of each month, per category (USD).
export const CATEGORY_BUDGETS = {
  Housing: 1850,
  Groceries: 720,
  Utilities: 310,
  Transport: 470,
  'Dining out': 180,
  'Kids & school': 320,
  Health: 220,
  'Fun & streaming': 180,
  Clothing: 170,
  'Home & garden': 160,
};

export const CATEGORY_COLORS = {
  Housing: '#2e6b4f',
  Groceries: '#7ba05b',
  Utilities: '#d9a441',
  Transport: '#4a7fa5',
  'Dining out': '#c96f4a',
  'Kids & school': '#8a6fb8',
  Health: '#4fa08a',
  'Fun & streaming': '#b85c8a',
  Clothing: '#9a8a6a',
  'Home & garden': '#5b7a3a',
};

const octoberExpenses = [
  { date: '2026-10-01', merchant: 'Maple Court Properties', category: 'Housing', amount: 1850, note: 'Monthly rent' },
  { date: '2026-10-02', merchant: 'Fuel — Shell on 5th', category: 'Transport', amount: 55, note: 'Petrol' },
  { date: '2026-10-03', merchant: 'GreenCart Market', category: 'Groceries', amount: 148, note: 'Weekly shop' },
  { date: '2026-10-05', merchant: 'City Power & Light', category: 'Utilities', amount: 88, note: 'Electricity' },
  { date: '2026-10-06', merchant: 'Internet — FiberNorth', category: 'Utilities', amount: 65, note: 'Monthly broadband' },
  { date: '2026-10-08', merchant: 'Gas — City Gas', category: 'Utilities', amount: 58, note: 'Gas bill' },
  { date: '2026-10-07', merchant: 'GreenCart Market', category: 'Groceries', amount: 132, note: 'Weekly shop' },
  { date: '2026-10-09', merchant: 'Bus & tram pass', category: 'Transport', amount: 96, note: 'Two monthly passes' },
  { date: '2026-10-11', merchant: 'Pasta Rosa', category: 'Dining out', amount: 54, note: 'Friday dinner out' },
  { date: '2026-10-12', merchant: 'GreenCart Market', category: 'Groceries', amount: 141, note: 'Weekly shop' },
  { date: '2026-10-13', merchant: 'Sam’s swimming lessons', category: 'Kids & school', amount: 100, note: 'Term fees' },
  { date: '2026-10-14', merchant: 'Northside Pharmacy', category: 'Health', amount: 42, note: 'Prescriptions' },
  { date: '2026-10-15', merchant: 'Bright Minds Books', category: 'Kids & school', amount: 67, note: 'School books' },
  { date: '2026-10-15', merchant: 'Water Board', category: 'Utilities', amount: 52, note: 'Water bill' },
  { date: '2026-10-16', merchant: 'Fuel — Shell on 5th', category: 'Transport', amount: 57, note: 'Petrol' },
  { date: '2026-10-17', merchant: 'GreenCart Market', category: 'Groceries', amount: 158, note: 'Weekly shop + pantry' },
  { date: '2026-10-18', merchant: 'Thrift store — Noor’s shoes', category: 'Clothing', amount: 72, note: 'Winter shoes' },
  { date: '2026-10-19', merchant: 'AutoCare — oil change', category: 'Transport', amount: 128, note: 'Car service' },
  { date: '2026-10-20', merchant: 'Burger Barn', category: 'Dining out', amount: 41, note: 'Kids’ treat night' },
  { date: '2026-10-21', merchant: 'StreamBox + Music', category: 'Fun & streaming', amount: 28, note: 'Monthly plans' },
  { date: '2026-10-22', merchant: 'Dentist — Dr. Okafor', category: 'Health', amount: 85, note: 'Daniel’s check-up' },
  { date: '2026-10-23', merchant: 'GreenCart Market', category: 'Groceries', amount: 126, note: 'Weekly shop' },
  { date: '2026-10-23', merchant: 'School trip — science museum', category: 'Kids & school', amount: 68, note: 'Noor’s class trip' },
  { date: '2026-10-24', merchant: 'GreenCart Market', category: 'Groceries', amount: 94, note: 'Top-up shop' },
  { date: '2026-10-25', merchant: 'Corner Hardware', category: 'Home & garden', amount: 44, note: 'Garden tools' },
  { date: '2026-10-26', merchant: 'Family board game', category: 'Fun & streaming', amount: 34, note: 'Game night' },
  { date: '2026-10-27', merchant: 'Fuel — Shell on 5th', category: 'Transport', amount: 61, note: 'Petrol' },
  { date: '2026-10-28', merchant: 'Pasta Rosa', category: 'Dining out', amount: 47, note: 'Takeaway night' },
  { date: '2026-10-29', merchant: 'Corner Hardware', category: 'Home & garden', amount: 26, note: 'Light bulbs' },
  { date: '2026-10-30', merchant: 'GreenCart Market', category: 'Groceries', amount: 127, note: 'Weekly shop' },
  { date: '2026-10-30', merchant: 'Bakery on Main', category: 'Groceries', amount: 38, note: 'Bread & buns' },
  { date: '2026-10-31', merchant: 'Halloween pizza night', category: 'Dining out', amount: 52, note: 'Pizza for the kids' },
];

const novemberExpenses = [
  { date: '2026-11-01', merchant: 'Maple Court Properties', category: 'Housing', amount: 1850, note: 'Monthly rent' },
  { date: '2026-11-02', merchant: 'GreenCart Market', category: 'Groceries', amount: 152, note: 'Weekly shop' },
  { date: '2026-11-03', merchant: 'Fuel — Shell on 5th', category: 'Transport', amount: 62, note: 'Petrol' },
  { date: '2026-11-04', merchant: 'City Power & Light', category: 'Utilities', amount: 96, note: 'Electricity' },
  { date: '2026-11-05', merchant: 'Corner Hardware', category: 'Home & garden', amount: 23, note: 'Light bulbs & batteries' },
  { date: '2026-11-06', merchant: 'GreenCart Market', category: 'Groceries', amount: 138, note: 'Weekly shop' },
  { date: '2026-11-07', merchant: 'Noor’s art class', category: 'Kids & school', amount: 85, note: 'Term fees' },
  { date: '2026-11-08', merchant: 'Bus & tram pass', category: 'Transport', amount: 96, note: 'Two monthly passes' },
  { date: '2026-11-09', merchant: 'Gas — City Gas', category: 'Utilities', amount: 61, note: 'Gas bill' },
  { date: '2026-11-10', merchant: 'Pasta Rosa', category: 'Dining out', amount: 62, note: 'Friday dinner out' },
  { date: '2026-11-11', merchant: 'GreenCart Market', category: 'Groceries', amount: 146, note: 'Weekly shop' },
  { date: '2026-11-12', merchant: 'Internet — FiberNorth', category: 'Utilities', amount: 65, note: 'Monthly broadband' },
  { date: '2026-11-13', merchant: 'Northside Pharmacy', category: 'Health', amount: 38, note: 'Prescriptions' },
  { date: '2026-11-14', merchant: 'Cinema Rex', category: 'Fun & streaming', amount: 46, note: 'Family film night' },
  { date: '2026-11-15', merchant: 'Parking & tolls', category: 'Transport', amount: 41, note: 'City centre parking' },
  { date: '2026-11-16', merchant: 'GreenCart Market', category: 'Groceries', amount: 149, note: 'Weekly shop' },
  { date: '2026-11-17', merchant: 'Fuel — Shell on 5th', category: 'Transport', amount: 64, note: 'Petrol' },
  { date: '2026-11-18', merchant: 'AutoCare — oil change', category: 'Transport', amount: 114, note: 'Car service' },
  { date: '2026-11-19', merchant: 'Bright Minds Books', category: 'Kids & school', amount: 58, note: 'Sam’s readers' },
  { date: '2026-11-20', merchant: 'Water Board', category: 'Utilities', amount: 48, note: 'Water bill' },
  { date: '2026-11-20', merchant: 'Dentist — Dr. Okafor', category: 'Health', amount: 85, note: 'Daniel’s check-up' },
  { date: '2026-11-21', merchant: 'GreenCart Market', category: 'Groceries', amount: 99, note: 'Top-up shop' },
  { date: '2026-11-21', merchant: 'Sam’s swimming lessons', category: 'Kids & school', amount: 100, note: 'Term fees' },
  { date: '2026-11-22', merchant: 'Sushi House', category: 'Dining out', amount: 74, note: 'Maya’s birthday dinner' },
  { date: '2026-11-22', merchant: 'Taxi home — late night', category: 'Transport', amount: 28, note: 'After the birthday dinner' },
  { date: '2026-11-23', merchant: 'StreamBox + Music', category: 'Fun & streaming', amount: 28, note: 'Monthly plans' },
  { date: '2026-11-24', merchant: 'Corner Hardware', category: 'Home & garden', amount: 76, note: 'Fix the fence' },
  { date: '2026-11-24', merchant: 'Thrift store — winter coats', category: 'Clothing', amount: 96, note: 'Coats for Noor & Sam' },
  { date: '2026-11-25', merchant: 'Fuel — Shell on 5th', category: 'Transport', amount: 59, note: 'Petrol' },
  { date: '2026-11-25', merchant: 'School trip — science museum', category: 'Kids & school', amount: 65, note: 'Sam’s class trip' },
  { date: '2026-11-26', merchant: 'Dentist — Dr. Okafor', category: 'Health', amount: 60, note: 'Noor’s check-up' },
  { date: '2026-11-27', merchant: 'Pasta Rosa', category: 'Dining out', amount: 78, note: 'Takeaway night' },
  { date: '2026-11-27', merchant: 'Gas — City Gas top-up', category: 'Utilities', amount: 38, note: 'Winter top-up' },
  { date: '2026-11-28', merchant: 'Bakery on Main', category: 'Groceries', amount: 44, note: 'Bread & buns' },
  { date: '2026-11-28', merchant: 'Sam’s new shoes', category: 'Clothing', amount: 64, note: 'School shoes' },
  { date: '2026-11-29', merchant: 'Family board game', category: 'Fun & streaming', amount: 34, note: 'Game night' },
  { date: '2026-11-29', merchant: 'Burger Barn', category: 'Dining out', amount: 43, note: 'Kids’ treat night' },
  { date: '2026-11-30', merchant: 'GreenCart Market', category: 'Groceries', amount: 118, note: 'Weekly shop' },
  { date: '2026-11-30', merchant: 'Northside Pharmacy', category: 'Health', amount: 24, note: 'Vitamins' },
  { date: '2026-11-30', merchant: 'StreamBox annual plan', category: 'Fun & streaming', amount: 58, note: 'Yearly renewal' },
  { date: '2026-11-30', merchant: 'Corner Hardware', category: 'Home & garden', amount: 52, note: 'Curtain rail' },
];

const decemberExpenses = [
  { date: '2026-12-01', merchant: 'Maple Court Properties', category: 'Housing', amount: 1850, note: 'Monthly rent' },
  { date: '2026-12-02', merchant: 'GreenCart Market', category: 'Groceries', amount: 161, note: 'Weekly shop' },
  { date: '2026-12-05', merchant: 'City Power & Light', category: 'Utilities', amount: 104, note: 'Electricity' },
  { date: '2026-12-06', merchant: 'GreenCart Market', category: 'Groceries', amount: 147, note: 'Weekly shop' },
  { date: '2026-12-08', merchant: 'Bus & tram pass', category: 'Transport', amount: 96, note: 'Two monthly passes' },
  { date: '2026-12-10', merchant: 'Pasta Rosa', category: 'Dining out', amount: 58, note: 'Friday dinner out' },
  { date: '2026-12-12', merchant: 'GreenCart Market', category: 'Groceries', amount: 172, note: 'Weekly shop + baking' },
  { date: '2026-12-15', merchant: 'Bright Minds Books', category: 'Kids & school', amount: 72, note: 'Holiday gifts for school' },
];

export const MONTH_DATA = {
  '2026-10': {
    income: [
      { source: 'Maya Rivera — salary, Northside Clinic', amount: 4200, when: '1 Oct' },
      { source: 'Daniel Rivera — salary, City Works', amount: 2450, when: '1 Oct' },
      { source: 'Weekend market stall', amount: 180, when: 'Weekends' },
    ],
    expenses: octoberExpenses,
    bills: [
      { name: 'Rent — Maple Court Properties', due: '1 Oct', amount: 1850, paid: true },
      { name: 'Electricity — City Power & Light', due: '5 Oct', amount: 88, paid: true },
      { name: 'Internet — FiberNorth', due: '12 Oct', amount: 65, paid: true },
      { name: 'Water — Water Board', due: '15 Oct', amount: 52, paid: true },
      { name: 'Car insurance — SafeDrive', due: '20 Oct', amount: 142, paid: true },
      { name: 'Phone plan — two lines', due: '25 Oct', amount: 88, paid: true },
    ],
  },
  '2026-11': {
    income: [
      { source: 'Maya Rivera — salary, Northside Clinic', amount: 4200, when: '1 Nov' },
      { source: 'Daniel Rivera — salary, City Works', amount: 2450, when: '1 Nov' },
      { source: 'Weekend market stall', amount: 200, when: 'Weekends' },
    ],
    expenses: novemberExpenses,
    bills: [
      { name: 'Rent — Maple Court Properties', due: '1 Nov', amount: 1850, paid: true },
      { name: 'Electricity — City Power & Light', due: '5 Nov', amount: 96, paid: true },
      { name: 'Internet — FiberNorth', due: '12 Nov', amount: 65, paid: true },
      { name: 'Water — Water Board', due: '20 Nov', amount: 48, paid: true },
      { name: 'Car insurance — SafeDrive', due: '22 Nov', amount: 142, paid: false },
      { name: 'Phone plan — two lines', due: '25 Nov', amount: 88, paid: false },
      { name: 'Gym — Riverside Fitness', due: '28 Nov', amount: 54, paid: false },
    ],
  },
  '2026-12': {
    income: [
      { source: 'Maya Rivera — salary, Northside Clinic', amount: 4200, when: '1 Dec' },
      { source: 'Daniel Rivera — salary, City Works', amount: 2450, when: '1 Dec' },
      { source: 'Weekend market stall', amount: 240, when: 'Weekends' },
    ],
    expenses: decemberExpenses,
    bills: [
      { name: 'Rent — Maple Court Properties', due: '1 Dec', amount: 1850, paid: true },
      { name: 'Electricity — City Power & Light', due: '5 Dec', amount: 104, paid: true },
      { name: 'Internet — FiberNorth', due: '12 Dec', amount: 65, paid: false },
      { name: 'Water — Water Board', due: '15 Dec', amount: 50, paid: false },
      { name: 'Car insurance — SafeDrive', due: '20 Dec', amount: 142, paid: false },
      { name: 'Phone plan — two lines', due: '25 Dec', amount: 88, paid: false },
    ],
  },
};

// Savings goals live across months; contributions are the household's own.
export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 6000, saved: 4350, note: 'Three months of rent, for the unexpected.' },
  { id: 'holiday', name: 'Summer holiday — coast trip', target: 2400, saved: 1150, note: 'A week by the sea in July.' },
  { id: 'washer', name: 'New washing machine', target: 850, saved: 620, note: 'The old one leaks; replace before winter.' },
  { id: 'bikes', name: 'Bikes for Noor & Sam', target: 400, saved: 135, note: 'Two second-hand bikes for spring.' },
];

// Six-month trend for the reports page (total spent per month, USD).
export const TREND = [
  { month: 'Jun 2026', spent: 4680, income: 6720 },
  { month: 'Jul 2026', spent: 5120, income: 6810 },
  { month: 'Aug 2026', spent: 4940, income: 6790 },
  { month: 'Sep 2026', spent: 4760, income: 6830 },
  { month: 'Oct 2026', spent: 4234, income: 6830 },
  { month: 'Nov 2026', spent: 4717, income: 6850 },
];

export function totalIncome(month) {
  return MONTH_DATA[month].income.reduce((sum, row) => sum + row.amount, 0);
}

export function totalSpent(month) {
  return MONTH_DATA[month].expenses.reduce((sum, row) => sum + row.amount, 0);
}

export function spentByCategory(month) {
  const totals = {};
  for (const row of MONTH_DATA[month].expenses) {
    totals[row.category] = (totals[row.category] || 0) + row.amount;
  }
  return totals;
}

export function money(amount) {
  return '$' + amount.toLocaleString('en-US');
}
