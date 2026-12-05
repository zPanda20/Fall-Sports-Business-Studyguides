// Accounting & Forecasting: mock final exams in the style of the instructor's mock exam.
//
// The mock exam as given is Mock exam 1: Maison Aurelle Resort, Vespera Timepieces and Meridian Signal Systems. It is also the
// guided example. Every question is kept in a question bank: six kinds (adjusting entries, inventory, stock and equity, cash flow
// statement, effects of events, closing the books), four variants of each. The other seven mock exams shuffle those questions:
// three different kinds each, in a mixed order, so that each takes under two hours.
//
// All answers are computed here from the numbers in each question, never typed in by hand, so a variant can be changed (or a new
// one added) by editing its settings in the lists near the bottom of the file. The checks pin the exam as given to the values worked
// out by hand, and check that every entry balances.
//
// Adjusting entries: nine adjusting entries (A), their types (B), financial statement effects (C), a year of interest (D) and a
//                    book value (E).
// Inventory:         weighted-average, LIFO and FIFO under a periodic inventory system, plus a gross profit difference.
// Stock and equity:  stock issuance journal entries, closing entries and the stockholders' equity section.
// Cash flow:         the statement of cash flows (indirect method): classify cash flows, adjust net income, find each section.
// Effects of events: the effect of nine events on revenue, expenses, net income, assets, liabilities and owners' equity.
// Closing the books: closing entries from an adjusted trial balance, temporary versus permanent accounts, the post-closing trial
//                    balance and working capital (completing the accounting cycle).

export const NONE = 'No journal entry required';

export const ADJ_TYPES = [
  'Accruing uncollected revenue',
  'Accruing unpaid expenses',
  'Converting assets to expenses',
  'Converting liabilities to revenue',
  'No adjusting entry required',
];

// How each type of adjustment moves the statements. The type decides the effects, so the effects are derived from it.
export const EFFECT_COLUMNS = [
  { key: 'rev', label: 'Revenue' },
  { key: 'exp', label: 'Expenses' },
  { key: 'ni', label: 'Net income' },
  { key: 'assets', label: 'Assets' },
  { key: 'liab', label: 'Liabilities' },
  { key: 'eq', label: 'Owners’ equity' },
];
export const EFFECTS = {
  'Accruing uncollected revenue': { rev: 'I', exp: 'NE', ni: 'I', assets: 'I', liab: 'NE', eq: 'I' },
  'Accruing unpaid expenses': { rev: 'NE', exp: 'I', ni: 'D', assets: 'NE', liab: 'I', eq: 'D' },
  'Converting assets to expenses': { rev: 'NE', exp: 'I', ni: 'D', assets: 'D', liab: 'NE', eq: 'D' },
  'Converting liabilities to revenue': { rev: 'I', exp: 'NE', ni: 'I', assets: 'NE', liab: 'D', eq: 'I' },
  'No adjusting entry required': { rev: 'NE', exp: 'NE', ni: 'NE', assets: 'NE', liab: 'NE', eq: 'NE' },
};

export const money = (n) => (Math.round(n) < 0 ? `−$${Math.abs(Math.round(n)).toLocaleString('en-US')}` : `$${Math.round(n).toLocaleString('en-US')}`);
const num = (n) => Math.round(n).toLocaleString('en-US');
const WORD = { 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 12: 'twelve' };
const dr = (account, amount, alt) => ({ account, debit: amount, credit: 0, alt });
const cr = (account, amount, alt) => ({ account, debit: 0, credit: amount, alt });


// ====================================================================================================== DEALER
// The memory trick for which side of an account makes it grow:
//   DEA (Dividends, Expenses, Assets) grow with a debit.   LER (Liabilities, Equity, Revenue) grow with a credit.
// To make an account shrink, use the opposite side.
export const DEALER = {
  debit: [['D', 'Dividends'], ['E', 'Expenses'], ['A', 'Assets']],
  credit: [['L', 'Liabilities'], ['E', 'Equity'], ['R', 'Revenue']],
};
const KIND = {
  asset: { name: 'an asset', letter: 'A', normal: 'Debit' },
  expense: { name: 'an expense', letter: 'E', normal: 'Debit' },
  dividends: { name: 'a dividends account', letter: 'D', normal: 'Debit' },
  liability: { name: 'a liability', letter: 'L', normal: 'Credit' },
  equity: { name: 'part of equity', letter: 'E', normal: 'Credit' },
  revenue: { name: 'revenue', letter: 'R', normal: 'Credit' },
};
// What each account is, so the entry can be explained with DEALER.
export const ACCOUNT_KIND = {
  Cash: 'asset', 'Interest receivable': 'asset', 'Accounts receivable': 'asset', 'Notes receivable': 'asset', Buildings: 'asset', Land: 'asset',
  'Prepaid insurance': 'asset', Supplies: 'asset', 'Guest revenue receivable': 'asset', 'Passenger revenue receivable': 'asset',
  'Accumulated depreciation - buildings': 'contra',
  'Interest payable': 'liability', 'Salaries payable': 'liability', 'Accounts payable': 'liability', 'Income tax payable': 'liability', 'Notes payable': 'liability',
  'Unearned guest revenue': 'liability', 'Unearned passenger revenue': 'liability', 'Dividends payable': 'liability',
  'Interest revenue': 'revenue', 'Guest revenue': 'revenue', 'Passenger revenue': 'revenue',
  'Interest expense': 'expense', 'Depreciation expense - buildings': 'expense', 'Salaries expense': 'expense', 'Income tax expense': 'expense',
  'Insurance expense': 'expense', 'Supplies expense': 'expense', 'Shuttle rental expense': 'expense', 'Tug rental expense': 'expense',
  'Valet service expense': 'expense', 'Organization costs expense': 'expense',
  'Common stock': 'equity', 'Preferred stock': 'equity', 'Additional paid-in capital - common stock': 'equity',
  'Additional paid-in capital - preferred stock': 'equity', 'Retained earnings': 'equity', 'Treasury stock': 'equity',
  Dividends: 'dividends', 'Income summary': 'summary',
};

// One plain sentence per line of an entry: what the account is, which side makes it grow, and why that side is used.
export function dealer(entries) {
  if (!entries.length) return ['There is no entry, so there is no debit or credit to choose.'];
  return entries.map((e) => {
    const side = e.debit > 0 ? 'Debit' : 'Credit';
    const kind = ACCOUNT_KIND[e.account];
    if (kind === 'contra') {
      return `${e.account} is a contra-asset: it sits against Buildings and works like the opposite of an asset. It grows with a Credit, and growing it lowers the building's book value. So: ${side}.`;
    }
    if (kind === 'summary') {
      return `${e.account} is a temporary account. After the revenue and expenses were closed, it holds net income as a credit balance. A Debit clears it to zero. So: ${side}.`;
    }
    const k = KIND[kind];
    const group = k.normal === 'Debit' ? 'DEA, the debit side' : 'LER, the credit side';
    const grows = side === k.normal;
    return `${e.account} is ${k.name} (the ${k.letter} in ${group}). It ${grows ? 'goes up, and an increase uses its own side' : 'goes down, and a decrease uses the opposite side'}. So: ${side}.`;
  });
}

// ====================================================================================================== QUESTION 1
// Each template builds one numbered item: the text shown, the entry, the type, and a plain-language explanation.
// `c` holds the names this business uses for its own revenue accounts.

const T = {
  // Interest earned but not yet collected, on a bank deposit.
  depositInterest: ({ amount, what }, c) => ({
    text: `During December, the ${c.biz} earned ${money(amount)} of interest on ${what}. The interest has not been collected or recorded.`,
    type: 'Accruing uncollected revenue',
    entries: [dr('Interest receivable', amount), cr('Interest revenue', amount)],
    idea: `The ${c.biz} earned interest in December but the bank has not paid it, and nothing is on the books yet. Revenue has to be recorded in the month it is earned, even before the cash arrives.`,
    working: [`The amount is given: ${money(amount)}.`],
    mistake: 'Debiting Cash. No cash has been received, so the other side of the entry is a receivable (money owed to the business).',
  }),

  // Interest earned on a note the business holds.
  noteReceivableInterest: ({ principal, ratePct, months, startText }, c) => {
    const amount = (principal * ratePct) / 100 / 12;
    return {
      text: `On ${startText}, the ${c.biz} accepted a ${money(principal)} note receivable from a customer, with ${ratePct}% annual interest, due in ${months} months with principal and interest paid at maturity. No interest has been recorded.`,
      type: 'Accruing uncollected revenue',
      entries: [dr('Interest receivable', amount), cr('Interest revenue', amount)],
      idea: `The note has been earning interest for one month, but the customer pays it all at maturity. The month of interest is revenue now and a receivable until it is collected.`,
      working: [`Interest = principal × annual rate × time = ${money(principal)} × ${ratePct}% × 1/12 = ${money(amount)}.`],
      mistake: `Using a full year of interest. The note is only one month old, so multiply by 1/12.`,
    };
  },

  // Interest on a bank loan, payable at maturity. Part D of the question uses it too.
  loan: ({ principal, ratePct, startText, startMonth, term }, c) => {
    const monthly = (principal * ratePct) / 100 / 12;
    const monthsInYear = 12 - startMonth + 1; // loan taken on the 1st of startMonth
    const yearInterest = monthly * monthsInYear;
    return {
      text: `On ${startText}, the ${c.biz} borrowed ${money(principal)} from a bank for ${term} months at an annual interest rate of ${ratePct}%. Both principal and interest are payable at maturity.`,
      type: 'Accruing unpaid expenses',
      entries: [dr('Interest expense', monthly), cr('Interest payable', monthly)],
      idea: `Interest builds up every month the loan is open, but nothing is paid until the loan matures. Adjustments through November 30 are already posted, so the entry now covers December only.`,
      working: [
        `Interest for one month = ${money(principal)} × ${ratePct}% × 1/12 = ${money(monthly)}.`,
        `The principal is not touched. It is already in Notes payable.`,
      ],
      mistake: `Recording the whole year, or the whole loan period, of interest. Only December is missing from the books.`,
      loan: { principal, ratePct, startText, monthly, monthsInYear, yearInterest },
    };
  },

  // Straight-line depreciation for one month. Part E of the question uses it too.
  depreciation: ({ cost, years, accumBefore, subject, are }) => {
    const monthly = cost / years / 12;
    return {
      text: `${subject} cost ${money(cost)} and ${are} depreciated over ${years} years using the straight-line method, with no residual value. Accumulated depreciation – buildings has a credit balance of ${money(accumBefore)} before the December adjustment.`,
      type: 'Converting assets to expenses',
      entries: [dr('Depreciation expense - buildings', monthly), cr('Accumulated depreciation - buildings', monthly)],
      idea: `A building is used up a little every month. Depreciation moves a slice of its cost out of the asset and into an expense. The adjustment runs monthly, so December gets one month.`,
      working: [
        `Straight line with no residual value: cost ÷ life = ${money(cost)} ÷ ${years} years = ${money(cost / years)} a year.`,
        `One month = ${money(cost / years)} ÷ 12 = ${money(monthly)}.`,
      ],
      mistake: `Booking a full year (${money(cost / years)}). The books are adjusted monthly, so only one month is missing. The $${num(accumBefore)} already on the books is the earlier months, not part of this entry.`,
      depr: { cost, years, accumBefore, monthly, bookValue: cost - accumBefore - monthly },
    };
  },

  // A signed agreement for future services: nothing has happened yet, so no entry.
  futureContract: ({ client, month, rate, per, minimum, what }, c) => ({
    text: `The ${c.biz} signed an agreement with ${client} to host ${what} in ${month}. The agreed rate is ${money(rate)} ${per}, with a minimum total charge of ${money(minimum)}. No payment has been received and no services have been provided under this agreement.`,
    type: 'No adjusting entry required',
    entries: [],
    idea: `Signing a contract is a promise, not an event that changes the accounts. No cash has moved and no service has been delivered, so there is no revenue to record and no liability either.`,
    working: [`The ${money(rate)} rate and the ${money(minimum)} minimum are there to tempt you into recording ${money(minimum)}. Ignore them: revenue is recorded when the service is provided.`],
    mistake: `Recording revenue or a receivable for the minimum charge. Revenue is earned when the retreat happens, not when the agreement is signed.`,
  }),

  accruedSalaries: ({ amount }, c) => ({
    text: `${c.staff} earned ${money(amount)} of salaries during December that remain unpaid and unrecorded at December 31.`,
    type: 'Accruing unpaid expenses',
    entries: [dr('Salaries expense', amount), cr('Salaries payable', amount)],
    idea: `The employees did the work in December, so the cost belongs to December, but payday is later. The business owes the money.`,
    working: [`The amount is given: ${money(amount)}.`],
    mistake: 'Crediting Cash. Nothing has been paid yet. The credit is the liability: Salaries payable.',
  }),

  unbilledServices: ({ amount }, c) => ({
    text: `${c.guestsNow} received ${money(amount)} of services during December that have not yet been billed or recorded.`,
    type: 'Accruing uncollected revenue',
    entries: [dr(c.recv, amount, ['Accounts receivable']), cr(c.rev, amount)],
    idea: `The services were delivered in December, so the revenue is December's, even though the bill has not been sent. The business is owed the money.`,
    working: [
      `The amount is given: ${money(amount)}.`,
      `Receivable account: ${c.recv} is the exact fit because it is on the list. Accounts receivable is also accepted here, since it is a receivable for services delivered.`,
    ],
    mistake: 'Leaving the revenue out because nobody has been billed. Revenue follows the service, not the invoice.',
  }),

  // Cash received in advance and earned evenly over several months; one month is earned in December.
  unearnedRevenue: ({ client, prepaid, start, months, what }, c) => {
    const monthly = prepaid / months;
    return {
      text: `On ${start.text}, ${client} paid ${money(prepaid)} in advance for the use of ${what} from ${start.text}, through ${start.endText}. The receipt was credited to ${c.unearned}. The rental revenue is earned evenly over the ${WORD[months] || months}-month period.`,
      type: 'Converting liabilities to revenue',
      entries: [dr(c.unearned, monthly), cr(c.rev, monthly)],
      idea: `The ${c.biz} took the cash first, so it owes the client the use of the space until the period ends. Each month that passes, part of that debt is paid off by providing the service. That part becomes revenue.`,
      working: [
        `Monthly revenue = ${money(prepaid)} ÷ ${months} months = ${money(monthly)}.`,
        `Adjustments through November 30 are already posted, so only December's ${money(monthly)} is missing.`,
      ],
      mistake: `Recording the whole ${money(prepaid)} as revenue, or recording two months. The earlier month is already done.`,
      unearned: { prepaid, months, monthly },
    };
  },

  // A service hired by the day and used for part of December, not yet paid or recorded.
  dailyService: ({ what, rate, days, expense }, c) => {
    const amount = rate * days;
    return {
      text: `${what} was hired during December at ${money(rate)} per day. By December 31, the ${c.biz} had used it for ${days} days. The charge has not yet been paid or recorded.`,
      type: 'Accruing unpaid expenses',
      entries: [dr(expense, amount), cr('Accounts payable', amount)],
      idea: `The service has been used, so the cost is December's. The bill has not been paid, so the business owes it.`,
      working: [`Cost so far = ${money(rate)} per day × ${days} days = ${money(amount)}.`],
      mistake: `Charging the whole month, or only part of the days used. Use the days actually used.`,
    };
  },

  incomeTax: ({ amount, payText }) => ({
    text: `Income tax expense of ${money(amount)} relates to December and has not yet been recorded. The amount is payable on ${payText}.`,
    type: 'Accruing unpaid expenses',
    entries: [dr('Income tax expense', amount), cr('Income tax payable', amount)],
    idea: `The tax belongs to December's profit, but it is paid later, so the business owes it until then.`,
    working: [`The amount is given: ${money(amount)}. The payment date only tells you it is not paid yet.`],
    mistake: 'Waiting until the payment date to record it. The expense belongs to the month it relates to.',
  }),

  // An insurance policy paid in advance on December 1 and recorded as an asset.
  prepaidInsurance: ({ paid, months }) => {
    const amount = paid / months;
    return {
      text: `On December 1, the business paid ${money(paid)} for a ${months}-month insurance policy that starts that day. The payment was debited to Prepaid insurance. No adjustment has been made.`,
      type: 'Converting assets to expenses',
      entries: [dr('Insurance expense', amount), cr('Prepaid insurance', amount)],
      idea: `Prepaid insurance is an asset until the coverage is used. One month of coverage has now been used, so one month moves from the asset to an expense.`,
      working: [`Monthly insurance = ${money(paid)} ÷ ${months} months = ${money(amount)}.`],
      mistake: `Expensing the whole ${money(paid)}. Only the month used is an expense; the rest is still an asset.`,
    };
  },

  // Supplies bought earlier; a count shows how much is left.
  suppliesUsed: ({ before, left }) => {
    const amount = before - left;
    return {
      text: `The Supplies account shows a balance of ${money(before)} before the December adjustment. A count on December 31 shows ${money(left)} of supplies still on hand.`,
      type: 'Converting assets to expenses',
      entries: [dr('Supplies expense', amount), cr('Supplies', amount)],
      idea: `Supplies are an asset until they are used. The count tells you what is left, so the difference has been used up and is an expense.`,
      working: [`Used = balance before − count = ${money(before)} − ${money(left)} = ${money(amount)}.`],
      mistake: `Expensing the amount left (${money(left)}) instead of the amount used.`,
    };
  },
};

