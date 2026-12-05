// Accounting & Forecasting: mock final exams in the style of the instructor's mock exam.
//
// Version A is the mock exam exactly as given (Maison Aurelle Resort, Vespera Timepieces, Meridian Signal Systems).
// Versions B, C and D keep the same three questions and the same layout but use new companies and new numbers.
// All answers are computed here from the numbers in each question, never typed in by hand, so a version can be
// changed (or a new one added) by editing its settings at the bottom of the file. The checks pin version A to the
// values worked out by hand, and check that every entry balances.
//
// Question 1: nine adjusting entries (A), their types (B), financial statement effects (C), a year of interest (D)
//             and a book value (E).
// Question 2: weighted-average, LIFO and FIFO under a periodic inventory system, plus a gross profit difference.
// Question 3: stock issuance journal entries, closing entries and the stockholders' equity section.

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

export const money = (n) => `$${Math.round(n).toLocaleString('en-US')}`;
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

export const mockExams = VERSIONS.map((v) => ({
  id: v.id,
  label: v.label,
  subtitle: v.subtitle,
  questions: [buildQ1(v.q1), buildQ2(v.q2), buildQ3(v.q3)],
}));

export const getMock = (id) => mockExams.find((m) => m.id === id);
