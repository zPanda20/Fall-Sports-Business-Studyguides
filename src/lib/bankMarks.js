import { useSyncExternalStore } from 'react';

// Question-bank marks: while going through a bank, a student flags each question as "review" (needs more work)
// or "ok" (comfortable). Stored only in this browser (localStorage), one set per course.
const KEY = 'sbsg:bankmarks:v1';
export const STATUSES = ['review', 'ok'];
const EMPTY = Object.freeze({});

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const out = {};
    if (parsed && typeof parsed === 'object') {
      for (const [course, marks] of Object.entries(parsed)) {
        if (!marks || typeof marks !== 'object') continue;
        const clean = {};
        for (const [id, status] of Object.entries(marks)) if (STATUSES.includes(status)) clean[id] = status;
        if (Object.keys(clean).length) out[course] = clean;
      }
    }
    return out;
  } catch {
    return {};
  }
}

let state = load();
const listeners = new Set();

function commit(next) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage can be blocked (private mode). Marks still work for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const getMarks = (courseId) => state[courseId] || EMPTY;
export function useBankMarks(courseId) {
  return useSyncExternalStore(subscribe, () => state[courseId] || EMPTY);
}

// status: 'review' | 'ok' | null (null removes the mark)
export function setMark(courseId, id, status) {
  const current = state[courseId] || {};
  if (status === null || status === undefined) {
    if (!(id in current)) return;
    const { [id]: _gone, ...rest } = current;
    const next = { ...state };
    if (Object.keys(rest).length) next[courseId] = rest;
    else delete next[courseId];
    commit(next);
    return;
  }
  if (!STATUSES.includes(status) || current[id] === status) return;
  commit({ ...state, [courseId]: { ...current, [id]: status } });
}

export function clearMarks(courseId) {
  if (!state[courseId]) return;
  const next = { ...state };
  delete next[courseId];
  commit(next);
}

// Counts for a list of question ids.
export function countMarks(marks, ids) {
  let review = 0;
  let ok = 0;
  for (const id of ids) {
    if (marks[id] === 'review') review += 1;
    else if (marks[id] === 'ok') ok += 1;
  }
  return { review, ok, unmarked: ids.length - review - ok };
}

// scope: 'all' | 'unmarked' | 'review' | 'ok'
export const inScope = (marks, id, scope) =>
  scope === 'all' ? true : scope === 'unmarked' ? !marks[id] : marks[id] === scope;