// Builds the item objects, then the question. `order` lists the item keys in the order they appear.
function buildQ1(cfg) {
  const c = cfg.names;
  const items = cfg.items.map(([key, params], i) => {
    const t = T[key](params, c);
    return {
      n: i + 1,
      key,
      ...t,
      effects: EFFECTS[t.type],
      typeWhy: TYPE_WHY[t.type],
      dealer: dealer(t.entries),
    };
  });
  const loanItem = items.find((x) => x.loan);
  const deprItem = items.find((x) => x.depr);
  const accounts = [...new Set([...items.flatMap((x) => x.entries.map((e) => e.account)), ...(cfg.extraAccounts || []), ...BASE_ACCOUNTS, c.rev, c.unearned, c.recv])].sort((a, b) => a.localeCompare(b));
  return {
    n: 1,
    kind: 'adjusting',
    title: cfg.company,
    intro: cfg.intro,
    items,
    accounts: [NONE, ...(cfg.exactAccounts || accounts)],
    partD: {
      itemN: loanItem.n,
      amountDue: loanItem.loan.principal,
      startText: loanItem.loan.startText,
      answer: loanItem.loan.yearInterest,
      working: [
        `The loan was taken on ${loanItem.loan.startText}, so it was open for ${loanItem.loan.monthsInYear} months of the year (to December 31).`,
        `Interest per month = ${money(loanItem.loan.principal)} × ${loanItem.loan.ratePct}% × 1/12 = ${money(loanItem.loan.monthly)}.`,
        `Interest for the year = ${money(loanItem.loan.monthly)} × ${loanItem.loan.monthsInYear} months = ${money(loanItem.loan.yearInterest)}.`,
      ],
      mistake: `Using 12 months, or only the December amount. The loan did not exist before ${loanItem.loan.startText}, and months before December were adjusted earlier: the question asks for the whole year's total.`,
    },
    partE: {
      itemN: deprItem.n,
      answer: deprItem.depr.bookValue,
      working: [
        `Accumulated depreciation before December = ${money(deprItem.depr.accumBefore)}.`,
        `Add December's depreciation: ${money(deprItem.depr.accumBefore)} + ${money(deprItem.depr.monthly)} = ${money(deprItem.depr.accumBefore + deprItem.depr.monthly)}.`,
        `Book value = cost − accumulated depreciation = ${money(deprItem.depr.cost)} − ${money(deprItem.depr.accumBefore + deprItem.depr.monthly)} = ${money(deprItem.depr.bookValue)}.`,
      ],
      mistake: `Forgetting to add December's depreciation first. The question asks for the book value after the December adjustment.`,
    },
  };
}

export const TYPE_WHY = {
  'Accruing uncollected revenue': 'Earned already, but the money has not come in and nothing is recorded. Debit a receivable, credit revenue.',
  'Accruing unpaid expenses': 'Used already, but not paid and not recorded. Debit an expense, credit a payable.',
  'Converting assets to expenses': 'Paid or bought earlier and held as an asset; part has now been used up. Debit an expense, credit the asset (or its contra account).',
  'Converting liabilities to revenue': 'Cash was collected earlier and held as a liability; part has now been earned. Debit the liability, credit revenue.',
  'No adjusting entry required': 'No cash has moved and no service has been given. Nothing changes in the accounts.',
};


// The effects in plain words, one sentence per type, for the guided exam.
export const EFFECT_WHY = {
  'Accruing uncollected revenue': 'Revenue goes up, so net income goes up. The business is owed money, so a receivable (an asset) goes up. No debt changes, so liabilities do not move. Equity goes up because net income does.',
  'Accruing unpaid expenses': 'An expense goes up, so net income goes down. The business owes money, so a payable (a liability) goes up. No asset changes. Equity goes down because net income does.',
  'Converting assets to expenses': 'An expense goes up, so net income goes down. An asset is used up, so assets go down. No liability changes. Equity goes down because net income does.',
  'Converting liabilities to revenue': 'Revenue goes up, so net income goes up. A liability (money received in advance) shrinks, so liabilities go down. No asset changes, because the cash arrived earlier. Equity goes up because net income does.',
  'No adjusting entry required': 'Nothing is recorded, so nothing moves.',
};

// The decision test used to pick a type: ask what has happened to the cash and to the work.
export const TYPE_TEST = [
  { type: 'Accruing uncollected revenue', test: 'The work is done, the money has not arrived, and nothing is recorded.', shape: 'Debit a receivable, credit revenue', dealer: 'Assets go up (A, debit). Revenue goes up (R, credit).' },
  { type: 'Accruing unpaid expenses', test: 'The cost was used, it has not been paid, and nothing is recorded.', shape: 'Debit an expense, credit a payable', dealer: 'Expenses go up (E, debit). Liabilities go up (L, credit).' },
  { type: 'Converting assets to expenses', test: 'Something was paid for or owned earlier, and part of it has now been used up.', shape: 'Debit an expense, credit the asset', dealer: 'Expenses go up (E, debit). Assets go down (A, so credit).' },
  { type: 'Converting liabilities to revenue', test: 'Cash was received earlier, and part of the work has now been done.', shape: 'Debit the liability, credit revenue', dealer: 'Liabilities go down (L, so debit). Revenue goes up (R, credit).' },
  { type: 'No adjusting entry required', test: 'Only a promise has been made. No cash moved and no work was done.', shape: 'No entry', dealer: 'Nothing to debit or credit.' },
];

const BASE_ACCOUNTS = [
  'Accounts payable', 'Accounts receivable', 'Cash', 'Income tax expense', 'Income tax payable', 'Interest expense', 'Interest payable',
  'Interest receivable', 'Interest revenue', 'Notes payable', 'Notes receivable', 'Salaries expense', 'Salaries payable',
  'Accumulated depreciation - buildings', 'Buildings', 'Depreciation expense - buildings',
];

// ====================================================================================================== QUESTION 2
// `rows` are [label, units, cost per unit] for the beginning inventory and the purchases, oldest first.
function layersFrom(rows, endUnits, side) {
  // side 'oldest' = the layers that are left when the newest goods are sold first (LIFO).
  // side 'newest' = the layers that are left when the oldest goods are sold first (FIFO).
  const list = side === 'oldest' ? rows : [...rows].reverse();
  const out = [];
  let need = endUnits;
  for (const r of list) {
    if (need <= 0) break;
    const take = Math.min(need, r.units);
    out.push({ label: r.label, units: take, of: r.units, cost: r.cost, total: take * r.cost });
    need -= take;
  }
  return out;
}

