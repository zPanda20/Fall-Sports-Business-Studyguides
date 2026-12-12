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

// ---- Share code: carry a course's marks to another device (no server) -------------------------------------
// Layout (bytes): version(1) courseTag(1) then per id letter: letter(1) highest-number(2) packed 2-bit marks (0 none, 1 review, 2 ok),
// then a CRC-8 of everything before it. Written as URL-safe base64 with a "SG1-" prefix so it survives a text message.
const PREFIX = 'SG1-';
const courseTag = (courseId) => {
  let h = 0x11;
  for (let i = 0; i < courseId.length; i += 1) h = (h * 31 + courseId.charCodeAt(i)) & 0xff;
  return h;
};
const crc8 = (bytes) => {
  let crc = 0;
  for (const b of bytes) {
    crc ^= b;
    for (let i = 0; i < 8; i += 1) crc = crc & 0x80 ? ((crc << 1) ^ 0x07) & 0xff : (crc << 1) & 0xff;
  }
  return crc;
};
const toB64 = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64 = (text) => {
  const pad = text.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(pad + '='.repeat((4 - (pad.length % 4)) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};

export function encodeMarks(courseId, marks = getMarks(courseId)) {
  const groups = {};
  for (const [id, status] of Object.entries(marks)) {
    const m = /^([a-z])(\d{1,4})$/.exec(id);
    if (!m || !STATUSES.includes(status)) continue;
    (groups[m[1]] ||= {})[Number(m[2])] = status === 'review' ? 1 : 2;
  }
  const bytes = [1, courseTag(courseId)];
  for (const letter of Object.keys(groups).sort()) {
    const slots = groups[letter];
    const max = Math.max(...Object.keys(slots).map(Number));
    const packed = new Uint8Array(Math.ceil((max * 2) / 8));
    for (const [n, v] of Object.entries(slots)) {
      const bit = (Number(n) - 1) * 2;
      packed[bit >> 3] |= v << (bit & 7);
    }
    bytes.push(letter.charCodeAt(0), max >> 8, max & 0xff, ...packed);
  }
  bytes.push(crc8(bytes));
  return PREFIX + toB64(bytes);
}

// Accepts the bare code, or a whole link that carries ?code=. Returns { ok, marks } or { ok: false, error }.
export function decodeMarks(courseId, text) {
  let raw = String(text || '').trim();
  const fromLink = /[?&]code=([^&#\s]+)/.exec(raw);
  if (fromLink) raw = decodeURIComponent(fromLink[1]);
  raw = raw.replace(/\s+/g, '');
  const at = raw.indexOf(PREFIX);
  if (at < 0) return { ok: false, error: 'That does not look like a share code. It should start with SG1-.' };
  let bytes;
  try {
    bytes = fromB64(raw.slice(at + PREFIX.length));
  } catch {
    return { ok: false, error: 'That code has characters that should not be there. Copy it again in full.' };
  }
  if (bytes.length < 3 || crc8(bytes.slice(0, -1)) !== bytes[bytes.length - 1]) {
    return { ok: false, error: 'That code looks cut off or changed. Copy it again in full.' };
  }
  if (bytes[0] !== 1) return { ok: false, error: 'That code is from a newer version of the app.' };
  if (bytes[1] !== courseTag(courseId)) return { ok: false, error: 'That code is for a different question bank.' };
  const marks = {};
  let p = 2;
  const end = bytes.length - 1;
  while (p < end) {
    const letter = String.fromCharCode(bytes[p]);
    const max = (bytes[p + 1] << 8) | bytes[p + 2];
    const len = Math.ceil((max * 2) / 8);
    if (!/[a-z]/.test(letter) || p + 3 + len > end) return { ok: false, error: 'That code looks cut off or changed. Copy it again in full.' };
    for (let n = 1; n <= max; n += 1) {
      const bit = (n - 1) * 2;
      const v = (bytes[p + 3 + (bit >> 3)] >> (bit & 7)) & 3;
      if (v === 1) marks[`${letter}${n}`] = 'review';
      else if (v === 2) marks[`${letter}${n}`] = 'ok';
    }
    p += 3 + len;
  }
  return { ok: true, marks };
}

// mode: 'replace' (the code's marks become yours) | 'merge' (keep yours, the code wins where both have a mark).
// validIds, when given, drops marks for questions that are not in this bank.
export function applyMarks(courseId, incoming, mode = 'replace', validIds = null) {
  const keep = (marks) => Object.fromEntries(Object.entries(marks).filter(([id]) => !validIds || validIds.includes(id)));
  const next = mode === 'merge' ? { ...(state[courseId] || {}), ...keep(incoming) } : keep(incoming);
  const all = { ...state };
  if (Object.keys(next).length) all[courseId] = next;
  else delete all[courseId];
  commit(all);
}
