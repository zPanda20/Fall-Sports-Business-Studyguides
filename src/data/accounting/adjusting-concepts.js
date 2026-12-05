// Why books are adjusted, and the two classes of adjusting entry. Used by the guided mock exam.

// The recognition ideas that adjusting entries put into practice, in the order they build on each other.
export const RECOGNITION = {
  top: {
    title: 'Time period assumption',
    text: 'A business runs on and on, but its results are reported for set periods such as a month or a year.',
  },
  left: {
    title: 'Revenue recognition principle',
    text: 'Record revenue in the period when the promised service or product is delivered (the performance obligation is satisfied). The date the cash arrives does not decide it.',
  },
  right: {
    title: 'Expense recognition principle',
    text: 'Record an expense in the period when the effort was made to earn the revenue. The date it is paid does not decide it. A cost that does not connect directly to revenue, such as interest, goes in the period it was incurred.',
  },
  bottom: {
    title: 'Revenue and expense recognition under IFRS',
    text: 'Together these put every revenue and expense in the right period. Adjusting entries are how the books are corrected so they follow these rules.',
  },
};

// The two classes of adjusting entry and their four subtypes, with the exam wording alongside.
export const ENTRY_CLASSES = [
  {
    cls: 'Deferral',
    name: 'Prepaid expense',
    mock: 'Converting assets to expenses',
    plain: 'The cash was paid first. The cost is used up later.',
    examples: 'Insurance paid in advance, supplies on hand, buildings (depreciation).',
    entry: 'Debit expense, credit the asset (or its contra account).',
  },
  {
    cls: 'Deferral',
    name: 'Unearned revenue',
    mock: 'Converting liabilities to revenue',
    plain: 'The cash was received first. The service is delivered later.',
    examples: 'A client pays in advance for rooms or villas.',
    entry: 'Debit the liability, credit revenue.',
  },
  {
    cls: 'Accrual',
    name: 'Accrued revenue',
    mock: 'Accruing uncollected revenue',
    plain: 'The service was delivered first. The cash comes later.',
    examples: 'Interest earned but not collected, guest services not yet billed.',
    entry: 'Debit a receivable, credit revenue.',
  },
  {
    cls: 'Accrual',
    name: 'Accrued expense',
    mock: 'Accruing unpaid expenses',
    plain: 'The cost was used first. The cash goes out later.',
    examples: 'Unpaid salaries, loan interest, an unpaid shuttle bill, income tax owed.',
    entry: 'Debit expense, credit a payable.',
  },
];