function buildQ2(cfg) {
  const rows = cfg.rows.map(([label, units, cost]) => ({ label, units, cost, total: units * cost }));
  const units = rows.reduce((s, r) => s + r.units, 0);
  const available = rows.reduce((s, r) => s + r.total, 0);
  const sold = units - cfg.endUnits;
  const perUnit = available / units;
  const waEnd = cfg.endUnits * perUnit;
  const waCogs = available - waEnd;
  const lifoLayers = layersFrom(rows, cfg.endUnits, 'oldest');
  const fifoLayers = layersFrom(rows, cfg.endUnits, 'newest');
  const lifoEnd = lifoLayers.reduce((s, l) => s + l.total, 0);
  const fifoEnd = fifoLayers.reduce((s, l) => s + l.total, 0);
  const lifoCogs = available - lifoEnd;
  const fifoCogs = available - fifoEnd;
  const lifoHigher = lifoCogs < fifoCogs; // lower cost of goods sold means higher gross profit
  const higher = lifoHigher ? 'LIFO' : 'FIFO';
  const lower = lifoHigher ? 'FIFO' : 'LIFO';
  const layerText = (ls) => ls.map((l) => `${num(l.units)} units${l.units < l.of ? ` (of ${num(l.of)})` : ''} at ${money(l.cost)} = ${money(l.total)}`);
  return {
    n: 2,
    kind: 'inventory',
    title: cfg.company,
    intro: cfg.intro,
    rows,
    available: { units, total: available },
    endUnits: cfg.endUnits,
    sold,
    answers: {
      perUnit, waCogs, waEnd, lifoCogs, lifoEnd, fifoCogs, fifoEnd,
      gpDiff: Math.abs(lifoCogs - fifoCogs),
    },
    higher, lower,
    priceTrend: rows[rows.length - 1].cost < rows[0].cost ? 'falling' : 'rising',
    lifoLayers, fifoLayers,
    text: {
      available: [`Goods available for sale = beginning inventory + all purchases.`, `Units: ${rows.map((r) => num(r.units)).join(' + ')} = ${num(units)}.`, `Cost: ${rows.map((r) => money(r.total)).join(' + ')} = ${money(available)}.`],
      sold: [`Units sold = units available − units left at year end = ${num(units)} − ${num(cfg.endUnits)} = ${num(sold)}.`],
      wa: [
        `Weighted average cost per unit = goods available for sale ÷ units available = ${money(available)} ÷ ${num(units)} = ${money(perUnit)}.`,
        `Ending inventory = ${num(cfg.endUnits)} units × ${money(perUnit)} = ${money(waEnd)}.`,
        `Cost of goods sold = goods available − ending inventory = ${money(available)} − ${money(waEnd)} = ${money(waCogs)}.`,
      ],
      lifo: [
        `LIFO (last in, first out) assumes the newest goods are sold first, so the goods left at year end are the oldest ones.`,
        `Ending inventory, ${num(cfg.endUnits)} units from the oldest layers: ${layerText(lifoLayers).join('; ')}. Total ${money(lifoEnd)}.`,
        `Cost of goods sold = ${money(available)} − ${money(lifoEnd)} = ${money(lifoCogs)}.`,
      ],
      fifo: [
        `FIFO (first in, first out) assumes the oldest goods are sold first, so the goods left at year end are the newest ones.`,
        `Ending inventory, ${num(cfg.endUnits)} units from the newest layers: ${layerText(fifoLayers).join('; ')}. Total ${money(fifoEnd)}.`,
        `Cost of goods sold = ${money(available)} − ${money(fifoEnd)} = ${money(fifoCogs)}.`,
      ],
      gp: [
        `Gross profit = sales − cost of goods sold. Sales are identical, so the gross profit gap is just the gap in cost of goods sold.`,
        `${lifoHigher ? 'FIFO' : 'LIFO'} cost of goods sold ${money(lifoHigher ? fifoCogs : lifoCogs)} − ${lifoHigher ? 'LIFO' : 'FIFO'} cost of goods sold ${money(lifoHigher ? lifoCogs : fifoCogs)} = ${money(Math.abs(lifoCogs - fifoCogs))}.`,
        `Prices were ${rows[rows.length - 1].cost < rows[0].cost ? 'falling' : 'rising'}, so ${lifoHigher ? 'LIFO sells the newest, cheaper goods first and has the lower cost of goods sold' : 'FIFO sells the oldest, cheaper goods first and has the lower cost of goods sold'}. Lower cost of goods sold means higher gross profit.`,
      ],
    },
  };
}

// ====================================================================================================== QUESTION 3
export const Q3_ACCOUNTS = [
  'Accounts payable',
  'Additional paid-in capital - common stock',
  'Additional paid-in capital - preferred stock',
  'Cash',
  'Common stock',
  'Dividends',
  'Dividends payable',
  'Income summary',
  'Land',
  'Organization costs expense',
  'Preferred stock',
  'Retained earnings',
  'Treasury stock',
];
const ACC = {
  cs: 'Common stock', apic: 'Additional paid-in capital - common stock', pref: 'Preferred stock', apicP: 'Additional paid-in capital - preferred stock',
  cash: 'Cash', land: 'Land', org: 'Organization costs expense', div: 'Dividends', divPay: 'Dividends payable', is: 'Income summary', re: 'Retained earnings',
};
// Credits in one entry are listed alphabetically, as the question asks.
const sortCredits = (lines) => {
  const debits = lines.filter((l) => l.debit > 0);
  const credits = lines.filter((l) => l.credit > 0).sort((a, b) => a.account.localeCompare(b.account));
  return [...debits, ...credits];
};

function buildQ3(cfg) {
  const par = cfg.commonPar;
  const p = cfg.pref;
  const tx = [];
  let commonShares = 0;
  let apicCommon = 0;
  let aPref = 0;

  // 1. Common stock for cash
  {
    const { date, shares, price } = cfg.cashCommon;
    const cash = shares * price, stated = shares * par, prem = cash - stated;
    commonShares += shares; apicCommon += prem;
    tx.push({
      date,
      text: `Issued ${num(shares)} shares of common stock for cash at ${money(price)} per share.`,
      entries: sortCredits([dr(ACC.cash, cash), cr(ACC.cs, stated), cr(ACC.apic, prem)]),
      idea: `Cash comes in at the issue price. Common stock is only ever credited at par value; anything above par goes to additional paid-in capital.`,
      working: [`Cash = ${num(shares)} × ${money(price)} = ${money(cash)}.`, `Common stock (par) = ${num(shares)} × ${money(par)} = ${money(stated)}.`, `Additional paid-in capital = ${money(cash)} − ${money(stated)} = ${money(prem)}.`],
      mistake: `Crediting Common stock for the whole ${money(cash)}. Only par value goes there.`,
    });
  }
  // 2. Common stock for organizing services
  {
    const { date, shares, value } = cfg.services;
    const stated = shares * par, prem = value - stated;
    commonShares += shares; apicCommon += prem;
    tx.push({
      date,
      text: `Issued ${num(shares)} shares of common stock to a founder for services provided in organizing the corporation. The agreed value of the services was ${money(value)}.`,
      entries: sortCredits([dr(ACC.org, value), cr(ACC.cs, stated), cr(ACC.apic, prem)]),
      idea: `Organizing services are a cost of starting the company, so they are an expense, not an asset. The shares are paid for with services instead of cash, valued at the agreed amount. Par still goes to Common stock and the rest to additional paid-in capital.`,
      working: [`Value of the services = ${money(value)}, which is also the amount of the debit.`, `Common stock (par) = ${num(shares)} × ${money(par)} = ${money(stated)}.`, `Additional paid-in capital = ${money(value)} − ${money(stated)} = ${money(prem)}.`],
      mistake: `Debiting Cash. No cash changed hands. The debit is Organization costs expense.`,
    });
  }
  // 3. Preferred stock for cash
  {
    const { date, shares, total } = cfg.prefIssue;
    const stated = shares * p.par, prem = total - stated;
    aPref += prem;
    tx.push({
      date,
      text: `Issued ${num(shares)} shares of preferred stock for ${money(total)} cash.`,
      entries: sortCredits([dr(ACC.cash, total), cr(ACC.pref, stated), ...(prem > 0 ? [cr(ACC.apicP, prem)] : [])]),
      idea: prem > 0
        ? `Preferred stock works like common stock: par value goes to Preferred stock and the amount above par goes to additional paid-in capital, preferred stock.`
        : `Compare the cash received with the par value of the shares. They are equal, so everything goes to Preferred stock and there is no additional paid-in capital.`,
      working: [`Par value of the shares = ${num(shares)} × ${money(p.par)} = ${money(stated)}.`, prem > 0 ? `Additional paid-in capital - preferred = ${money(total)} − ${money(stated)} = ${money(prem)}.` : `Cash received ${money(total)} = par value ${money(stated)}, so there is no premium.`],
      mistake: prem > 0 ? `Putting the premium in the common stock APIC account. Each class of stock has its own.` : `Inventing a premium. Check the arithmetic first: shares × par = ${money(stated)} equals the cash.`,
    });
  }
  // 4. Land for shares
  {
    const { date, shares, price } = cfg.land;
    const value = shares * price, stated = shares * par, prem = value - stated;
    commonShares += shares; apicCommon += prem;
    tx.push({
      date,
      text: `Acquired land for a new office in exchange for ${num(shares)} shares of common stock. The directors valued the shares at ${money(price)} each for this transaction.`,
      entries: sortCredits([dr(ACC.land, value), cr(ACC.cs, stated), cr(ACC.apic, prem)]),
      idea: `The land is recorded at the value of what was given up, which is the shares at the directors' value. Again par goes to Common stock and the rest to additional paid-in capital.`,
      working: [`Value of the land = ${num(shares)} × ${money(price)} = ${money(value)}.`, `Common stock (par) = ${num(shares)} × ${money(par)} = ${money(stated)}.`, `Additional paid-in capital = ${money(value)} − ${money(stated)} = ${money(prem)}.`],
      mistake: `Using par value for the land. The land is recorded at the value of the shares given, not at par.`,
    });
  }
  // 5. Dividend
  const perShare = (p.par * p.ratePct) / 100;
  const dividend = perShare * cfg.prefIssue.shares;
  if (cfg.dividend.mode === 'paid') {
    tx.push({
      date: cfg.dividend.date,
      text: `Declared and immediately paid the first annual cash dividend of $${perShare.toFixed(2)} per preferred share. The company records dividends in the Dividends account.`,
      entries: [dr(ACC.div, dividend), cr(ACC.cash, dividend)],
      idea: `Declaring and paying at once needs only one entry. Dividends is a temporary account that is closed to Retained earnings at year end.`,
      working: [`Dividend = ${num(cfg.prefIssue.shares)} preferred shares × $${perShare.toFixed(2)} = ${money(dividend)}.`, `The $${perShare.toFixed(2)} is the ${p.ratePct}% rate × ${money(p.par)} par value, which is a useful check.`],
      mistake: `Paying the dividend on common shares. The dividend is only on the preferred shares.`,
    });
  } else {
    tx.push({
      date: cfg.dividend.date,
      text: `Declared the first annual cash dividend of $${perShare.toFixed(2)} per preferred share. The company records dividends in the Dividends account.`,
      entries: [dr(ACC.div, dividend), cr(ACC.divPay, dividend)],
      idea: `On the declaration date the company takes on a legal obligation to pay, so it records a liability, Dividends payable. No cash moves yet.`,
      working: [`Dividend = ${num(cfg.prefIssue.shares)} preferred shares × $${perShare.toFixed(2)} = ${money(dividend)}.`],
      mistake: `Crediting Cash on the declaration date. The cash only leaves when the dividend is paid.`,
    });
    tx.push({
      date: cfg.dividend.payDate,
      text: `Paid the cash dividend that was declared on ${cfg.dividend.date}.`,
      entries: [dr(ACC.divPay, dividend), cr(ACC.cash, dividend)],
      idea: `Paying settles the liability. Dividends payable goes down and Cash goes down. Dividends is not touched again.`,
      working: [`Pay the amount that was declared: ${money(dividend)}.`],
      mistake: `Debiting Dividends a second time. That would count the dividend twice.`,
    });
  }
  // 6. Net income (the closing entry is the question, the text is the setup)
  tx.push({
    date: 'December 31',
    text: `After the revenue and expense accounts were closed, Income Summary showed net income of ${money(cfg.netIncome)}.`,
    closeLabel: 'December 31 — close Income Summary',
    entries: [dr(ACC.is, cfg.netIncome), cr(ACC.re, cfg.netIncome)],
    idea: `Income Summary has a credit balance equal to net income. To close it, debit Income Summary and credit Retained earnings, so the profit becomes part of the stockholders' equity.`,
    working: [`Net income = ${money(cfg.netIncome)}.`],
    mistake: `Reversing the entry. Net income is a profit, so Retained earnings is credited (it increases).`,
  });
  tx.push({
    date: 'December 31',
    text: `The Dividends account is closed to Retained earnings.`,
    closeLabel: 'December 31 — close Dividends',
    entries: [dr(ACC.re, dividend), cr(ACC.div, dividend)],
    idea: `Dividends is a temporary account that has built up a debit balance. Closing it moves the dividends against Retained earnings, which reduces it.`,
    working: [`Dividends balance = ${money(dividend)}.`],
    mistake: `Closing Dividends through Income Summary. Dividends are not an expense, so they go straight to Retained earnings.`,
  });

  for (const t of tx) t.dealer = dealer(t.entries);

  const prefStock = cfg.prefIssue.shares * p.par;
  const commonStock = commonShares * par;
  const totalPaidIn = prefStock + aPref + commonStock + apicCommon;
  const retained = cfg.netIncome - dividend;
  return {
    n: 3,
    kind: 'equity',
    title: cfg.company,
    intro: cfg.intro,
    accounts: Q3_ACCOUNTS,
    transactions: tx,
    shareTable: {
      preferred: { par: p.par, authorized: p.authorized, issued: cfg.prefIssue.shares },
      common: { par, authorized: cfg.commonAuthorized, issued: commonShares },
    },
    prefLabel: `${p.ratePct}% cumulative preferred stock`,
    hasPrefPremium: aPref > 0,
    equity: { prefStock, commonStock, apicCommon, apicPref: aPref, totalPaidIn, retained, total: totalPaidIn + retained, dividend },
    prefRatePct: p.ratePct,
    steps: {
      shares: [
        `Preferred: ${num(cfg.prefIssue.shares)} shares issued, one issue only. Par ${money(p.par)}, ${num(p.authorized)} authorized (from the charter).`,
        `Common: ${[cfg.cashCommon.shares, cfg.services.shares, cfg.land.shares].map(num).join(' + ')} = ${num(commonShares)} shares issued. Par ${money(par)}, ${num(cfg.commonAuthorized)} authorized.`,
        `Authorized shares come from the charter and never change with issuing. Issued and outstanding are the same here because nothing was bought back (no treasury stock).`,
      ],
      equity: [
        `Preferred stock = ${num(cfg.prefIssue.shares)} × ${money(p.par)} = ${money(prefStock)}.`,
        `Common stock = ${num(commonShares)} × ${money(par)} = ${money(commonStock)}.`,
        `Additional paid-in capital - common = the premiums from the three common stock transactions = ${money(apicCommon)}.`,
        ...(aPref > 0 ? [`Additional paid-in capital - preferred = ${money(aPref)}.`] : []),
        `Total paid-in capital = ${money(totalPaidIn)}.`,
        `Retained earnings = net income − dividends = ${money(cfg.netIncome)} − ${money(dividend)} = ${money(retained)}. It starts from zero because the company is new.`,
        `Total stockholders' equity = ${money(totalPaidIn)} + ${money(retained)} = ${money(totalPaidIn + retained)}.`,
      ],
    },
  };
}

