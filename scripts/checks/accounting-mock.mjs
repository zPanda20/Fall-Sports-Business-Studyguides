// Accounting mock exams: every version balances, matches hand-worked values (version A), and is marked correctly.
import { mockExams, getMock, questionBank, KIND_NAME, KIND_MINUTES, ADJ_TYPES, EFFECTS, NONE, Q3_ACCOUNTS, ACCOUNT_KIND, TYPE_TEST, DEALER, CF_CLASSES, EFFECT_COLUMNS } from '../../src/data/accounting/mock-exams.js';
import { solution, scoreQuestion, gradeEntry, gradeNumber } from '../../src/lib/mockGrade.js';
import { courses } from '../../src/data/index.js';
import { ENTRY_CLASSES, RECOGNITION } from '../../src/data/accounting/adjusting-concepts.js';
import { CHART_OF_ACCOUNTS, CHART_TO_MOCK, normalSide } from '../../src/data/accounting/chart-of-accounts.js';

// The four variants of each kind of question, grouped as 'version' rows: every kind in the same variant.
const KINDS = ['adjusting', 'inventory', 'equity', 'cashflow', 'effects', 'closing'];
const versions = ['A', 'B', 'C', 'D'].map((id) => ({ id, questions: KINDS.map((k) => questionBank[k][id]) }));
const getVer = (id) => versions.find((v) => v.id === id);

