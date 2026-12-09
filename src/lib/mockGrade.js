// Marking for the Accounting mock exams. Pure functions, so the checks can run them in Node.
//
// An exam's answers are kept in one flat object. The keys:
//   Question 1: '1:e:<item>' (rows of an entry), '1:t:<item>' (type), '1:f:<item>' (effects), '1:D', '1:E'
//   Question 2: '2:perUnit', '2:waCogs', '2:waEnd', '2:lifoCogs', '2:lifoEnd', '2:fifoCogs', '2:fifoEnd', '2:gp'
//   Question 3: '3:tx:<index>' (rows of an entry), '3:sh:<class><Field>', '3:eq:<line>'
//   Question 4: '4:c:<item>' (cash flow class), '4:a:<row>' (Add or Subtract), '4:gl', '4:op', '4:inv', '4:fin', '4:cash'
//   Question 5: '5:f:<event>' (six effects), '5:ni', '5:liab', '5:eq', '5:assets'
//   Chapter 20 practice: 'c<n>:<box>' for the boxes of question n, and its one choice
//   Question 6: '6:t:<index>' (T or P), '6:e:<index>' (rows of a closing entry), '6:is', '6:re', '6:pc', '6:wc'
// An entry is graded as a whole (one point). Every other box is one point, except an effects row, which is one point
// when all six effects are right.
import { NONE, EFFECT_COLUMNS } from '../data/accounting/mock-exams.js';

export const ROWS_PER_ENTRY = { 1: 2, 3: 3 };

// Amounts are typed as plain numbers. A leading minus sign, a typographic minus or brackets all mean a negative number.
export const parseAmount = (v) => {
  let s = String(v ?? '').replace(/[$,\s]/g, '').replace(/[−–]/g, '-');
  const bracketed = /^\(.*\)$/.test(s);
  if (bracketed) s = s.slice(1, -1);
  if (s === '') return 0;
  const n = Number(s);
  if (!Number.isFinite(n)) return NaN;
  return bracketed ? -Math.abs(n) : n;
};

const isNone = (a) => !a || a === NONE;

export function gradeEntry(expected, rows) {
  const used = (rows || [])
    .map((r) => ({ account: r.account, debit: parseAmount(r.debit), credit: parseAmount(r.credit) }))
    .filter((r) => !isNone(r.account) || r.debit !== 0 || r.credit !== 0);
  // No entry required: the answer is written out, as the instructions say. A blank row is not an answer.
  if (expected.length === 0) return used.length === 0 && (rows || []).some((r) => r.account === NONE);
  if (used.length !== expected.length) return false;
  const pool = [...used];
  for (const e of expected) {
    const i = pool.findIndex((u) => u.debit === e.debit && u.credit === e.credit && (u.account === e.account || (e.alt || []).includes(u.account)));
    if (i < 0) return false;
    pool.splice(i, 1);
  }
  return true;
}

// A percentage box accepts 75, 75% or 0.75. Every other box takes a plain number.
export function gradeCvp(value, box) {
  if (box.unit !== '%') return gradeNumber(value, box.answer);
  const raw = String(value ?? '').replace('%', '').trim();
  if (raw === '') return false;
  const n = parseAmount(raw);
  return Number.isFinite(n) && (Math.abs(n - box.answer) < 1e-9 || (n > 0 && n <= 1 && Math.abs(n * 100 - box.answer) < 1e-9));
}

export function gradeNumber(value, expected, tolerance = 0) {
  if (String(value ?? '').trim() === '') return false;
  const n = parseAmount(value);
  return Number.isFinite(n) && Math.abs(n - expected) <= tolerance;
}