// ====================================================================================================== QUESTION 4
// The statement of cash flows, indirect method. Every answer is worked out from the facts, never typed in.
export const CF_CLASSES = ['Operating', 'Investing', 'Financing', 'Noncash'];
export const CF_CLASS_LABEL = {
  Operating: 'Operating',
  Investing: 'Investing',
  Financing: 'Financing',
  Noncash: 'Noncash (left out of the statement)',
};
export const CF_CLASS_MEANING = {
  Operating: 'The day-to-day business: cash from customers, cash paid to staff, suppliers and tax. Anything that goes through net income.',
  Investing: 'Buying and selling long-lived assets such as equipment, land and buildings.',
  Financing: 'Money between the business and its lenders and owners: borrowing, repaying principal, issuing stock and paying dividends.',
  Noncash: 'A purchase paid for with debt or shares instead of cash, such as equipment bought by signing a note with the seller. No cash moves, so it stays out of the three sections.',
};
const CF_ITEMS = {
  customers: ['Cash received from customers for services', 'Operating', 'Cash from customers for the work the business does is the heart of operating activities.'],
  opex: ['Cash paid for operating expenses', 'Operating', 'Paying the day-to-day costs of running the business is operating.'],
  taxes: ['Cash paid for income taxes', 'Operating', 'Income tax is an expense in net income, so the cash that pays it is operating.'],
  buyEquip: ['Purchase of equipment for cash', 'Investing', 'Buying a long-lived asset is investing.'],
  sale: ['Proceeds from the sale of equipment', 'Investing', 'Selling a long-lived asset is investing, even when the sale makes a gain or a loss.'],
  note: ['Proceeds from the long-term note payable', 'Financing', 'Borrowing money is financing.'],
  stock: ['Proceeds from issuing common stock', 'Financing', 'Money from owners is financing.'],
  repay: ['Repayment of bank loan principal', 'Financing', 'Repaying borrowed money is financing.'],
  dividends: ['Cash dividends paid', 'Financing', 'Paying owners a share of profit is financing. Dividends are not an expense.'],
};
// What a change in a current item does to the cash picture, in plain words.
const WC = {
  ar: { label: 'accounts receivable', asset: true },
  prepaid: { label: 'prepaid operating expenses', asset: true },
  ap: { label: 'accounts payable', asset: false },
  inventory: { label: 'inventory', asset: true },
  accrued: { label: 'accrued liabilities for operating expenses', asset: false },
};
const WC_WHY = {
  'ar:increase': 'Sales on credit are already in net income, but the cash has not come in yet. Subtract.',
  'ar:decrease': 'Customers paid what they owed from earlier, so cash is higher than revenue. Add.',
  'prepaid:increase': 'More cash went out for prepayments than was expensed this year. Subtract.',
  'prepaid:decrease': 'Some prepaid costs were used up and expensed without any cash leaving this year. Add.',
  'ap:increase': 'Costs were recorded but not yet paid, so less cash left than the expense. Add.',
  'ap:decrease': 'More was paid to suppliers than was expensed, so more cash left. Subtract.',
  'inventory:increase': 'More was spent on inventory than went out through cost of goods sold, so more cash left. Subtract.',
  'inventory:decrease': 'Less was spent on inventory than went out through cost of goods sold, so less cash left. Add.',
  'accrued:increase': 'Expenses were recorded but not yet paid. Add.',
  'accrued:decrease': 'More was paid than was expensed this year, because earlier accruals were paid off. Subtract.',
};
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const plusMinus = (terms) => terms.map(([sign, n], i) => (i === 0 ? `${sign < 0 ? '−' : ''}${num(n)}` : `${sign < 0 ? '−' : '+'} ${num(n)}`)).join(' ');

function buildQ4(cfg) {
  const loss = cfg.sale.bookValue - cfg.sale.proceeds; // positive: a loss, negative: a gain
  const gl = loss >= 0
    ? { label: 'Loss on sale of equipment', answer: 'Add', amount: loss, why: 'The sale lost money on paper, which lowered net income, but a loss is not a cash outflow. The cash from the sale is counted in investing. So add the loss back.' }
    : { label: 'Gain on sale of equipment', answer: 'Subtract', amount: -loss, why: 'The sale made a gain on paper, which raised net income, but the whole cash from the sale is counted in investing. Leaving the gain in operating would count it twice. So subtract the gain.' };
  const rows = [
    { label: 'Depreciation expense', answer: 'Add', amount: cfg.depreciation, why: 'Depreciation is an expense that lowered net income but used no cash. So add it back.' },
    { label: gl.label, answer: gl.answer, amount: gl.amount, why: gl.why },
    ...cfg.changes.map(([kind, dir, amount]) => {
      const w = WC[kind];
      const add = w.asset ? dir === 'decrease' : dir === 'increase';
      return { label: `${cap(dir)} in ${w.label}`, answer: add ? 'Add' : 'Subtract', amount, why: WC_WHY[`${kind}:${dir}`] };
    }),
  ].map((r, i) => ({ ...r, n: i + 1 }));
  const terms = rows.map((r) => [r.answer === 'Add' ? 1 : -1, r.amount]);
  const operating = cfg.netIncome + terms.reduce((s, [sg, a]) => s + sg * a, 0);
  const note = cfg.note || 0;
  const stock = cfg.stock || 0;
  const investing = -cfg.buyEquip + cfg.sale.proceeds;
  const financing = note + stock - cfg.repay - cfg.dividends;
  const change = operating + investing + financing;
  const endCash = cfg.beginningCash + change;

  const factsOther = [
    `Bought new equipment for ${money(cfg.buyEquip)} cash.`,
    ...(note ? [`Received ${money(note)} by signing a long-term note payable.`] : []),
    `Repaid ${money(cfg.repay)} of principal on an older bank loan.`,
    ...(stock ? [`Issued common stock for ${money(stock)} cash.`] : []),
    `Paid cash dividends of ${money(cfg.dividends)}.`,
  ];
  const facts = [
    { title: 'Income and the equipment sale', lines: [`Net income was ${money(cfg.netIncome)}. Depreciation expense was ${money(cfg.depreciation)}.`, `Equipment with a book value of ${money(cfg.sale.bookValue)} was sold for ${money(cfg.sale.proceeds)} cash.`] },
    { title: 'Changes in current items during the year', lines: cfg.changes.map(([kind, dir, amount]) => `${cap(WC[kind].label)} ${dir === 'increase' ? 'increased' : 'decreased'} by ${money(amount)}.`) },
    { title: 'Other cash transactions', lines: factsOther },
    { title: 'Noncash event and opening cash', lines: [`${cfg.noncash.sentence} No cash was involved.`, `Cash at January 1, 2026 was ${money(cfg.beginningCash)}.`] },
  ];
  const classify = cfg.classify.map((key, i) => {
    const [text, answer, why] = key === 'noncash'
      ? [cfg.noncash.label, 'Noncash', 'The purchase was paid for with debt, not cash, so no cash moved. It is left out of the three sections of the statement.']
      : CF_ITEMS[key];
    return { n: i + 1, key, text, answer, why };
  });

  const opLines = [
    `Start with net income: ${money(cfg.netIncome)}.`,
    ...rows.map((r) => `${r.answer === 'Add' ? 'Add' : 'Subtract'} ${r.label.toLowerCase()}: ${money(r.amount)}.`),
    `Net cash from operating activities = ${plusMinus([[1, cfg.netIncome], ...terms])} = ${money(operating)}.`,
  ];
  const invLines = [
    `Purchase of equipment: ${money(cfg.buyEquip)} of cash went out, so it is −${money(cfg.buyEquip)}.`,
    `Proceeds from the sale of equipment: ${money(cfg.sale.proceeds)} came in. Use the cash received, not the book value.`,
    `Net cash from investing activities = −${num(cfg.buyEquip)} + ${num(cfg.sale.proceeds)} = ${money(investing)}.`,
  ];
  const finTerms = [...(note ? [[1, note]] : []), ...(stock ? [[1, stock]] : []), [-1, cfg.repay], [-1, cfg.dividends]];
  const finLines = [
    ...(note ? [`Note payable: +${money(note)}.`] : []),
    ...(stock ? [`Common stock issued for cash: +${money(stock)}.`] : []),
    `Loan principal repaid: −${money(cfg.repay)}.`,
    `Dividends paid: −${money(cfg.dividends)}.`,
    `Net cash from financing activities = ${plusMinus(finTerms)} = ${money(financing)}.`,
    `The ${cfg.noncash.short} is not in this total because no cash moved.`,
  ];
  const cashLines = [
    `Net change in cash = ${num(operating)} ${investing < 0 ? '−' : '+'} ${num(Math.abs(investing))} ${financing < 0 ? '−' : '+'} ${num(Math.abs(financing))} = ${money(change)}.`,
    `Cash at December 31, 2026 = ${money(cfg.beginningCash)} ${change < 0 ? '−' : '+'} ${money(Math.abs(change))} = ${money(endCash)}.`,
  ];
  return {
    n: 4,
    kind: 'cashflow',
    title: cfg.company,
    intro: cfg.intro,
    facts,
    classify,
    adjustments: rows,
    glBox: { label: gl.label, answer: gl.amount, working: [loss >= 0 ? `Loss = book value − cash received = ${money(cfg.sale.bookValue)} − ${money(cfg.sale.proceeds)} = ${money(gl.amount)}.` : `Gain = cash received − book value = ${money(cfg.sale.proceeds)} − ${money(cfg.sale.bookValue)} = ${money(gl.amount)}.`] },
    netIncome: cfg.netIncome,
    beginningCash: cfg.beginningCash,
    answers: { gl: gl.amount, op: operating, inv: investing, fin: financing, cash: endCash, change },
    text: { operating: opLines, investing: invLines, financing: finLines, cash: cashLines },
  };
}