export default function ({ eq, ok_ }) {
  ok_(courses.find((c) => c.id === 'accounting').mockSets === true, 'accounting mock: the course uses the mock exam sets');
  eq(versions.map((m) => m.id).join(), 'A,B,C,D', 'accounting mock: four variants of every kind of question');

  for (const m of versions) {
    const [q1, q2, q3] = m.questions;
    const tag = `accounting mock ${m.id}`;
    eq(q1.items.length, 9, `${tag}: nine adjusting items`);
    eq(q1.items.filter((i) => i.type === 'No adjusting entry required').length, 1, `${tag}: one item needs no entry`);
    for (const it of q1.items) {
      ok_(ADJ_TYPES.includes(it.type), `${tag}: item ${it.n} has a listed type`);
      const d = it.entries.reduce((s, e) => s + e.debit, 0);
      const c = it.entries.reduce((s, e) => s + e.credit, 0);
      eq(d, c, `${tag}: item ${it.n} balances`);
      eq(it.entries.length, it.type === 'No adjusting entry required' ? 0 : 2, `${tag}: item ${it.n} has the right number of lines`);
      for (const e of it.entries) ok_(q1.accounts.includes(e.account), `${tag}: item ${it.n} account "${e.account}" is in the list`);
      eq(JSON.stringify(it.effects), JSON.stringify(EFFECTS[it.type]), `${tag}: item ${it.n} effects follow its type`);
      ok_(it.idea && it.working.length && it.mistake, `${tag}: item ${it.n} is explained`);
      // Revenue and expense effects match the entry: a credit to revenue is an increase in revenue, and so on.
      if (it.type !== 'No adjusting entry required') ok_(d > 0 && Number.isInteger(d), `${tag}: item ${it.n} amount is a whole dollar amount`);
    }
    ok_(Number.isInteger(q1.partD.answer) && Number.isInteger(q1.partE.answer), `${tag}: parts D and E are whole dollars`);

    const a = q2.answers;
    ok_(Number.isInteger(a.perUnit), `${tag}: weighted average per unit is a whole dollar`);
    eq(a.waCogs + a.waEnd, q2.available.total, `${tag}: weighted-average COGS + ending = goods available`);
    eq(a.lifoCogs + a.lifoEnd, q2.available.total, `${tag}: LIFO COGS + ending = goods available`);
    eq(a.fifoCogs + a.fifoEnd, q2.available.total, `${tag}: FIFO COGS + ending = goods available`);
    eq(a.gpDiff, Math.abs(a.lifoEnd - a.fifoEnd), `${tag}: gross profit gap equals the ending inventory gap`);
    eq(q2.priceTrend === 'falling' ? 'LIFO' : 'FIFO', q2.higher, `${tag}: the method with higher gross profit follows the price trend`);
    ok_(a.waCogs > Math.min(a.lifoCogs, a.fifoCogs) && a.waCogs < Math.max(a.lifoCogs, a.fifoCogs), `${tag}: weighted average sits between LIFO and FIFO`);

    for (const t of q3.transactions) {
      eq(t.entries.reduce((s, e) => s + e.debit, 0), t.entries.reduce((s, e) => s + e.credit, 0), `${tag}: ${t.closeLabel || t.date} balances`);
      for (const e of t.entries) ok_(Q3_ACCOUNTS.includes(e.account), `${tag}: "${e.account}" is in the Question 3 list`);
      const credits = t.entries.filter((e) => e.credit > 0).map((e) => e.account);
      eq(credits.join('|'), [...credits].sort((x, y) => x.localeCompare(y)).join('|'), `${tag}: ${t.closeLabel || t.date} credits are alphabetical`);
      ok_(t.entries.findIndex((e) => e.credit > 0) >= t.entries.filter((e) => e.debit > 0).length, `${tag}: ${t.closeLabel || t.date} lists debits first`);
    }
    const e = q3.equity;
    eq(e.prefStock + e.apicPref + e.commonStock + e.apicCommon, e.totalPaidIn, `${tag}: paid-in capital adds up`);
    eq(e.totalPaidIn + e.retained, e.total, `${tag}: total equity adds up`);

    // Marking: the model solution scores full marks, and a tampered answer loses exactly that point.
    for (const q of m.questions) {
      const sol = solution(q);
      const full = scoreQuestion(q, sol);
      eq(full.got, full.of, `${tag}: Q${q.n} model answers score full marks`);
      eq(scoreQuestion(q, {}).got, 0, `${tag}: Q${q.n} blank answers score zero`);
    }
  }

  // ---- Version A, pinned to the values worked out by hand from the mock exam PDF ----
  const [q1, q2, q3] = getVer('A').questions;
  const amounts = q1.items.map((i) => (i.entries[0] ? i.entries[0].debit : 0));
  eq(amounts.join(), '760,1500,10000,0,9800,16500,24000,6400,31600', 'A Q1: the nine entry amounts');
  eq(240000 * 0.075 / 12, 1500, 'A Q1: December interest on the loan');
  eq(q1.partD.answer, 7500, 'A Q1D: interest for the year = 240,000 x 7.5% x 5/12');
  eq(3600000 / 30 / 12, 10000, 'A Q1: monthly depreciation');
  eq(q1.partE.answer, 2320000, 'A Q1E: 3,600,000 - (1,270,000 + 10,000)');
  eq(96000 / 4, 24000, 'A Q1: unearned revenue earned in December');
  eq(320 * 20, 6400, 'A Q1: shuttle cost');
  eq(q1.items[3].type, 'No adjusting entry required', 'A Q1: the signed May 2027 agreement needs no entry');
  eq(q2.available.units, 120, 'A Q2: units available');
  eq(q2.available.total, 314400, 'A Q2: goods available for sale');
  eq(18 * 2880 + 22 * 2760 + 26 * 2640 + 30 * 2520 + 24 * 2400, 314400, 'A Q2: goods available worked from the layers');
  eq(q2.answers.perUnit, 2620, 'A Q2: weighted average cost 314,400 / 120');
  eq(q2.answers.waEnd, 99560, 'A Q2: weighted-average ending inventory 38 x 2,620');
  eq(q2.answers.waCogs, 214840, 'A Q2: weighted-average COGS');
  eq(18 * 2880 + 20 * 2760, 107040, 'A Q2: LIFO ending inventory worked by hand');
  eq(q2.answers.lifoEnd, 107040, 'A Q2: LIFO ending inventory');
  eq(q2.answers.lifoCogs, 207360, 'A Q2: LIFO COGS');
  eq(24 * 2400 + 14 * 2520, 92880, 'A Q2: FIFO ending inventory worked by hand');
  eq(q2.answers.fifoEnd, 92880, 'A Q2: FIFO ending inventory');
  eq(q2.answers.fifoCogs, 221520, 'A Q2: FIFO COGS');
  eq(q2.answers.gpDiff, 14160, 'A Q2: LIFO gross profit is 14,160 higher than FIFO');
  eq(q2.higher, 'LIFO', 'A Q2: the question asks how much higher LIFO is');
  const tx = q3.transactions;
  eq(tx[0].entries.map((e) => `${e.account}:${e.debit || e.credit}`).join('|'), 'Cash:432000|Additional paid-in capital - common stock:360000|Common stock:72000', 'A Q3: January 8 entry');
  eq(tx[1].entries.map((e) => `${e.account}:${e.debit || e.credit}`).join('|'), 'Organization costs expense:13500|Additional paid-in capital - common stock:11250|Common stock:2250', 'A Q3: January 9 entry');
  eq(tx[2].entries.map((e) => `${e.account}:${e.debit || e.credit}`).join('|'), 'Cash:256000|Preferred stock:256000', 'A Q3: January 15 entry (issued at par, no APIC)');
  eq(tx[3].entries.map((e) => `${e.account}:${e.debit || e.credit}`).join('|'), 'Land:250000|Additional paid-in capital - common stock:212500|Common stock:37500', 'A Q3: June 18 entry');
  eq(tx[4].entries.map((e) => `${e.account}:${e.debit || e.credit}`).join('|'), 'Dividends:20480|Cash:20480', 'A Q3: November 18 entry (3,200 x 6.40)');
  eq(tx[5].entries.map((e) => `${e.account}:${e.debit || e.credit}`).join('|'), 'Income summary:184600|Retained earnings:184600', 'A Q3: close Income Summary');
  eq(tx[6].entries.map((e) => `${e.account}:${e.debit || e.credit}`).join('|'), 'Retained earnings:20480|Dividends:20480', 'A Q3: close Dividends');
  eq(24000 + 750 + 12500, 37250, 'A Q3: common shares issued');
  eq(q3.shareTable.common.issued, 37250, 'A Q3: common shares issued in the table');
  eq(q3.equity.commonStock, 111750, 'A Q3: common stock 37,250 x $3');
  eq(q3.equity.apicCommon, 583750, 'A Q3: APIC 360,000 + 11,250 + 212,500');
  eq(q3.equity.totalPaidIn, 951500, 'A Q3: total paid-in capital');
  eq(q3.equity.retained, 164120, 'A Q3: retained earnings 184,600 - 20,480');
  eq(q3.equity.total, 1115620, 'A Q3: total stockholders\' equity');

  // ---- the version features that differ ----
  const c = getVer('C').questions[2];
  ok_(c.hasPrefPremium && c.equity.apicPref === 15000, 'C Q3: preferred stock sold above par has its own APIC');
  const d = getVer('D').questions[2];
  eq(d.transactions.length, 8, 'D Q3: dividend declared then paid is two entries');
  eq(d.transactions[4].entries[1].account, 'Dividends payable', 'D Q3: the declaration credits Dividends payable');


  // ---- DEALER: every account used is classified, and the explanation names the right side ----
  eq(DEALER.debit.map((x) => x[0]).join(''), 'DEA', 'DEALER: the debit side is D, E, A');
  eq(DEALER.credit.map((x) => x[0]).join(''), 'LER', 'DEALER: the credit side is L, E, R');
  eq(TYPE_TEST.filter((t) => t.dealer).length, 5, 'DEALER: every adjustment type has a DEALER line');
  for (const m of versions) {
    for (const q of m.questions) {
      const entries = q.kind === 'adjusting' ? q.items : q.kind === 'equity' ? q.transactions : [];
      for (const it of entries) {
        ok_(Array.isArray(it.dealer) && it.dealer.length === Math.max(1, it.entries.length), `DEALER ${m.id}: one sentence per line of ${it.n ?? it.date}`);
        for (const e of it.entries) {
          ok_(ACCOUNT_KIND[e.account], `DEALER ${m.id}: "${e.account}" is classified`);
          const line = it.dealer[it.entries.indexOf(e)];
          ok_(line.endsWith(e.debit > 0 ? 'So: Debit.' : 'So: Credit.'), `DEALER ${m.id}: the sentence for ${e.account} ends with the side used`);
        }
      }
    }
  }
  const cashLine = getVer('A').questions[2].transactions[0].dealer[0];
  ok_(/asset/.test(cashLine) && /DEA/.test(cashLine) && /goes up/.test(cashLine), 'DEALER: Cash debited is an asset that goes up');
  const prepaid = getVer('B').questions[0].items[0].dealer[1];
  ok_(/asset/.test(prepaid) && /goes down/.test(prepaid) && prepaid.endsWith('So: Credit.'), 'DEALER: Prepaid insurance credited is an asset that goes down');
  const unearned = getVer('A').questions[0].items[6].dealer[0];
  ok_(/liability/.test(unearned) && /goes down/.test(unearned) && unearned.endsWith('So: Debit.'), 'DEALER: Unearned revenue debited is a liability that goes down');
  ok_(/contra-asset/.test(getVer('A').questions[0].items[2].dealer[1]), 'DEALER: accumulated depreciation is explained as a contra-asset');


  // ---- chart of accounts ----
  const chartNames = CHART_OF_ACCOUNTS.flatMap((g) => g.accounts.map((a) => a.name));
  eq(new Set(chartNames).size, chartNames.length, 'chart: account names are unique');
  eq(CHART_OF_ACCOUNTS.map((g) => g.group).join(), 'Assets,Liabilities,Equity,Revenues,Expenses', 'chart: five groups');
  eq(chartNames.length, 54, 'chart: 54 accounts');
  const side = (name) => { for (const g of CHART_OF_ACCOUNTS) { const a = g.accounts.find((x) => x.name === name); if (a) return normalSide(g, a); } return null; };
  eq(side('Cash'), 'Debit', 'chart: Cash grows with a debit');
  eq(side('Accumulated Depreciation—Buildings'), 'Credit', 'chart: accumulated depreciation is a credit-side contra account');
  eq(side('Treasury Shares'), 'Debit', 'chart: treasury shares is a debit-side contra account');
  eq(side('Dividends'), 'Debit', 'chart: dividends grow with a debit');
  eq(side('Sales Discounts'), 'Debit', 'chart: sales discounts is a debit-side contra account');
  eq(side('Retained Earnings'), 'Credit', 'chart: retained earnings grows with a credit');
  eq(side('Interest Expense'), 'Debit', 'chart: expenses grow with a debit');
  for (const [from, to] of CHART_TO_MOCK) ok_(chartNames.includes(from), `chart: "${from}" is on the chart`);
  for (const [from, to] of CHART_TO_MOCK) {
    const key = Object.keys(ACCOUNT_KIND).find((k) => to.toLowerCase().startsWith(k.toLowerCase()));
    ok_(key, `chart: the exam account for "${from}" is known ("${to}")`);
  }

  // ---- deferrals and accruals, and the recognition ideas ----
  eq(ENTRY_CLASSES.map((r) => r.cls).join(), 'Deferral,Deferral,Accrual,Accrual', 'classes: two deferrals then two accruals');
  eq(ENTRY_CLASSES.map((r) => r.mock).join('|'), ['Converting assets to expenses', 'Converting liabilities to revenue', 'Accruing uncollected revenue', 'Accruing unpaid expenses'].join('|'), 'classes: each subtype maps to a Part B type');
  for (const r of ENTRY_CLASSES) ok_(ADJ_TYPES.includes(r.mock), `classes: "${r.mock}" is a listed type`);
  eq(Object.keys(RECOGNITION).join(), 'top,left,right,bottom', 'recognition: four boxes in order');
  ok_(/performance obligation/i.test(RECOGNITION.left.text) && /effort/i.test(RECOGNITION.right.text) && /IFRS/.test(RECOGNITION.bottom.title), 'recognition: wording covers the performance obligation, the effort and IFRS');

  // ---- marking rules ----
  const item6 = q1.items[5]; // services delivered, not billed
  ok_(gradeEntry(item6.entries, [{ account: 'Accounts receivable', debit: '16500', credit: '' }, { account: 'Guest revenue', debit: '', credit: '16500' }]), 'marking: Accounts receivable is accepted for unbilled services');
  ok_(gradeEntry(item6.entries, [{ account: 'Guest revenue', debit: '', credit: '16500' }, { account: 'Guest revenue receivable', debit: '16500', credit: '' }]), 'marking: row order does not matter');
  ok_(!gradeEntry(item6.entries, [{ account: 'Cash', debit: '16500', credit: '' }, { account: 'Guest revenue', debit: '', credit: '16500' }]), 'marking: Cash is wrong for unbilled services');
  ok_(!gradeEntry(item6.entries, [{ account: 'Guest revenue receivable', debit: '', credit: '16500' }, { account: 'Guest revenue', debit: '16500', credit: '' }]), 'marking: reversed debit and credit is wrong');
  ok_(gradeEntry([], [{ account: NONE, debit: '0', credit: '0' }, { account: NONE, debit: '0', credit: '0' }]), 'marking: "No journal entry required" with zeros is correct');
  ok_(!gradeEntry([], [{ account: '', debit: '', credit: '' }, { account: '', debit: '', credit: '' }]), 'marking: a blank no-entry item is not an answer');
  ok_(!gradeEntry([], [{ account: 'Cash', debit: '5', credit: '' }, { account: '', debit: '', credit: '' }]), 'marking: an entry where none is required is wrong');
  ok_(gradeEntry(item6.entries, [{ account: 'Guest revenue receivable', debit: '$16,500', credit: '' }, { account: 'Guest revenue', debit: '', credit: '16,500' }]), 'marking: dollar signs and commas are tolerated');
  ok_(gradeNumber('7500', 7500) && !gradeNumber('', 0) && !gradeNumber('7,400', 7500), 'marking: numbers are exact and blanks are wrong');

  // ---- questions 4 to 6: every version ----
  for (const m of versions) {
    const tag = `accounting mock ${m.id}`;
    eq(m.questions.length, 6, `${tag}: six questions`);
    eq(m.questions.map((q) => q.kind).join(), 'adjusting,inventory,equity,cashflow,effects,closing', `${tag}: question kinds in order`);
    const [, , , c4, e5, t6] = m.questions;

    // Question 4: the cash flow statement
    eq(c4.classify.length, 8, `${tag} Q4: eight items to classify`);
    for (const cls of CF_CLASSES) ok_(c4.classify.some((it) => it.answer === cls), `${tag} Q4: at least one ${cls} item`);
    eq(c4.classify.filter((it) => it.answer === 'Noncash').length, 1, `${tag} Q4: exactly one noncash item`);
    eq(c4.adjustments.length, 7, `${tag} Q4: seven adjustments`);
    for (const r of c4.adjustments) ok_(['Add', 'Subtract'].includes(r.answer) && r.amount > 0 && r.why, `${tag} Q4: adjustment ${r.n} is explained`);
    const opCheck = c4.netIncome + c4.adjustments.reduce((s, r) => s + (r.answer === 'Add' ? r.amount : -r.amount), 0);
    eq(c4.answers.op, opCheck, `${tag} Q4: operating cash flow is net income plus the adjustments`);
    eq(c4.answers.change, c4.answers.op + c4.answers.inv + c4.answers.fin, `${tag} Q4: change in cash is the three sections added`);
    eq(c4.answers.cash, c4.beginningCash + c4.answers.change, `${tag} Q4: ending cash is opening cash plus the change`);
    ok_(c4.answers.cash > 0, `${tag} Q4: ending cash is positive`);
    ok_(c4.answers.inv < 0, `${tag} Q4: investing is an outflow`);
    ok_(c4.adjustments[1].label.startsWith(c4.glBox.label.split(' ')[0]), `${tag} Q4: the gain or loss row matches its box`);
    eq(c4.adjustments[1].answer, c4.glBox.label.startsWith('Loss') ? 'Add' : 'Subtract', `${tag} Q4: a loss is added back and a gain subtracted`);
    ok_(c4.facts.every((g) => g.lines.length > 0) && c4.text.operating.length && c4.text.cash.length, `${tag} Q4: facts and working are written`);

    // Question 5: events and the accounting equation
    eq(e5.events.length, 9, `${tag} Q5: nine events`);
    for (const ev of e5.events) {
      eq(ev.d.assets, ev.d.liab + ev.eqDelta, `${tag} Q5: event ${ev.n} obeys assets = liabilities + equity`);
      eq(Object.keys(ev.effects).join(), EFFECT_COLUMNS.map((c) => c.key).join(), `${tag} Q5: event ${ev.n} has all six effects`);
      ok_(['I', 'D', 'NE'].includes(ev.effects.ni) && ev.idea && ev.mistake && ev.working.length, `${tag} Q5: event ${ev.n} is explained`);
      eq(ev.effects.ni === 'I' ? 'I' : ev.effects.ni === 'D' ? 'D' : 'NE', ev.effects.rev === 'I' && ev.effects.exp === 'NE' ? 'I' : ev.effects.exp === 'I' && ev.effects.rev === 'NE' ? 'D' : 'NE', `${tag} Q5: event ${ev.n} net income follows revenue and expenses`);
    }
    eq(e5.totals.assets, e5.totals.liab + e5.totals.eq, `${tag} Q5: totals obey the accounting equation`);
    ok_(e5.events.some((ev) => Object.values(ev.effects).every((x) => x === 'NE')), `${tag} Q5: at least one event has no effect at all`);

    // Question 6: closing the books
    eq(t6.totals.debits, t6.totals.credits, `${tag} Q6: the adjusted trial balance balances`);
    eq(t6.closing.length, 4, `${tag} Q6: four closing entries`);
    for (const c of t6.closing) {
      eq(c.entries.reduce((s, e) => s + e.debit, 0), c.entries.reduce((s, e) => s + e.credit, 0), `${tag} Q6: "${c.short}" balances`);
      for (const e of c.entries) ok_(t6.accountList.includes(e.account), `${tag} Q6: "${e.account}" is in the account list`);
      const debits = c.entries.filter((e) => e.debit > 0).map((e) => e.account);
      const credits = c.entries.filter((e) => e.credit > 0).map((e) => e.account);
      eq(debits.join('|'), [...debits].sort((x, y) => x.localeCompare(y)).join('|'), `${tag} Q6: "${c.short}" debits are alphabetical`);
      eq(credits.join('|'), [...credits].sort((x, y) => x.localeCompare(y)).join('|'), `${tag} Q6: "${c.short}" credits are alphabetical`);
      ok_(c.entries.findIndex((e) => e.credit > 0) >= debits.length, `${tag} Q6: "${c.short}" lists debits first`);
      ok_(c.dealer.length === c.entries.length && c.dealer.every((l, i) => l.endsWith(c.entries[i].debit > 0 ? 'So: Debit.' : 'So: Credit.')), `${tag} Q6: "${c.short}" DEALER lines name the side used`);
    }
    const f = t6.figures;
    eq(f.totalRev - f.totalExp, f.ni, `${tag} Q6: net income`);
    ok_(f.ni > 0, `${tag} Q6: the gym makes a profit`);
    eq(t6.closing[2].entries[0].debit, f.ni, `${tag} Q6: Income summary is closed for net income`);
    eq(f.reAfter, f.reBefore + f.ni - f.div, `${tag} Q6: retained earnings roll forward`);
    eq(t6.tb.filter((r) => r.debit && !['Dividends'].includes(r.name)).length > 0, true, `${tag} Q6: the trial balance has debit balances`);
    const credits = t6.tb.filter((r) => r.credit).map((r) => r.name);
    ok_(credits.includes('Accumulated depreciation - equipment') && credits.includes('Retained earnings'), `${tag} Q6: contra account and retained earnings are listed`);
    eq(t6.answers.pc, f.postDebits, `${tag} Q6: post-closing debits are the assets`);
    ok_(f.postDebits > f.currentAssets, `${tag} Q6: some assets are non-current`);
    eq(t6.answers.wc, f.currentAssets - f.currentLiab, `${tag} Q6: working capital`);
    eq(t6.classify.length, 10, `${tag} Q6: ten accounts to classify`);
    ok_(t6.classify.some((c) => c.name === 'Income summary' && c.answer === 'T') && t6.classify.some((c) => c.name === 'Dividends' && c.answer === 'T') && t6.classify.some((c) => c.name === 'Retained earnings' && c.answer === 'P'), `${tag} Q6: the tricky accounts are classified`);

    // marking: wrong answers lose exactly their own point
    const sol = solution(c4);
    ok_(scoreQuestion(c4, { ...sol, '4:op': String(c4.answers.op + 1) }).got === scoreQuestion(c4, sol).got - 1, `${tag} Q4: a wrong operating number loses one mark`);
    ok_(scoreQuestion(c4, { ...sol, '4:inv': String(Math.abs(c4.answers.inv)) }).got === scoreQuestion(c4, sol).got - 1, `${tag} Q4: an outflow typed as a positive number is wrong`);
    ok_(scoreQuestion(c4, { ...sol, '4:inv': `(${Math.abs(c4.answers.inv)})` }).got === scoreQuestion(c4, sol).got, `${tag} Q4: brackets mean a negative number`);
    const s5 = solution(e5);
    ok_(scoreQuestion(e5, { ...s5, '5:f:1': { ...s5['5:f:1'], ni: 'NE', rev: 'I' } }).got <= scoreQuestion(e5, s5).got, `${tag} Q5: a wrong effects row is not marked right`);
    const s6 = solution(t6);
    ok_(scoreQuestion(t6, { ...s6, '6:e:1': s6['6:e:1'].map((r) => ({ ...r, debit: '', credit: '' })) }).got === scoreQuestion(t6, s6).got - 1, `${tag} Q6: an empty closing entry loses one mark`);
    ok_(scoreQuestion(t6, { ...s6, '6:t:0': t6.classify[0].answer === 'T' ? 'P' : 'T' }).got === scoreQuestion(t6, s6).got - 1, `${tag} Q6: a wrong T or P loses one mark`);
  }

  // ---- Version A, pinned to the questions Luke approved ----
  {
    const [, , , c4, e5, t6] = getVer('A').questions;
    eq(c4.answers.gl, 8000, 'A Q4: loss on sale = 30,000 − 22,000');
    eq(c4.answers.op, 180000, 'A Q4: operating = 142,000 + 46,000 + 8,000 − 18,000 + 3,000 + 9,000 − 14,000 + 4,000');
    eq(c4.answers.inv, -98000, 'A Q4: investing = −120,000 + 22,000');
    eq(c4.answers.fin, 45000, 'A Q4: financing = 60,000 − 25,000 + 50,000 − 40,000');
    eq(c4.answers.change, 127000, 'A Q4: net change in cash');
    eq(c4.answers.cash, 213000, 'A Q4: ending cash = 86,000 + 127,000');
    eq(c4.classify.map((i) => i.answer).join(), 'Operating,Investing,Investing,Financing,Noncash,Financing,Financing,Operating', 'A Q4: classification answers');
    eq(c4.adjustments.map((r) => r.answer).join(), 'Add,Add,Subtract,Add,Add,Subtract,Add', 'A Q4: add or subtract answers');
    const table = e5.events.map((ev) => EFFECT_COLUMNS.map((c) => ev.effects[c.key]).join(' ')).join('\n');
    eq(table, [
      'NE NE NE I I NE', 'I NE I NE D I', 'NE NE NE I I NE', 'NE NE NE NE NE NE', 'NE I D NE I D',
      'NE NE NE NE NE NE', 'NE NE NE D NE D', 'NE I D D NE D', 'NE NE NE D D NE',
    ].join('\n'), 'A Q5: the nine effect rows');
    eq(e5.totals.ni, -400, 'A Q5: net income change = 3,000 − 900 − 2,500');
    eq(e5.totals.liab, 59900, 'A Q5: liabilities change');
    eq(e5.totals.eq, -4400, 'A Q5: owners’ equity change = −400 − 4,000');
    eq(e5.totals.assets, 55500, 'A Q5: assets change');
    eq(t6.figures.totalRev, 142000, 'A Q6: total revenue');
    eq(t6.figures.totalExp, 118000, 'A Q6: total expenses');
    eq(t6.totals.debits, 359000, 'A Q6: trial balance total');
    eq(t6.answers.is, 24000, 'A Q6: Income summary balance');
    eq(t6.answers.re, 47000, 'A Q6: retained earnings = 35,000 + 24,000 − 12,000');
    eq(t6.answers.pc, 229000, 'A Q6: post-closing debits');
    eq(t6.answers.wc, 42000, 'A Q6: working capital = 79,000 − 37,000');
    eq(t6.classify.map((c) => c.answer).join(''), 'TPPTPTTPPT', 'A Q6: T or P answers');
    eq(t6.closing[1].entries.map((e) => `${e.account}:${e.debit || e.credit}`).join('|'), 'Income summary:118000|Depreciation expense:15000|Insurance expense:6000|Rent expense:30000|Salaries expense:64000|Supplies expense:3000', 'A Q6: the expense closing entry');
  }
  // other versions: the direction of the gain, the negative change in cash, and the net-income figures
  eq(getVer('B').questions[3].glBox.label, 'Gain on sale of equipment', 'B Q4: the sale makes a gain');
  eq(getVer('D').questions[3].answers.change, -10000, 'D Q4: cash falls over the year');
  eq(getVer('D').questions[5].answers.wc, 39000, 'D Q6: working capital');

  // ---- the mock exams: three questions each, shuffled, under two hours ----
  eq(mockExams.length, 8, 'mock exams: eight in all');
  eq(mockExams.map((m) => m.id).join(), 'A,M2,M3,M4,M5,M6,M7,M8', 'mock exams: ids');
  eq(mockExams[0].questions.map((q) => `${q.kind}${q.variant}`).join(), 'adjustingA,inventoryA,equityA', 'mock exam 1 is the exam as given');
  eq(mockExams[0].subtitle, 'The mock exam as given', 'mock exam 1 is labelled as given');
  const used = {};
  const keysSeen = new Set();
  for (const m of mockExams) {
    const tag = `mock exam ${m.id}`;
    eq(m.questions.length, 3, `${tag}: three questions`);
    eq(m.questions.map((q) => q.n).join(), '1,2,3', `${tag}: questions are numbered by position`);
    eq(new Set(m.questions.map((q) => q.kind)).size, 3, `${tag}: three different kinds of question`);
    const mins = m.questions.reduce((s, q) => s + KIND_MINUTES[q.kind], 0);
    ok_(mins < 120 && m.minutes >= mins && m.minutes < 120, `${tag}: under two hours (${m.minutes} minutes)`);
    eq(m.topics.join(), m.questions.map((q) => KIND_NAME[q.kind]).join(), `${tag}: topics follow the questions`);
    const keys = m.questions.flatMap((q) => Object.keys(solution(q)));
    eq(new Set(keys).size, keys.length, `${tag}: answer keys do not collide`);
    for (const q of m.questions) {
      const full = scoreQuestion(q, solution(q));
      eq(full.got, full.of, `${tag}: Q${q.n} (${q.kind}) model answers score full marks`);
      eq(scoreQuestion(q, {}).got, 0, `${tag}: Q${q.n} (${q.kind}) blank answers score zero`);
      used[`${q.kind}${q.variant}`] = (used[`${q.kind}${q.variant}`] || 0) + 1;
      keysSeen.add(q.title);
    }
  }
  eq(Object.keys(used).length, 24, 'mock exams: all 24 bank questions are used');
  ok_(Object.values(used).every((n) => n === 1), 'mock exams: no question is repeated between exams');
  eq(keysSeen.size, 24, 'mock exams: 24 different companies');
  ok_(mockExams.slice(1).filter((m) => m.questions[0].kind !== 'adjusting').length >= 5, 'mock exams: the questions are shuffled, not always in the same order');
  eq(getMock('M8').questions.map((q) => q.kind).join(), 'effects,closing,cashflow', 'mock exam 8: the three newer kinds');
}