// ---- the expected answer to every box, in the same shape the answers are stored in ----
export function solution(q) {
  const out = {};
  const rowsOf = (entries, count) => {
    const rows = entries.length
      ? entries.map((e) => ({ account: e.account, debit: e.debit ? String(e.debit) : '', credit: e.credit ? String(e.credit) : '' }))
      : [{ account: NONE, debit: '0', credit: '0' }, { account: NONE, debit: '0', credit: '0' }];
    while (rows.length < count) rows.push({ account: '', debit: '', credit: '' });
    return rows;
  };
  if (q.kind === 'adjusting') {
    for (const it of q.items) {
      out[`1:e:${it.n}`] = rowsOf(it.entries, ROWS_PER_ENTRY[1]);
      out[`1:t:${it.n}`] = it.type;
      out[`1:f:${it.n}`] = { ...it.effects };
    }
    out['1:D'] = String(q.partD.answer);
    out['1:E'] = String(q.partE.answer);
  } else if (q.kind === 'inventory') {
    const a = q.answers;
    for (const k of ['perUnit', 'waCogs', 'waEnd', 'lifoCogs', 'lifoEnd', 'fifoCogs', 'fifoEnd']) out[`2:${k}`] = String(a[k]);
    out['2:gp'] = String(a.gpDiff);
  } else if (q.kind === 'equity') {
    q.transactions.forEach((t, i) => { out[`3:tx:${i}`] = rowsOf(t.entries, ROWS_PER_ENTRY[3]); });
    const s = q.shareTable;
    for (const [cls, row] of [['pref', s.preferred], ['com', s.common]]) {
      out[`3:sh:${cls}Par`] = String(row.par);
      out[`3:sh:${cls}Auth`] = String(row.authorized);
      out[`3:sh:${cls}Issued`] = String(row.issued);
    }
    const e = q.equity;
    out['3:eq:pref'] = String(e.prefStock);
    out['3:eq:common'] = String(e.commonStock);
    out['3:eq:apicCommon'] = String(e.apicCommon);
    if (q.hasPrefPremium) out['3:eq:apicPref'] = String(e.apicPref);
    out['3:eq:paidIn'] = String(e.totalPaidIn);
    out['3:eq:re'] = String(e.retained);
    out['3:eq:total'] = String(e.total);
  } else if (q.kind === 'cashflow') {
    q.classify.forEach((it) => { out[`4:c:${it.n}`] = it.answer; });
    q.adjustments.forEach((r) => { out[`4:a:${r.n}`] = r.answer; });
    for (const k of ['gl', 'op', 'inv', 'fin', 'cash']) out[`4:${k}`] = String(q.answers[k]);
  } else if (q.kind === 'effects') {
    q.events.forEach((e) => { out[`5:f:${e.n}`] = { ...e.effects }; });
    for (const k of ['ni', 'liab', 'eq', 'assets']) out[`5:${k}`] = String(q.totals[k]);
  } else if (q.kind.startsWith('cvp')) {
    for (const part of q.parts) {
      for (const b of part.boxes || []) out[`c${q.n}:${b.id}`] = String(b.answer);
      if (part.select) out[`c${q.n}:${part.select.id}`] = part.select.answer;
    }
  } else if (q.kind === 'closing') {
    q.classify.forEach((it, i) => { out[`6:t:${i}`] = it.answer; });
    q.closing.forEach((c, i) => { out[`6:e:${i}`] = rowsOf(c.entries, c.rows); });
    for (const k of ['is', 're', 'pc', 'wc']) out[`6:${k}`] = String(q.answers[k]);
  }
  return out;
}

// ---- marking ----
// Returns { got, of, marks: { key: true|false } } for one question.
export function scoreQuestion(q, answers) {
  const marks = {};
  if (q.kind === 'adjusting') {
    for (const it of q.items) {
      marks[`1:e:${it.n}`] = gradeEntry(it.entries, answers[`1:e:${it.n}`]);
      marks[`1:t:${it.n}`] = answers[`1:t:${it.n}`] === it.type;
      const f = answers[`1:f:${it.n}`] || {};
      marks[`1:f:${it.n}`] = EFFECT_COLUMNS.every((c) => f[c.key] === it.effects[c.key]);
    }
    marks['1:D'] = gradeNumber(answers['1:D'], q.partD.answer);
    marks['1:E'] = gradeNumber(answers['1:E'], q.partE.answer);
  } else if (q.kind === 'inventory' || q.kind === 'equity') {
    const sol = solution(q);
    for (const key of Object.keys(sol)) {
      if (key.startsWith('3:tx:')) {
        const i = Number(key.split(':')[2]);
        marks[key] = gradeEntry(q.transactions[i].entries, answers[key]);
      } else {
        marks[key] = gradeNumber(answers[key], Number(sol[key]), key === '2:perUnit' ? 1 : 0);
      }
    }
  } else if (q.kind === 'cashflow') {
    for (const it of q.classify) marks[`4:c:${it.n}`] = answers[`4:c:${it.n}`] === it.answer;
    for (const r of q.adjustments) marks[`4:a:${r.n}`] = answers[`4:a:${r.n}`] === r.answer;
    for (const k of ['gl', 'op', 'inv', 'fin', 'cash']) marks[`4:${k}`] = gradeNumber(answers[`4:${k}`], q.answers[k]);
  } else if (q.kind === 'effects') {
    for (const e of q.events) {
      const f = answers[`5:f:${e.n}`] || {};
      marks[`5:f:${e.n}`] = EFFECT_COLUMNS.every((c) => f[c.key] === e.effects[c.key]);
    }
    for (const k of ['ni', 'liab', 'eq', 'assets']) marks[`5:${k}`] = gradeNumber(answers[`5:${k}`], q.totals[k]);
  } else if (q.kind.startsWith('cvp')) {
    for (const part of q.parts) {
      for (const b of part.boxes || []) marks[`c${q.n}:${b.id}`] = gradeCvp(answers[`c${q.n}:${b.id}`], b);
      if (part.select) marks[`c${q.n}:${part.select.id}`] = answers[`c${q.n}:${part.select.id}`] === part.select.answer;
    }
  } else if (q.kind === 'closing') {
    q.classify.forEach((it, i) => { marks[`6:t:${i}`] = answers[`6:t:${i}`] === it.answer; });
    q.closing.forEach((c, i) => { marks[`6:e:${i}`] = gradeEntry(c.entries, answers[`6:e:${i}`]); });
    for (const k of ['is', 're', 'pc', 'wc']) marks[`6:${k}`] = gradeNumber(answers[`6:${k}`], q.answers[k]);
  }
  const keys = Object.keys(marks);
  return { got: keys.filter((k) => marks[k]).length, of: keys.length, marks };
}