// ====================================================================================================== QUESTION 5
// Effects of events on revenue, expenses, net income, assets, liabilities and owners' equity.
// Each event is written as the accounts it moves. The six effects (and the totals) are worked out from those moves,
// so they always agree with the accounting equation.
const KINDWORD = { asset: 'an asset', liability: 'a liability', revenue: 'revenue', expense: 'an expense', stock: 'owners’ equity (paid-in)', dividend: 'owners’ equity (it reduces retained earnings)' };
const sg = (x) => (x > 0 ? 'I' : x < 0 ? 'D' : 'NE');
const E5 = {
  advanceReceipt: ({ amount, who, what }) => ({
    text: `Received ${money(amount)} cash from ${who} in advance for ${what}.`,
    acct: [['Cash', 'asset', amount], ['Unearned revenue', 'liability', amount]],
    idea: 'Cash comes in, but the service has not been given yet. The business owes that service, so the other side is a liability (unearned revenue), not revenue.',
    mistake: 'Calling it revenue. Revenue is recognized only when the service is delivered.',
  }),
  earnAdvance: ({ amount, lead }) => ({
    text: `${lead} ${money(amount)} of the cash received in advance earlier in the year is now earned.`,
    acct: [['Unearned revenue', 'liability', -amount], ['Service revenue', 'revenue', amount]],
    idea: 'The cash was collected earlier and held as a liability. Giving the service turns part of that liability into revenue. No cash moves today.',
    mistake: 'Adding to assets. The cash arrived earlier, so assets do not change today.',
  }),
  buyOnNote: ({ cost, down, asset }) => ({
    text: `Bought ${asset} for ${money(cost)}, paying ${money(down)} cash and signing a note payable for the rest.`,
    acct: [[cap(asset.replace(/^an? /, '')), 'asset', cost], ['Cash', 'asset', -down], ['Notes payable', 'liability', cost - down]],
    idea: `The new asset is worth ${money(cost)}, but ${money(down)} of cash went out, so assets rise by the difference. The business now owes the rest, so liabilities rise by the same amount.`,
    mistake: `Counting only the ${money(down)} of cash. The note is a new liability and the whole asset is on the books.`,
  }),
  prepaid: ({ amount, desc, name }) => ({
    text: `Paid ${money(amount)} cash for ${desc}.`,
    acct: [[name || 'Prepaid insurance', 'asset', amount], ['Cash', 'asset', -amount]],
    idea: 'Cash goes down and a prepaid asset goes up by the same amount. The mix of assets changes, but the total does not. Nothing is an expense yet, because no time has passed.',
    mistake: 'Treating the payment as an expense. A prepayment becomes an expense only as the months pass.',
  }),
  accruedBill: ({ amount, what }) => ({
    text: `Received the December ${what} bill of ${money(amount)}. It is payable in January.`,
    acct: [[`${cap(what)} expense`, 'expense', amount], ['Accounts payable', 'liability', amount]],
    idea: 'The cost belongs to December because that is when it was used. It has not been paid, so the other side is a payable. Net income and equity go down, and assets do not change.',
    mistake: 'Waiting for the payment. The expense is recorded in December even though the cash leaves in January.',
  }),
  collectReceivable: ({ amount, month }) => ({
    text: `Collected ${money(amount)} cash from a customer for services billed in ${month}.`,
    acct: [['Cash', 'asset', amount], ['Accounts receivable', 'asset', -amount]],
    idea: `The revenue was recorded when the service was billed in ${month}. Collecting the cash only swaps one asset (a receivable) for another (cash). Nothing else changes.`,
    mistake: 'Recording revenue again. The revenue was already counted when the customer was billed.',
  }),
  dividendPaid: ({ amount }) => ({
    text: `Declared and paid a cash dividend of ${money(amount)}.`,
    acct: [['Cash', 'asset', -amount], ['Dividends', 'dividend', amount]],
    idea: 'Cash goes out, and owners’ equity goes down because dividends reduce retained earnings. A dividend is a share-out of profit, not an expense, so net income does not change.',
    mistake: 'Treating the dividend as an expense. It never touches the income statement.',
  }),
  depreciation: ({ amount, what }) => ({
    text: `Recorded ${money(amount)} of depreciation on ${what}.`,
    acct: [['Depreciation expense', 'expense', amount], ['Accumulated depreciation', 'asset', -amount]],
    idea: 'Depreciation is an expense, so net income and equity go down. The other side is accumulated depreciation, which lowers the book value of the assets. No cash moves, but total assets still fall.',
    mistake: 'Saying there is no effect on assets because no cash moved. Accumulated depreciation lowers the assets.',
  }),
  payWages: ({ amount, month }) => ({
    text: `Paid ${money(amount)} cash for wages earned in ${month} and already recorded as salaries payable.`,
    acct: [['Cash', 'asset', -amount], ['Salaries payable', 'liability', -amount]],
    idea: `The expense was recorded in ${month}, when the wages were earned. Paying now only settles the liability, so cash and the liability both go down.`,
    mistake: 'Recording an expense again. The expense was recorded earlier, so net income does not change today.',
  }),
  stockIssue: ({ amount, shares }) => ({
    text: `Issued ${num(shares)} shares of common stock for ${money(amount)} cash.`,
    acct: [['Cash', 'asset', amount], ['Common stock and paid-in capital', 'stock', amount]],
    idea: 'Cash comes in from the owners, and owners’ equity goes up by the same amount. This is not revenue, because the owners are putting money in, not buying a service.',
    mistake: 'Calling the cash revenue. Money from owners is equity, not income.',
  }),
  suppliesOnAccount: ({ amount }) => ({
    text: `Purchased ${money(amount)} of supplies on account.`,
    acct: [['Supplies', 'asset', amount], ['Accounts payable', 'liability', amount]],
    idea: 'Supplies are an asset until they are used, so assets go up. The business has not paid, so a payable (a liability) goes up too. No expense yet.',
    mistake: 'Recording supplies expense. Supplies become an expense only when they are used.',
  }),
  paySupplier: ({ amount, month }) => ({
    text: `Paid ${money(amount)} cash on the accounts payable for supplies purchased in ${month}.`,
    acct: [['Cash', 'asset', -amount], ['Accounts payable', 'liability', -amount]],
    idea: 'Paying a bill that is already recorded lowers cash and lowers the payable. The supplies were recorded when they were bought, so no expense is recorded today.',
    mistake: 'Recording an expense. The purchase was recorded earlier, and supplies are an expense only when used.',
  }),
  serviceOnAccount: ({ amount }) => ({
    text: `Provided ${money(amount)} of services to customers on account.`,
    acct: [['Accounts receivable', 'asset', amount], ['Service revenue', 'revenue', amount]],
    idea: 'The service was delivered, so the revenue is earned now, even though the customers have not paid. The business is owed money, so a receivable (an asset) goes up.',
    mistake: 'Waiting for the cash. Revenue is recorded when it is earned.',
  }),
  cashService: ({ amount }) => ({
    text: `Provided ${money(amount)} of services for cash.`,
    acct: [['Cash', 'asset', amount], ['Service revenue', 'revenue', amount]],
    idea: 'The service was delivered and paid for at once. Cash goes up, and revenue goes up, so net income and equity go up.',
    mistake: 'Forgetting that revenue raises owners’ equity as well as net income.',
  }),
  borrow: ({ amount }) => ({
    text: `Borrowed ${money(amount)} from a bank by signing a long-term note payable.`,
    acct: [['Cash', 'asset', amount], ['Notes payable', 'liability', amount]],
    idea: 'Cash comes in and the business owes the bank, so assets and liabilities both go up. Borrowing is not revenue.',
    mistake: 'Calling borrowed money revenue. It must be paid back, so it is a liability.',
  }),
  repayLoan: ({ amount }) => ({
    text: `Repaid ${money(amount)} of the principal on the bank loan.`,
    acct: [['Cash', 'asset', -amount], ['Notes payable', 'liability', -amount]],
    idea: 'Paying back principal lowers cash and lowers the loan. It is not an expense. Only the interest on a loan is an expense.',
    mistake: 'Recording the repayment as an expense.',
  }),
  interestAccrued: ({ amount }) => ({
    text: `Interest of ${money(amount)} on the bank loan has built up but has not been paid or recorded.`,
    acct: [['Interest expense', 'expense', amount], ['Interest payable', 'liability', amount]],
    idea: 'Interest is a cost of December even though it has not been paid. Record the expense and the payable. Net income and equity go down, and assets do not change.',
    mistake: 'Waiting until the cash is paid. The expense belongs to the month it was incurred.',
  }),
  equipmentCash: ({ amount }) => ({
    text: `Bought equipment for ${money(amount)} cash.`,
    acct: [['Equipment', 'asset', amount], ['Cash', 'asset', -amount]],
    idea: 'One asset (cash) is swapped for another (equipment) of the same amount. Total assets do not change, and nothing else is touched.',
    mistake: 'Recording an expense. Buying equipment is not an expense, because the equipment will be used for years.',
  }),
  incomeTaxAccrued: ({ amount }) => ({
    text: `Recorded income tax expense of ${money(amount)}, payable in January.`,
    acct: [['Income tax expense', 'expense', amount], ['Income tax payable', 'liability', amount]],
    idea: 'Tax on December’s profit is an expense of December. It has not been paid yet, so a payable goes up. Net income and equity go down, and assets do not change.',
    mistake: 'Reducing cash. The payment is in January.',
  }),
  suppliesUsed: ({ amount }) => ({
    text: `A count shows that ${money(amount)} of supplies were used during December.`,
    acct: [['Supplies expense', 'expense', amount], ['Supplies', 'asset', -amount]],
    idea: 'Used supplies are an expense. The supplies asset goes down by the same amount. Net income and equity go down, and so do assets.',
    mistake: 'Recording a payable. The supplies were already on the books, so nothing is owed because of the use.',
  }),
};

function buildQ5(cfg) {
  const events = cfg.events.map(([key, p], i) => {
    const t = E5[key](p);
    const d = { assets: 0, liab: 0, rev: 0, exp: 0, stock: 0, div: 0 };
    for (const [, kind, v] of t.acct) {
      if (kind === 'asset') d.assets += v;
      else if (kind === 'liability') d.liab += v;
      else if (kind === 'revenue') d.rev += v;
      else if (kind === 'expense') d.exp += v;
      else if (kind === 'stock') d.stock += v;
      else d.div += v;
    }
    const ni = d.rev - d.exp;
    const eqDelta = ni + d.stock - d.div;
    const effects = { rev: sg(d.rev), exp: sg(d.exp), ni: sg(ni), assets: sg(d.assets), liab: sg(d.liab), eq: sg(eqDelta) };
    const working = [
      ...t.acct.map(([name, kind, v]) => `${name} (${KINDWORD[kind]}) ${v > 0 ? 'goes up' : 'goes down'} by ${money(Math.abs(v))}.`),
      ...(d.assets === 0 && d.liab === 0 && ni === 0 && eqDelta === 0 ? ['The two sides cancel, so every total is unchanged.'] : []),
    ];
    return { n: i + 1, key, text: t.text, idea: t.idea, mistake: t.mistake, working, d, ni, eqDelta, effects };
  });
  const tot = events.reduce((s, e) => ({ ni: s.ni + e.ni, liab: s.liab + e.d.liab, eq: s.eq + e.eqDelta, assets: s.assets + e.d.assets }), { ni: 0, liab: 0, eq: 0, assets: 0 });
  const nums = (f) => events.filter((e) => f(e) !== 0).map((e) => `${f(e) > 0 ? '+' : '−'}${num(Math.abs(f(e)))} (event ${e.n})`);
  return {
    n: 5,
    kind: 'effects',
    title: cfg.company,
    intro: cfg.intro,
    events,
    totals: tot,
    text: {
      ni: [`Only events that change revenue or expenses move net income: ${nums((e) => e.ni).join(', ') || 'none'}.`, `Change in net income = ${money(tot.ni)}.`],
      liab: [`Liabilities move in: ${nums((e) => e.d.liab).join(', ')}.`, `Change in liabilities = ${money(tot.liab)}.`],
      eq: [`Owners’ equity = net income change + stock issued − dividends = ${money(tot.ni)}${events.some((e) => e.d.stock) ? ` + ${money(events.reduce((s, e) => s + e.d.stock, 0))}` : ''} − ${money(events.reduce((s, e) => s + e.d.div, 0))} = ${money(tot.eq)}.`],
      assets: [`Assets move in: ${nums((e) => e.d.assets).join(', ')}.`, `Change in total assets = ${money(tot.assets)}.`, `Check with the accounting equation: liabilities ${money(tot.liab)} + owners’ equity ${money(tot.eq)} = ${money(tot.liab + tot.eq)}, which equals the change in assets.`],
    },
  };
}

// ====================================================================================================== QUESTION 6
// Chapter 4: completing the accounting cycle. An adjusted trial balance is closed, then the post-closing balances are read.
// group: asset, contra (a contra-asset), liability, capital, retained, dividends, revenue, expense.
const TEMPORARY = ['revenue', 'expense', 'dividends'];
export const TP_LABEL = { T: 'T: temporary', P: 'P: permanent' };
const byName = (a, b) => a.account.localeCompare(b.account);

