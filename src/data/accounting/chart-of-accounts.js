// A sample chart of accounts for a company that has both service revenue and sales revenue (perpetual inventory).
// `normal` is the side that makes the account grow (the DEALER side). `contra` accounts work against the account
// above them, so they grow on the opposite side to the group they sit in.

export const CHART_OF_ACCOUNTS = [
  {
    group: 'Assets',
    side: 'Debit',
    letters: 'A in DEA',
    accounts: [
      { name: 'Cash' },
      { name: 'Accounts Receivable' },
      { name: 'Allowance for Doubtful Accounts', contra: true },
      { name: 'Interest Receivable' },
      { name: 'Inventory' },
      { name: 'Supplies' },
      { name: 'Prepaid Insurance' },
      { name: 'Land' },
      { name: 'Equipment' },
      { name: 'Accumulated Depreciation—Equipment', contra: true },
      { name: 'Buildings' },
      { name: 'Accumulated Depreciation—Buildings', contra: true },
      { name: 'Copyrights' },
      { name: 'Goodwill' },
      { name: 'Patents' },
    ],
  },
  {
    group: 'Liabilities',
    side: 'Credit',
    letters: 'L in LER',
    accounts: [
      { name: 'Notes Payable' },
      { name: 'Accounts Payable' },
      { name: 'Unearned Service Revenue' },
      { name: 'Salaries and Wages Payable' },
      { name: 'Interest Payable' },
      { name: 'Dividends Payable' },
      { name: 'Income Taxes Payable' },
      { name: 'Bonds Payable' },
      { name: 'Mortgage Payable' },
    ],
  },
  {
    group: 'Equity',
    side: 'Credit',
    letters: 'E in LER',
    accounts: [
      { name: 'Share Capital—Preference' },
      { name: 'Share Capital—Ordinary' },
      { name: 'Share Premium—Preference' },
      { name: 'Share Premium—Ordinary' },
      { name: 'Retained Earnings' },
      { name: 'Treasury Shares', contra: true },
      { name: 'Dividends', debitInEquity: true },
      { name: 'Income Summary', temporary: true },
    ],
  },
  {
    group: 'Revenues',
    side: 'Credit',
    letters: 'R in LER',
    accounts: [
      { name: 'Service Revenue' },
      { name: 'Sales Revenue' },
      { name: 'Sales Discounts', contra: true },
      { name: 'Sales Returns and Allowances', contra: true },
      { name: 'Interest Revenue' },
      { name: 'Gain on Disposal of Plant Assets' },
    ],
  },
  {
    group: 'Expenses',
    side: 'Debit',
    letters: 'E in DEA',
    accounts: [
      { name: 'Administrative Expenses' },
      { name: 'Amortization Expense' },
      { name: 'Bad Debt Expense' },
      { name: 'Cost of Goods Sold' },
      { name: 'Depreciation Expense' },
      { name: 'Freight-Out' },
      { name: 'Income Tax Expense' },
      { name: 'Insurance Expense' },
      { name: 'Interest Expense' },
      { name: 'Loss on Disposal of Plant Assets' },
      { name: 'Maintenance and Repairs Expense' },
      { name: 'Rent Expense' },
      { name: 'Salaries and Wages Expense' },
      { name: 'Selling Expenses' },
      { name: 'Supplies Expense' },
      { name: 'Utilities Expense' },
    ],
  },
];

// The account that grows with a debit or a credit, written out for the chart.
export function normalSide(group, account) {
  if (account.temporary) return 'Temporary';
  if (account.debitInEquity) return 'Debit';
  if (account.contra) return group.side === 'Debit' ? 'Credit' : 'Debit';
  return group.side;
}

// The chart uses different names from the mock exam's account lists. This maps the ones that matter.
export const CHART_TO_MOCK = [
  ['Share Capital—Ordinary', 'Common stock'],
  ['Share Capital—Preference', 'Preferred stock'],
  ['Share Premium—Ordinary', 'Additional paid-in capital - common stock'],
  ['Share Premium—Preference', 'Additional paid-in capital - preferred stock'],
  ['Treasury Shares', 'Treasury stock'],
  ['Unearned Service Revenue', 'Unearned guest revenue (or unearned passenger revenue)'],
  ['Salaries and Wages Payable', 'Salaries payable'],
  ['Salaries and Wages Expense', 'Salaries expense'],
  ['Income Taxes Payable', 'Income tax payable'],
  ['Accumulated Depreciation—Buildings', 'Accumulated depreciation - buildings'],
  ['Depreciation Expense', 'Depreciation expense - buildings'],
  ['Service Revenue', 'Guest revenue (or passenger revenue)'],
  ['Accounts Receivable', 'Accounts receivable (or guest revenue receivable)'],
];
