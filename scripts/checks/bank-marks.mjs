// Question-bank marks: setting, changing and clearing marks, counts and scopes, per course.
import { getMarks, setMark, clearMarks, countMarks, inScope, STATUSES } from '../../src/lib/bankMarks.js';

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
}