function buildQ6(cfg) {
  const acc = cfg.accounts;
  const sum = (f) => acc.filter(f).reduce((s, a) => s + a.amount, 0);
  const rev = acc.filter((a) => a.group === 'revenue');
  const exp = acc.filter((a) => a.group === 'expense');
  const totalRev = sum((a) => a.group === 'revenue');
  const totalExp = sum((a) => a.group === 'expense');
  const ni = totalRev - totalExp;
  const div = acc.find((a) => a.group === 'dividends').amount;
  const reBefore = acc.find((a) => a.group === 'retained').amount;
  const reAfter = reBefore + ni - div;
  const postDebits = sum((a) => a.group === 'asset');
  const currentAssets = sum((a) => a.group === 'asset' && a.current);
  const currentLiab = sum((a) => a.group === 'liability' && a.current);
  const totalDebits = acc.filter((a) => a.side === 'Dr').reduce((s, a) => s + a.amount, 0);
  const totalCredits = acc.filter((a) => a.side === 'Cr').reduce((s, a) => s + a.amount, 0);
  const IS = 'Income summary';
  const RE = 'Retained earnings';
  const D = 'Dividends';

  const revEntry = [...rev.map((a) => ({ account: a.name, amount: a.amount })).sort((a, b) => a.account.localeCompare(b.account)).map((a) => dr(a.account, a.amount)), cr(IS, totalRev)];
  const expEntry = [dr(IS, totalExp), ...exp.map((a) => ({ account: a.name, amount: a.amount })).sort(byName).map((a) => cr(a.account, a.amount))];
  const closing = [
    {
      label: 'December 31 — close the revenue accounts',
      short: 'Close the revenue accounts to Income summary',
      entries: revEntry,
      idea: 'Revenue accounts have credit balances. To bring each one to zero, debit it. The total goes to Income summary as a credit, a holding account where the year’s profit is worked out.',
      working: [...rev.map((a) => `${a.name}: ${money(a.amount)}.`), `Total revenue = ${money(totalRev)}, credited to Income summary.`],
      mistake: 'Crediting the revenue accounts. Their balance is already a credit, so closing them takes a debit.',
      dealer: [...rev.map((a) => `${a.name} is revenue (the R in LER) with a credit balance. A debit brings it to zero. So: Debit.`), 'Income summary is a temporary holding account. Total revenue is moved into it as a credit. So: Credit.'],
    },
    {
      label: 'December 31 — close the expense accounts',
      short: 'Close the expense accounts to Income summary',
      entries: expEntry,
      idea: 'Expense accounts have debit balances. To bring each one to zero, credit it. The total goes to Income summary as a debit.',
      working: [...exp.map((a) => `${a.name}: ${money(a.amount)}.`), `Total expenses = ${money(totalExp)}, debited to Income summary.`],
      mistake: 'Leaving the debit to Income summary out of the entry. Every entry must balance.',
      dealer: ['Income summary is a temporary holding account. Total expenses are moved into it as a debit. So: Debit.', ...exp.map((a) => `${a.name} is an expense (the E in DEA) with a debit balance. A credit brings it to zero. So: Credit.`)],
    },
    {
      label: 'December 31 — close Income summary',
      short: 'Close Income summary to Retained earnings',
      entries: [dr(IS, ni), cr(RE, ni)],
      idea: `After the first two entries, Income summary has a credit balance equal to net income (${money(totalRev)} − ${money(totalExp)}). Debit it to clear it, and credit Retained earnings so the profit becomes part of equity.`,
      working: [`Net income = total revenue − total expenses = ${money(totalRev)} − ${money(totalExp)} = ${money(ni)}.`],
      mistake: 'Reversing the entry. A profit increases Retained earnings, so Retained earnings is credited.',
      dealer: ['Income summary has a credit balance equal to net income. A debit clears it to zero. So: Debit.', 'Retained earnings is equity (the E in LER). A profit increases it, and an increase uses the credit side. So: Credit.'],
    },
    {
      label: 'December 31 — close Dividends',
      short: 'Close Dividends to Retained earnings',
      entries: [dr(RE, div), cr(D, div)],
      idea: 'Dividends is a temporary account with a debit balance. Dividends are not an expense, so they skip Income summary and are closed straight against Retained earnings, which reduces it.',
      working: [`Dividends balance = ${money(div)}.`],
      mistake: 'Closing Dividends through Income summary. That would turn a share-out of profit into an expense.',
      dealer: ['Retained earnings is equity (the E in LER). Dividends reduce it, and a decrease uses the opposite side. So: Debit.', 'Dividends is the D in DEA, with a debit balance. A credit brings it to zero. So: Credit.'],
    },
  ].map((e) => ({ ...e, rows: Math.max(e.entries.length, 3) }));

  const accountList = [...new Set([...acc.map((a) => a.name), IS])].sort((a, b) => a.localeCompare(b));
  const classify = cfg.classify.map((name, i) => {
    const a = acc.find((x) => x.name === name);
    const temporary = name === IS || (a && TEMPORARY.includes(a.group));
    let why;
    if (name === IS) why = 'Income summary is only a holding account used while closing. It is cleared to zero in the same process, so it is temporary.';
    else if (a.group === 'revenue') why = 'Revenue measures one period, so it starts again at zero each year. Temporary.';
    else if (a.group === 'expense') why = 'An expense measures one period, so it starts again at zero each year. Temporary.';
    else if (a.group === 'dividends') why = 'Dividends measure one period’s share-out, so the account is closed each year. Temporary.';
    else if (a.group === 'retained') why = 'Retained earnings is an equity balance that carries forward, so it is permanent. It receives the closed profit and dividends.';
    else if (a.group === 'contra') why = 'It is a balance sheet account that carries forward with the asset it sits against. Permanent.';
    else why = 'It is a balance sheet account. Its balance carries into next year. Permanent.';
    return { n: i + 1, name, answer: temporary ? 'T' : 'P', why };
  });

  return {
    n: 6,
    kind: 'closing',
    title: cfg.company,
    intro: cfg.intro,
    tb: acc.map((a) => ({ name: a.name, debit: a.side === 'Dr' ? a.amount : 0, credit: a.side === 'Cr' ? a.amount : 0 })),
    totals: { debits: totalDebits, credits: totalCredits },
    accountList,
    classify,
    closing,
    answers: { is: ni, re: reAfter, pc: postDebits, wc: currentAssets - currentLiab },
    figures: { totalRev, totalExp, ni, div, reBefore, reAfter, postDebits, currentAssets, currentLiab },
    text: {
      is: [`Revenue closed into Income summary: ${money(totalRev)} credit.`, `Expenses closed into Income summary: ${money(totalExp)} debit.`, `Balance left in Income summary = ${money(totalRev)} − ${money(totalExp)} = ${money(ni)} credit. This is net income.`],
      re: [`Retained earnings before closing (January 1): ${money(reBefore)}.`, `Add net income: ${money(ni)}. Subtract dividends: ${money(div)}.`, `Retained earnings after closing = ${num(reBefore)} + ${num(ni)} − ${num(div)} = ${money(reAfter)}.`],
      pc: [`After closing, only balance sheet accounts are left. The debit balances are the assets (cost, not net of the contra account): ${acc.filter((a) => a.group === 'asset').map((a) => `${a.name} ${num(a.amount)}`).join(', ')}.`, `Total debits = ${acc.filter((a) => a.group === 'asset').map((a) => num(a.amount)).join(' + ')} = ${money(postDebits)}.`, `Check: the credits are ${acc.filter((a) => ['contra', 'liability', 'capital'].includes(a.group)).map((a) => num(a.amount)).join(' + ')} + retained earnings ${num(reAfter)} = ${money(postDebits)}, so the post-closing trial balance balances.`],
      wc: [`Current assets: ${acc.filter((a) => a.group === 'asset' && a.current).map((a) => `${a.name} ${num(a.amount)}`).join(', ')} = ${money(currentAssets)}.`, `Current liabilities: ${acc.filter((a) => a.group === 'liability' && a.current).map((a) => `${a.name} ${num(a.amount)}`).join(', ')} = ${money(currentLiab)}.`, `Working capital = ${money(currentAssets)} − ${money(currentLiab)} = ${money(currentAssets - currentLiab)}. ${cfg.longTermNote}`],
    },
  };
}

// ====================================================================================================== THE VERSIONS
const RESORT = (biz, staff, rev, unearned, recv, guestsNow) => ({ biz, staff, rev, unearned, recv, guestsNow: guestsNow || `Guests still staying at the ${biz}` });

const VERSIONS = [
  // ---------------------------------------------------------------- A: the mock exam as given
  {
    id: 'A',
    label: 'Version A',
    subtitle: 'The mock exam as given',
    q1: {
      company: 'Maison Aurelle Resort',
      names: RESORT('resort', 'Resort employees', 'Guest revenue', 'Unearned guest revenue', 'Guest revenue receivable'),
      intro: [
        'Maison Aurelle Resort is a fictional luxury resort in Napa Valley, California. It prepares adjusting entries at the end of every month. All necessary adjustments through November 30, 2026, have already been posted. Most guests pay on departure. Prepare the December 31, 2026 adjustments using the information below. All amounts are in U.S. dollars.',
      ],
      exactAccounts: [
        'Accounts payable', 'Accounts receivable', 'Accumulated depreciation - buildings', 'Buildings', 'Cash', 'Depreciation expense - buildings', 'Guest revenue',
        'Guest revenue receivable', 'Income tax expense', 'Income tax payable', 'Insurance expense', 'Interest expense', 'Interest payable', 'Interest receivable',
        'Interest revenue', 'Notes payable', 'Notes receivable', 'Salaries expense', 'Salaries payable', 'Shuttle rental expense', 'Unearned guest revenue',
      ],
      items: [
        ['depositInterest', { amount: 760, what: 'bank certificates of deposit' }],
        ['loan', { principal: 240000, ratePct: 7.5, startText: 'August 1, 2026', startMonth: 8, term: 'six' }],
        ['depreciation', { cost: 3600000, years: 30, accumBefore: 1270000, subject: 'The resort buildings', are: 'are' }],
        ['futureContract', { client: 'Vellora Fine Jewelry', month: 'May 2027', rate: 850, per: 'per suite per night', minimum: 51000, what: 'a private client retreat' }],
        ['accruedSalaries', { amount: 9800 }],
        ['unbilledServices', { amount: 16500 }],
        ['unearnedRevenue', { client: 'Horizon Luxury Travel', prepaid: 96000, start: { text: 'November 1, 2026', endText: 'February 28, 2027' }, months: 4, what: 'several private villas' }],
        ['dailyService', { what: 'A chauffeured guest shuttle', rate: 320, days: 20, expense: 'Shuttle rental expense' }],
        ['incomeTax', { amount: 31600, payText: 'January 20, 2027' }],
      ],
    },
    q2: {
      company: 'Vespera Timepieces',
      intro: ['Vespera Timepieces is a fictional U.S. retailer of luxury mechanical watches. The company uses a periodic inventory system. Its inventory and purchase records for the Orion automatic watch for the year ended December 31, 2026, are shown below. All amounts are in U.S. dollars. There were no returns or other inventory movements.'],
      rows: [['Inventory, January 1', 18, 2880], ['First purchase, March 12', 22, 2760], ['Second purchase, May 20', 26, 2640], ['Third purchase, August 18', 30, 2520], ['Fourth purchase, November 25', 24, 2400]],
      endUnits: 38,
    },
    q3: {
      company: 'Meridian Signal Systems, Inc.',
      intro: ['Meridian Signal Systems, Inc. was formed in January 2027 to supply marine communication equipment. Its charter authorizes 360,000 shares of $3 par value common stock and 40,000 shares of 8% cumulative preferred stock with a par value of $80. The following transactions took place in its first year. All amounts are in U.S. dollars.'],
      commonPar: 3, commonAuthorized: 360000,
      pref: { par: 80, ratePct: 8, authorized: 40000 },
      cashCommon: { date: 'January 8', shares: 24000, price: 18 },
      services: { date: 'January 9', shares: 750, value: 13500 },
      prefIssue: { date: 'January 15', shares: 3200, total: 256000 },
      land: { date: 'June 18', shares: 12500, price: 20 },
      dividend: { date: 'November 18', mode: 'paid' },
      netIncome: 184600,
    },
  },

  // ---------------------------------------------------------------- B: ski lodge (rising prices in Question 2)
  {
    id: 'B',
    label: 'Version B',
    subtitle: 'New numbers: a ski lodge, espresso machines and a marine controls company',
    q1: {
      company: 'Cedar Ridge Lodge',
      names: RESORT('lodge', 'Lodge employees', 'Guest revenue', 'Unearned guest revenue', 'Guest revenue receivable'),
      intro: [
        'Cedar Ridge Lodge is a fictional ski lodge in Colorado. It prepares adjusting entries at the end of every month. All necessary adjustments through November 30, 2026, have already been posted. Most guests pay on departure. Prepare the December 31, 2026 adjustments using the information below. All amounts are in U.S. dollars.',
      ],
      extraAccounts: ['Prepaid insurance', 'Insurance expense', 'Supplies', 'Supplies expense'],
      items: [
        ['prepaidInsurance', { paid: 18000, months: 12 }],
        ['loan', { principal: 180000, ratePct: 8, startText: 'October 1, 2026', startMonth: 10, term: 'nine' }],
        ['depreciation', { cost: 2400000, years: 25, accumBefore: 1056000, subject: 'The lodge buildings', are: 'are' }],
        ['futureContract', { client: 'Alpine Outfitters', month: 'February 2027', rate: 620, per: 'per room per night', minimum: 37200, what: 'a corporate ski week' }],
        ['accruedSalaries', { amount: 7400 }],
        ['unbilledServices', { amount: 12900 }],
        ['unearnedRevenue', { client: 'Summit Travel Club', prepaid: 72000, start: { text: 'November 1, 2026', endText: 'March 31, 2027' }, months: 5, what: 'several guest cabins' }],
        ['suppliesUsed', { before: 6800, left: 2300 }],
        ['incomeTax', { amount: 24500, payText: 'January 15, 2027' }],
      ],
    },
    q2: {
      company: 'Arden & Finch',
      intro: ['Arden & Finch is a fictional U.S. retailer of premium espresso machines. The company uses a periodic inventory system. Its inventory and purchase records for the Brera espresso machine for the year ended December 31, 2026, are shown below. All amounts are in U.S. dollars. There were no returns or other inventory movements.'],
      rows: [['Inventory, January 1', 18, 1450], ['First purchase, February 10', 20, 1520], ['Second purchase, May 6', 20, 1590], ['Third purchase, August 14', 20, 1660], ['Fourth purchase, November 3', 18, 1730]],
      endUnits: 34,
    },
    q3: {
      company: 'Brightwater Marine Controls, Inc.',
      intro: ['Brightwater Marine Controls, Inc. was formed in January 2027 to supply boat control systems. Its charter authorizes 240,000 shares of $2 par value common stock and 30,000 shares of 9% cumulative preferred stock with a par value of $50. The following transactions took place in its first year. All amounts are in U.S. dollars.'],
      commonPar: 2, commonAuthorized: 240000,
      pref: { par: 50, ratePct: 9, authorized: 30000 },
      cashCommon: { date: 'February 3', shares: 18000, price: 14 },
      services: { date: 'February 4', shares: 600, value: 9000 },
      prefIssue: { date: 'February 12', shares: 4000, total: 200000 },
      land: { date: 'May 20', shares: 10000, price: 16 },
      dividend: { date: 'November 15', mode: 'paid' },
      netIncome: 142300,
    },
  },

  // ---------------------------------------------------------------- C: cruise line (falling prices, preferred issued above par)
  {
    id: 'C',
    label: 'Version C',
    subtitle: 'New numbers: a cruise line, outdoor jackets and a sonar company (preferred stock sold above par)',
    q1: {
      company: 'Harborlight Cruises',
      names: RESORT('cruise line', 'Harborlight employees', 'Passenger revenue', 'Unearned passenger revenue', 'Passenger revenue receivable', 'Passengers still on board'),
      intro: [
        'Harborlight Cruises is a fictional small-ship cruise line based in Seattle, Washington. It prepares adjusting entries at the end of every month. All necessary adjustments through November 30, 2026, have already been posted. Most passengers pay before sailing. Prepare the December 31, 2026 adjustments using the information below. All amounts are in U.S. dollars.',
      ],
      items: [
        ['noteReceivableInterest', { principal: 60000, ratePct: 9, months: 6, startText: 'December 1, 2026' }],
        ['dailyService', { what: 'A harbor tug', rate: 450, days: 14, expense: 'Tug rental expense' }],
        ['loan', { principal: 300000, ratePct: 6, startText: 'September 1, 2026', startMonth: 9, term: 'twelve' }],
        ['depreciation', { cost: 1800000, years: 20, accumBefore: 450000, subject: 'The terminal building', are: 'is' }],
        ['futureContract', { client: 'Atlas Insurance Group', month: 'June 2027', rate: 38000, per: 'per sailing day', minimum: 228000, what: 'a corporate charter cruise' }],
        ['accruedSalaries', { amount: 11200 }],
        ['unearnedRevenue', { client: 'Pacific Tours', prepaid: 108000, start: { text: 'October 1, 2026', endText: 'March 31, 2027' }, months: 6, what: 'the onboard event space' }],
        ['unbilledServices', { amount: 21300 }],
        ['incomeTax', { amount: 42000, payText: 'January 20, 2027' }],
      ],
    },
    q2: {
      company: 'Northwind Outfitters',
      intro: ['Northwind Outfitters is a fictional U.S. retailer of outdoor clothing. The company uses a periodic inventory system. Its inventory and purchase records for the Ridgeline insulated jacket for the year ended December 31, 2026, are shown below. All amounts are in U.S. dollars. There were no returns or other inventory movements.'],
      rows: [['Inventory, January 1', 40, 640], ['First purchase, March 4', 50, 610], ['Second purchase, June 12', 50, 590], ['Third purchase, September 9', 50, 560], ['Fourth purchase, November 18', 30, 540]],
      endUnits: 70,
    },
    q3: {
      company: 'Northgate Sonar Technologies, Inc.',
      intro: ['Northgate Sonar Technologies, Inc. was formed in January 2027 to supply underwater sensing equipment. Its charter authorizes 500,000 shares of $1 par value common stock and 20,000 shares of 6% cumulative preferred stock with a par value of $100. The following transactions took place in its first year. All amounts are in U.S. dollars.'],
      commonPar: 1, commonAuthorized: 500000,
      pref: { par: 100, ratePct: 6, authorized: 20000 },
      cashCommon: { date: 'January 11', shares: 40000, price: 9 },
      services: { date: 'January 12', shares: 1200, value: 10800 },
      prefIssue: { date: 'January 20', shares: 2500, total: 265000 },
      land: { date: 'July 7', shares: 15000, price: 12 },
      dividend: { date: 'November 20', mode: 'paid' },
      netIncome: 96800,
    },
  },

  // ---------------------------------------------------------------- D: spa resort (rising prices, dividend declared then paid)
  {
    id: 'D',
    label: 'Version D',
    subtitle: 'New numbers: a spa resort, binoculars and a beacon company (dividend declared first, paid later)',
    q1: {
      company: 'Solstice Spa & Resort',
      names: RESORT('resort', 'Resort employees', 'Guest revenue', 'Unearned guest revenue', 'Guest revenue receivable'),
      intro: [
        'Solstice Spa & Resort is a fictional wellness resort in Santa Barbara, California. It prepares adjusting entries at the end of every month. All necessary adjustments through November 30, 2026, have already been posted. Most guests pay on departure. Prepare the December 31, 2026 adjustments using the information below. All amounts are in U.S. dollars.',
      ],
      extraAccounts: ['Prepaid insurance', 'Insurance expense', 'Valet service expense'],
      items: [
        ['prepaidInsurance', { paid: 27600, months: 12 }],
        ['loan', { principal: 420000, ratePct: 9, startText: 'November 1, 2026', startMonth: 11, term: 'eight' }],
        ['depreciation', { cost: 4500000, years: 25, accumBefore: 1980000, subject: 'The spa buildings', are: 'are' }],
        ['futureContract', { client: 'Northbridge Capital', month: 'April 2027', rate: 780, per: 'per suite per night', minimum: 62400, what: 'an executive wellness weekend' }],
        ['accruedSalaries', { amount: 15600 }],
        ['depositInterest', { amount: 1140, what: 'a bank savings account' }],
        ['unearnedRevenue', { client: 'Coastline Wellness Club', prepaid: 144000, start: { text: 'November 1, 2026', endText: 'April 30, 2027' }, months: 6, what: 'the treatment rooms' }],
        ['dailyService', { what: 'A valet parking service', rate: 275, days: 22, expense: 'Valet service expense' }],
        ['incomeTax', { amount: 38900, payText: 'January 15, 2027' }],
      ],
    },
    q2: {
      company: 'Aurum Optics',
      intro: ['Aurum Optics is a fictional U.S. retailer of high-end binoculars. The company uses a periodic inventory system. Its inventory and purchase records for the Meridian 10x42 binocular for the year ended December 31, 2026, are shown below. All amounts are in U.S. dollars. There were no returns or other inventory movements.'],
      rows: [['Inventory, January 1', 10, 3300], ['First purchase, February 16', 16, 3420], ['Second purchase, May 25', 18, 3540], ['Third purchase, August 30', 16, 3660], ['Fourth purchase, November 12', 10, 3780]],
      endUnits: 22,
    },
    q3: {
      company: 'Tidewater Beacon Systems, Inc.',
      intro: ['Tidewater Beacon Systems, Inc. was formed in January 2027 to supply navigation beacons. Its charter authorizes 200,000 shares of $5 par value common stock and 25,000 shares of 7% cumulative preferred stock with a par value of $60. The following transactions took place in its first year. All amounts are in U.S. dollars.'],
      commonPar: 5, commonAuthorized: 200000,
      pref: { par: 60, ratePct: 7, authorized: 25000 },
      cashCommon: { date: 'January 6', shares: 12000, price: 22 },
      services: { date: 'January 7', shares: 500, value: 11000 },
      prefIssue: { date: 'January 14', shares: 5000, total: 300000 },
      land: { date: 'April 22', shares: 8000, price: 25 },
      dividend: { date: 'November 18', mode: 'declared', payDate: 'December 20' },
      netIncome: 118400,
    },
  },
];


