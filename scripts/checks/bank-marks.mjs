// Question-bank marks: setting, changing and clearing marks, counts and scopes, per course.
import { courses } from '../../src/data/index.js';
import { shuffleOptions } from '../../src/lib/shuffleOptions.js';
import { getMarks, setMark, clearMarks, countMarks, inScope, STATUSES, encodeMarks, decodeMarks, applyMarks } from '../../src/lib/bankMarks.js';

export default function ({ eq, ok_ }) {
  const C = 'market-research';
  const ids = ['m1', 'm2', 'm3', 'o1'];
  clearMarks(C);
  eq(Object.keys(getMarks(C)).length, 0, 'bank marks: start empty');
  setMark(C, 'm1', 'ok');
  setMark(C, 'm2', 'review');
  eq(getMarks(C).m1, 'ok', 'bank marks: comfortable is stored');
  eq(getMarks(C).m2, 'review', 'bank marks: review is stored');
  setMark(C, 'm2', 'ok');
  eq(getMarks(C).m2, 'ok', 'bank marks: a mark can be changed');
  setMark(C, 'm3', 'maybe');
  ok_(!('m3' in getMarks(C)), 'bank marks: an unknown status is ignored');
  setMark(C, 'o1', 'review');
  const c = countMarks(getMarks(C), ids);
  eq([c.ok, c.review, c.unmarked].join(','), '2,1,1', 'bank marks: counts split comfortable, review and not marked');
  eq(ids.filter((id) => inScope(getMarks(C), id, 'review')).join(','), 'o1', 'bank marks: review scope');
  eq(ids.filter((id) => inScope(getMarks(C), id, 'unmarked')).join(','), 'm3', 'bank marks: unmarked scope');
  eq(ids.filter((id) => inScope(getMarks(C), id, 'all')).length, 4, 'bank marks: all scope');
  setMark('techway', 'm1', 'review');
  eq(getMarks('techway').m1, 'review', 'bank marks: courses keep separate marks');
  eq(getMarks(C).m1, 'ok', 'bank marks: another course does not change this one');
  setMark(C, 'm1', null);
  ok_(!('m1' in getMarks(C)), 'bank marks: a mark can be cleared');
  clearMarks(C);
  clearMarks('techway');
  eq(Object.keys(getMarks(C)).length, 0, 'bank marks: clearing removes every mark');
  eq(STATUSES.join(','), 'review,ok', 'bank marks: two statuses');

  // Share code: marks survive a round trip, a typo is caught, and a code for another bank is refused.
  const T = 'market-research';
  clearMarks(T);
  const sample = { m1: 'ok', m2: 'review', m137: 'ok', o1: 'review', o52: 'ok', w7: 'review' };
  for (const [id, st] of Object.entries(sample)) setMark(T, id, st);
  const code = encodeMarks(T);
  ok_(code.startsWith('SG1-') && /^SG1-[A-Za-z0-9_-]+$/.test(code), 'share code: text-message safe characters');
  const back = decodeMarks(T, code);
  ok_(back.ok && JSON.stringify(Object.entries(back.marks).sort()) === JSON.stringify(Object.entries(sample).sort()), 'share code: every mark comes back');
  ok_(decodeMarks(T, `https://example.org/app/#/course/${T}/bank/study?code=${encodeURIComponent(code)}`).ok, 'share code: a whole link works too');
  ok_(decodeMarks(T, `  ${code.slice(0, 20)}\n${code.slice(20)} `).ok, 'share code: line breaks and spaces are ignored');
  ok_(!decodeMarks(T, code.slice(0, -3)).ok, 'share code: a cut-off code is refused');
  const flipped = code.slice(0, 12) + (code[12] === 'A' ? 'B' : 'A') + code.slice(13);
  ok_(!decodeMarks(T, flipped).ok, 'share code: a changed character is refused');
  ok_(!decodeMarks('strategy', code).ok, 'share code: a code for another course is refused');
  ok_(!decodeMarks(T, 'hello').ok, 'share code: text that is not a code is refused');
  const empty = decodeMarks(T, encodeMarks(T, {}));
  ok_(empty.ok && Object.keys(empty.marks).length === 0, 'share code: an empty set round-trips');
  clearMarks(T);
  setMark(T, 'm5', 'ok');
  applyMarks(T, { m5: 'review', m6: 'ok' }, 'merge', ['m5', 'm6']);
  eq(JSON.stringify(getMarks(T)), JSON.stringify({ m5: 'review', m6: 'ok' }), 'share code: merge lets the code win');
  applyMarks(T, { m9: 'ok', zz: 'ok' }, 'replace', ['m5', 'm9']);
  eq(JSON.stringify(getMarks(T)), JSON.stringify({ m9: 'ok' }), 'share code: replace swaps the marks and drops ids not in the bank');
  clearMarks(T);

  // Shuffled display keeps the right options marked correct, and does not touch the stored question.
  let moved = 0;
  let total = 0;
  for (const c of courses) {
    for (const b of c.examBank || []) {
      if (!Array.isArray(b.options)) continue;
      const before = JSON.stringify(b);
      for (const seed of [1, 99, 12345]) {
        const v = shuffleOptions(b, seed);
        const sameOptions = [...v.options].sort().join('|') === [...b.options].sort().join('|');
        const rightText = b.answers.map((i) => b.options[i]).sort().join('|');
        const shuffledRight = v.answers.map((i) => v.options[i]).sort().join('|');
        ok_(sameOptions && rightText === shuffledRight && v.answers.length === b.answers.length, `shuffle ${c.id} ${b.id}: same options, same correct ones`);
        ok_(JSON.stringify(shuffleOptions(b, seed)) === JSON.stringify(v), `shuffle ${c.id} ${b.id}: stable for one seed`);
        total += 1;
        if (v.options.join('|') !== b.options.join('|')) moved += 1;
      }
      ok_(JSON.stringify(b) === before, `shuffle ${c.id} ${b.id}: stored question untouched`);
    }
  }
  ok_(moved > total * 0.6, 'shuffle: the order really changes for most questions');
}