// ====================================================================================================== QUESTIONS 4 TO 6 FOR EACH VERSION
// Version A uses the numbers of the approved questions. B, C and D use new companies and new numbers. Question 4 varies
// the direction of the equipment sale (loss or gain) and of every current-item change, so the add-or-subtract answers differ.
const CF_INTRO = (name, what) => [`${name} is ${what}. It prepares its statement of cash flows using the indirect method. Use the information below for the year ended December 31, 2026. All amounts are in U.S. dollars.`];
const club = (name, what) => [`${name} is ${what} that uses accrual accounting. The nine events below occurred in December 2026. All amounts are in U.S. dollars.`];
const tbIntro = (name, what, year, plural) => [`${name} is ${what}. Its adjusted trial balance at December 31, 2026 is shown below. The Retained earnings balance is the amount at January 1, 2026. The ${plural ? 'notes payable are' : 'note payable is'} due in ${year}. All amounts are in U.S. dollars.`];
const ta = (name, side, amount, group, current = false) => ({ name, side, amount, group, current });
const lt = (year, plural) => `The ${plural ? 'notes payable are' : 'note payable is'} due in ${year}, so ${plural ? 'they are' : 'it is'} long-term and left out of current liabilities.`;

const EXTRA = {
  A: {
    q4: {
      company: 'Northpeak Ski Lodge, Inc.',
      intro: CF_INTRO('Northpeak Ski Lodge, Inc.', 'a fictional ski lodge in Colorado'),
      netIncome: 142000, depreciation: 46000, sale: { bookValue: 30000, proceeds: 22000 },
      changes: [['ar', 'increase', 18000], ['prepaid', 'decrease', 3000], ['ap', 'increase', 9000], ['inventory', 'increase', 14000], ['accrued', 'increase', 4000]],
      buyEquip: 120000, note: 60000, repay: 25000, stock: 50000, dividends: 40000, beginningCash: 86000,
      noncash: { label: 'Equipment bought by signing a note payable with the seller', sentence: 'Equipment costing $70,000 was bought by signing a note payable with the seller.', short: 'equipment bought with a note' },
      classify: ['customers', 'buyEquip', 'sale', 'note', 'noncash', 'dividends', 'repay', 'taxes'],
    },
    q5: {
      company: 'Harborline Sailing Club',
      intro: club('Harborline Sailing Club', 'a fictional club'),
      events: [
        ['advanceReceipt', { amount: 24000, who: 'members', what: 'the 2027 sailing season' }],
        ['earnAdvance', { amount: 3000, lead: 'Gave December lessons.' }],
        ['buyOnNote', { cost: 60000, down: 15000, asset: 'a boat' }],
        ['prepaid', { amount: 6000, desc: 'a 12-month insurance policy that starts January 1, 2027' }],
        ['accruedBill', { amount: 900, what: 'utility' }],
        ['collectReceivable', { amount: 5000, month: 'November' }],
        ['dividendPaid', { amount: 4000 }],
        ['depreciation', { amount: 2500, what: 'the boats' }],
        ['payWages', { amount: 7000, month: 'November' }],
      ],
    },
    q6: {
      company: 'Ridgeline Climbing Gym, Inc.',
      intro: tbIntro('Ridgeline Climbing Gym, Inc.', 'a fictional indoor climbing gym', 2029),
      longTermNote: lt(2029),
      accounts: [
        ta('Cash', 'Dr', 48000, 'asset', true), ta('Accounts receivable', 'Dr', 21000, 'asset', true), ta('Supplies', 'Dr', 4000, 'asset', true), ta('Prepaid insurance', 'Dr', 6000, 'asset', true), ta('Equipment', 'Dr', 150000, 'asset'),
        ta('Accumulated depreciation - equipment', 'Cr', 45000, 'contra'),
        ta('Accounts payable', 'Cr', 18000, 'liability', true), ta('Salaries payable', 'Cr', 5000, 'liability', true), ta('Unearned membership revenue', 'Cr', 14000, 'liability', true), ta('Notes payable', 'Cr', 40000, 'liability'),
        ta('Common stock', 'Cr', 60000, 'capital'), ta('Retained earnings', 'Cr', 35000, 'retained'), ta('Dividends', 'Dr', 12000, 'dividends'),
        ta('Membership revenue', 'Cr', 118000, 'revenue'), ta('Class fee revenue', 'Cr', 24000, 'revenue'),
        ta('Salaries expense', 'Dr', 64000, 'expense'), ta('Rent expense', 'Dr', 30000, 'expense'), ta('Depreciation expense', 'Dr', 15000, 'expense'), ta('Insurance expense', 'Dr', 6000, 'expense'), ta('Supplies expense', 'Dr', 3000, 'expense'),
      ],
      classify: ['Dividends', 'Accounts receivable', 'Unearned membership revenue', 'Depreciation expense', 'Accumulated depreciation - equipment', 'Class fee revenue', 'Income summary', 'Prepaid insurance', 'Retained earnings', 'Supplies expense'],
    },
  },

  B: {
    q4: {
      company: 'Redwood Trail Adventures, Inc.',
      intro: CF_INTRO('Redwood Trail Adventures, Inc.', 'a fictional zipline and hiking park in northern California'),
      netIncome: 96000, depreciation: 38000, sale: { bookValue: 12000, proceeds: 17000 },
      changes: [['ar', 'decrease', 7000], ['prepaid', 'increase', 4000], ['ap', 'decrease', 6000], ['inventory', 'decrease', 11000], ['accrued', 'decrease', 2000]],
      buyEquip: 85000, note: 40000, repay: 30000, stock: 0, dividends: 25000, beginningCash: 64000,
      noncash: { label: 'Storage building bought by signing a note payable with the seller', sentence: 'A storage building costing $90,000 was bought by signing a note payable with the seller.', short: 'storage building bought with a note' },
      classify: ['dividends', 'opex', 'sale', 'noncash', 'repay', 'buyEquip', 'note', 'customers'],
    },
    q5: {
      company: 'Timberline Cycling Club',
      intro: club('Timberline Cycling Club', 'a fictional club'),
      events: [
        ['stockIssue', { amount: 50000, shares: 2000 }],
        ['serviceOnAccount', { amount: 8000 }],
        ['interestAccrued', { amount: 1200 }],
        ['prepaid', { amount: 9000, desc: 'three months of rent beginning January 1, 2027', name: 'Prepaid rent' }],
        ['paySupplier', { amount: 2500, month: 'November' }],
        ['earnAdvance', { amount: 4500, lead: 'Ran the December group rides.' }],
        ['depreciation', { amount: 3000, what: 'the bicycle fleet' }],
        ['dividendPaid', { amount: 2000 }],
        ['equipmentCash', { amount: 14000 }],
      ],
    },
    q6: {
      company: 'Cobalt Skate Park, Inc.',
      intro: tbIntro('Cobalt Skate Park, Inc.', 'a fictional indoor skate park', 2030),
      longTermNote: lt(2030),
      accounts: [
        ta('Cash', 'Dr', 36000, 'asset', true), ta('Accounts receivable', 'Dr', 15000, 'asset', true), ta('Supplies', 'Dr', 5000, 'asset', true), ta('Prepaid rent', 'Dr', 8000, 'asset', true), ta('Equipment', 'Dr', 210000, 'asset'),
        ta('Accumulated depreciation - equipment', 'Cr', 84000, 'contra'),
        ta('Accounts payable', 'Cr', 22000, 'liability', true), ta('Wages payable', 'Cr', 6000, 'liability', true), ta('Unearned admissions revenue', 'Cr', 12000, 'liability', true), ta('Notes payable', 'Cr', 60000, 'liability'),
        ta('Common stock', 'Cr', 60000, 'capital'), ta('Retained earnings', 'Cr', 24000, 'retained'), ta('Dividends', 'Dr', 18000, 'dividends'),
        ta('Admissions revenue', 'Cr', 138000, 'revenue'), ta('Lesson revenue', 'Cr', 47000, 'revenue'),
        ta('Wages expense', 'Dr', 82000, 'expense'), ta('Utilities expense', 'Dr', 21000, 'expense'), ta('Depreciation expense', 'Dr', 28000, 'expense'), ta('Rent expense', 'Dr', 24000, 'expense'), ta('Supplies expense', 'Dr', 6000, 'expense'),
      ],
      classify: ['Wages expense', 'Accounts payable', 'Dividends', 'Admissions revenue', 'Accumulated depreciation - equipment', 'Income summary', 'Supplies', 'Retained earnings', 'Depreciation expense', 'Unearned admissions revenue'],
    },
  },

  C: {
    q4: {
      company: 'Coastal Surf Academy, Inc.',
      intro: CF_INTRO('Coastal Surf Academy, Inc.', 'a fictional surf school in Santa Cruz, California'),
      netIncome: 58000, depreciation: 24000, sale: { bookValue: 15000, proceeds: 9000 },
      changes: [['ar', 'increase', 9000], ['prepaid', 'decrease', 2000], ['ap', 'increase', 5000], ['inventory', 'increase', 8000], ['accrued', 'decrease', 3000]],
      buyEquip: 60000, note: 35000, repay: 20000, stock: 30000, dividends: 15000, beginningCash: 22000,
      noncash: { label: 'Equipment bought by signing a note payable with the seller', sentence: 'Equipment costing $40,000 was bought by signing a note payable with the seller.', short: 'equipment bought with a note' },
      classify: ['stock', 'buyEquip', 'taxes', 'sale', 'noncash', 'repay', 'dividends', 'customers'],
    },
    q5: {
      company: 'Westport Dance Studio',
      intro: club('Westport Dance Studio', 'a fictional dance studio'),
      events: [
        ['advanceReceipt', { amount: 18000, who: 'students', what: 'a term of classes' }],
        ['earnAdvance', { amount: 4500, lead: 'Taught the December classes.' }],
        ['cashService', { amount: 6500 }],
        ['suppliesOnAccount', { amount: 1800 }],
        ['incomeTaxAccrued', { amount: 2600 }],
        ['collectReceivable', { amount: 3200, month: 'October' }],
        ['payWages', { amount: 5400, month: 'November' }],
        ['buyOnNote', { cost: 30000, down: 8000, asset: 'studio sound equipment' }],
        ['suppliesUsed', { amount: 700 }],
      ],
    },
    q6: {
      company: 'Seaside Tennis Academy, Inc.',
      intro: tbIntro('Seaside Tennis Academy, Inc.', 'a fictional tennis academy', 2031),
      longTermNote: lt(2031),
      accounts: [
        ta('Cash', 'Dr', 62000, 'asset', true), ta('Accounts receivable', 'Dr', 28000, 'asset', true), ta('Prepaid insurance', 'Dr', 9000, 'asset', true), ta('Supplies', 'Dr', 3000, 'asset', true), ta('Equipment', 'Dr', 140000, 'asset'),
        ta('Accumulated depreciation - equipment', 'Cr', 42000, 'contra'),
        ta('Accounts payable', 'Cr', 16000, 'liability', true), ta('Interest payable', 'Cr', 1000, 'liability', true), ta('Unearned lesson revenue', 'Cr', 21000, 'liability', true), ta('Notes payable', 'Cr', 50000, 'liability'),
        ta('Common stock', 'Cr', 70000, 'capital'), ta('Retained earnings', 'Cr', 30000, 'retained'), ta('Dividends', 'Dr', 20000, 'dividends'),
        ta('Lesson revenue', 'Cr', 152000, 'revenue'), ta('Tournament revenue', 'Cr', 44000, 'revenue'),
        ta('Salaries expense', 'Dr', 96000, 'expense'), ta('Rent expense', 'Dr', 36000, 'expense'), ta('Depreciation expense', 'Dr', 14000, 'expense'), ta('Insurance expense', 'Dr', 9000, 'expense'), ta('Interest expense', 'Dr', 4000, 'expense'), ta('Supplies expense', 'Dr', 5000, 'expense'),
      ],
      classify: ['Interest expense', 'Interest payable', 'Tournament revenue', 'Dividends', 'Prepaid insurance', 'Income summary', 'Notes payable', 'Retained earnings', 'Unearned lesson revenue', 'Insurance expense'],
    },
  },

  D: {
    q4: {
      company: 'Pinnacle Fitness Clubs, Inc.',
      intro: CF_INTRO('Pinnacle Fitness Clubs, Inc.', 'a fictional chain of fitness clubs in Arizona'),
      netIncome: 210000, depreciation: 92000, sale: { bookValue: 40000, proceeds: 46000 },
      changes: [['ar', 'increase', 25000], ['prepaid', 'increase', 5000], ['ap', 'decrease', 12000], ['inventory', 'decrease', 18000], ['accrued', 'increase', 7000]],
      buyEquip: 350000, note: 120000, repay: 45000, stock: 0, dividends: 60000, beginningCash: 128000,
      noncash: { label: 'Parking lot bought by signing a note payable with the seller', sentence: 'A parking lot costing $150,000 was bought by signing a note payable with the seller.', short: 'parking lot bought with a note' },
      classify: ['opex', 'note', 'buyEquip', 'dividends', 'noncash', 'sale', 'customers', 'repay'],
    },
    q5: {
      company: 'Lakeshore Kayak Rentals',
      intro: club('Lakeshore Kayak Rentals', 'a fictional rental company'),
      events: [
        ['serviceOnAccount', { amount: 12000 }],
        ['advanceReceipt', { amount: 9000, who: 'customers', what: 'a summer rental package' }],
        ['borrow', { amount: 40000 }],
        ['interestAccrued', { amount: 800 }],
        ['prepaid', { amount: 4800, desc: 'a 12-month insurance policy that starts January 1, 2027' }],
        ['depreciation', { amount: 5200, what: 'the kayaks' }],
        ['repayLoan', { amount: 10000 }],
        ['dividendPaid', { amount: 3000 }],
        ['collectReceivable', { amount: 7000, month: 'November' }],
      ],
    },
    q6: {
      company: 'Granite Bay Rowing Club, Inc.',
      intro: tbIntro('Granite Bay Rowing Club, Inc.', 'a fictional rowing club', 2030),
      longTermNote: lt(2030),
      accounts: [
        ta('Cash', 'Dr', 54000, 'asset', true), ta('Accounts receivable', 'Dr', 33000, 'asset', true), ta('Supplies', 'Dr', 6000, 'asset', true), ta('Prepaid insurance', 'Dr', 12000, 'asset', true), ta('Boats and equipment', 'Dr', 260000, 'asset'),
        ta('Accumulated depreciation - equipment', 'Cr', 78000, 'contra'),
        ta('Accounts payable', 'Cr', 31000, 'liability', true), ta('Salaries payable', 'Cr', 9000, 'liability', true), ta('Unearned membership revenue', 'Cr', 26000, 'liability', true), ta('Notes payable', 'Cr', 90000, 'liability'),
        ta('Common stock', 'Cr', 100000, 'capital'), ta('Retained earnings', 'Cr', 38000, 'retained'), ta('Dividends', 'Dr', 25000, 'dividends'),
        ta('Membership revenue', 'Cr', 175000, 'revenue'), ta('Regatta fee revenue', 'Cr', 50000, 'revenue'),
        ta('Salaries expense', 'Dr', 118000, 'expense'), ta('Rent expense', 'Dr', 30000, 'expense'), ta('Depreciation expense', 'Dr', 26000, 'expense'), ta('Insurance expense', 'Dr', 12000, 'expense'), ta('Utilities expense', 'Dr', 14000, 'expense'), ta('Supplies expense', 'Dr', 7000, 'expense'),
      ],
      classify: ['Regatta fee revenue', 'Salaries payable', 'Dividends', 'Utilities expense', 'Boats and equipment', 'Income summary', 'Common stock', 'Retained earnings', 'Unearned membership revenue', 'Supplies expense'],
    },
  },
};

// ====================================================================================================== THE QUESTION BANK
// Six kinds of question, four variants of each (A to D). Version A of Questions 1 to 3 is the mock exam as given.
// A question carries its own answer keys by kind ('1:' for adjusting entries, '2:' inventory, '3:' equity, '4:' cash flow,
// '5:' effects, '6:' closing), so any mix of kinds can sit in one exam. Its number (n) is its place in the exam.
export const questionBank = {
  adjusting: Object.fromEntries(VERSIONS.map((v) => [v.id, buildQ1(v.q1)])),
  inventory: Object.fromEntries(VERSIONS.map((v) => [v.id, buildQ2(v.q2)])),
  equity: Object.fromEntries(VERSIONS.map((v) => [v.id, buildQ3(v.q3)])),
  cashflow: Object.fromEntries(VERSIONS.map((v) => [v.id, buildQ4(EXTRA[v.id].q4)])),
  effects: Object.fromEntries(VERSIONS.map((v) => [v.id, buildQ5(EXTRA[v.id].q5)])),
  closing: Object.fromEntries(VERSIONS.map((v) => [v.id, buildQ6(EXTRA[v.id].q6)])),
};

export const KIND_NAME = {
  adjusting: 'Adjusting entries',
  inventory: 'Inventory methods',
  equity: 'Stock and equity',
  cashflow: 'Cash flow statement',
  effects: 'Effects of events',
  closing: 'Closing the books',
};
// A rough time for each kind of question, in minutes, from how much there is to write. An exam stays under two hours.
export const KIND_MINUTES = { adjusting: 45, inventory: 25, equity: 40, cashflow: 30, effects: 20, closing: 30 };

// ====================================================================================================== THE MOCK EXAMS
// Exam 1 is the mock exam as given (and the guided example). The other seven shuffle the questions: three different kinds
// each, in a mixed order, and every other question is used exactly once, so no two exams repeat a question.
const PLAN = [
  { id: 'A', label: 'Mock exam 1', subtitle: 'The mock exam as given', picks: [['adjusting', 'A'], ['inventory', 'A'], ['equity', 'A']] },
  { id: 'M2', picks: [['cashflow', 'A'], ['adjusting', 'B'], ['effects', 'A']] },
  { id: 'M3', picks: [['equity', 'B'], ['closing', 'A'], ['inventory', 'B']] },
  { id: 'M4', picks: [['inventory', 'C'], ['adjusting', 'C'], ['closing', 'B']] },
  { id: 'M5', picks: [['effects', 'B'], ['equity', 'C'], ['cashflow', 'B']] },
  { id: 'M6', picks: [['adjusting', 'D'], ['inventory', 'D'], ['effects', 'C']] },
  { id: 'M7', picks: [['closing', 'C'], ['cashflow', 'C'], ['equity', 'D']] },
  { id: 'M8', picks: [['effects', 'D'], ['closing', 'D'], ['cashflow', 'D']] },
];

export const mockExams = PLAN.map((p, i) => {
  const questions = p.picks.map(([kind, v], k) => ({ ...questionBank[kind][v], n: k + 1, kind, variant: v }));
  const minutes = Math.ceil(p.picks.reduce((m, [kind]) => m + KIND_MINUTES[kind], 0) / 5) * 5;
  return {
    id: p.id,
    label: p.label || `Mock exam ${i + 1}`,
    subtitle: p.subtitle || p.picks.map(([kind]) => KIND_NAME[kind]).join(', '),
    topics: p.picks.map(([kind]) => KIND_NAME[kind]),
    minutes,
    questions,
  };
});

export const getMock = (id) => mockExams.find((m) => m.id === id);
