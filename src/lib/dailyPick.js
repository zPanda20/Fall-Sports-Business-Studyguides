// Daily quiz: choosing the questions. Pure functions only (no browser APIs), so the checks can run them in Node.
//
// The rules:
//  - Questions come from every course that has an exam, one pool each, mixed together.
//  - Each course gets a share of the quiz. By default the shares are even, so a quiz of 5 has one question from each of five courses,
//    10 has two each, and so on. The student can change the shares (the course sliders); a course at 0% is left out.
//  - Within a course, the questions you have never seen come first. Then the ones you saw longest ago.
//    That is what makes every daily quiz different from the last, until you have seen every question.
//  - About a third of a quiz brings back questions you got wrong on an earlier day (spaced repetition).
//  - "Focus on my bookmarks" limits the pool to topics you bookmarked, and tops up from the rest if there are too few.
import { courses, topics } from '../data/index.js';

export const SIZES = [5, 10, 15];

// ---- days ----
const pad = (n) => String(n).padStart(2, '0');
export const dateKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
// Whole days since 1970 for a local date key, so "yesterday" is always exactly one less (daylight saving safe).
export const dayNumber = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
};
export const keyFromDayNumber = (n) => new Date(n * 86400000).toISOString().slice(0, 10);

// ---- random ----
export function seeded(seed) {
  let s = 0;
  for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
export function shuffled(list, rnd = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---- the catalog: every question that can appear, in one shape ----
// { key, courseId, courseShort, topicId, topicTitle, q, options[], answers[], multi, explanation, review }
let cached = null;
export function buildCatalog() {
  if (cached) return cached;
  const items = [];
  for (const c of courses.filter((x) => !x.noExam)) {
    const ts = topics.filter((t) => t.course === c.id);
    const titleOf = Object.fromEntries(ts.map((t) => [t.id, t.title]));
    for (const t of ts) {
      // Market Research: the daily quiz uses only the real exam bank, not the topic practice questions.
      if (c.bankExam) break;
      for (const q of t.questions || []) {
        if (q.type !== 'mcq' || !Array.isArray(q.options) || q.options.length < 2) continue;
        items.push({
          key: `${t.id}:${q.id}`, courseId: c.id, courseShort: c.short, topicId: t.id, topicTitle: t.title,
          q: q.q, options: q.options, answers: [q.answer], multi: false, explanation: q.explanation, review: q.review,
        });
      }
    }
    // Exam-style bank (Business Strategy, Market Research): single answer and "choose ALL correct answers" questions. Open-ended items have no options and are skipped.
    for (const b of c.examBank || []) {
      if (!Array.isArray(b.options) || !Array.isArray(b.answers) || !titleOf[b.topic]) continue;
      items.push({
        key: `bank:${b.id}`, courseId: c.id, courseShort: c.short, topicId: b.topic, topicTitle: titleOf[b.topic],
        q: b.q, options: b.options, answers: b.answers, multi: b.answers.length > 1, explanation: b.explanation, review: b.review,
      });
    }
  }
  cached = items;
  return items;
}

// ---- course shares ----
// shares: { courseId: whole percent }, adding up to 100. Used for the course sliders and for the draw.
export function evenShares(ids) {
  const out = {};
  if (!ids.length) return out;
  const base = Math.floor(100 / ids.length);
  let extra = 100 - base * ids.length;
  for (const id of ids) out[id] = base + (extra-- > 0 ? 1 : 0);
  return out;
}
const sumOf = (o, ids) => ids.reduce((t, id) => t + (o[id] || 0), 0);
// Stored shares are only trusted if they cover exactly today's courses and add up to 100. Otherwise: even.
export function normalizeShares(raw, ids) {
  if (!raw || typeof raw !== 'object') return evenShares(ids);
  const ok = ids.every((id) => Number.isFinite(raw[id]) && raw[id] >= 0 && raw[id] <= 100) && sumOf(raw, ids) === 100;
  return ok ? Object.fromEntries(ids.map((id) => [id, Math.round(raw[id])])) : evenShares(ids);
}
export const isEven = (shares, ids) => {
  const even = evenShares(ids);
  return ids.every((id) => shares[id] === even[id]);
};
// Move one course's share to `value` and spread the rest over the other courses in proportion to what they had,
// so the total stays 100. A course already at 0 stays at 0 unless every other course is also at 0.
export function rebalance(shares, id, value, ids) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  const others = ids.filter((x) => x !== id);
  const out = { [id]: v };
  if (!others.length) return { [id]: 100 };
  const remaining = 100 - v;
  const total = sumOf(shares, others);
  const raw = others.map((x) => (total > 0 ? ((shares[x] || 0) * remaining) / total : remaining / others.length));
  const floors = raw.map(Math.floor);
  let left = remaining - floors.reduce((a, b) => a + b, 0);
  const order = raw.map((r, i) => [r - floors[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (const [, i] of order) if (left-- > 0) floors[i] += 1;
  others.forEach((x, i) => { out[x] = floors[i]; });
  return Object.fromEntries(ids.map((x) => [x, out[x]]));
}

// How many questions each course gets in a quiz of n. Shares are turned into whole numbers at random in proportion
// to what is left over, so over many days each course gets its share. capacity = how many questions each course has to give.
export function allocate(n, shares, capacity, rnd = Math.random) {
  const ids = Object.keys(capacity).filter((id) => capacity[id] > 0 && (shares[id] || 0) > 0);
  const quota = Object.fromEntries(ids.map((id) => [id, 0]));
  const active = new Set(ids);
  let left = n;
  while (left > 0 && active.size) {
    const tw = [...active].reduce((t, id) => t + shares[id], 0);
    const ideal = (id) => (left * shares[id]) / tw;
    const full = [...active].find((id) => quota[id] + ideal(id) > capacity[id]);
    if (full) {
      left -= capacity[full] - quota[full];
      quota[full] = capacity[full];
      active.delete(full);
      continue;
    }
    const frac = new Map();
    let used = 0;
    for (const id of active) {
      const f = Math.floor(ideal(id));
      quota[id] += f;
      used += f;
      frac.set(id, ideal(id) - f);
    }
    let extra = left - used;
    while (extra > 0) {
      const open = [...active].filter((id) => quota[id] < capacity[id]);
      if (!open.length) break;
      const weights = open.map((id) => Math.max(frac.get(id) || 0, 1e-9));
      let r = rnd() * weights.reduce((a, b) => a + b, 0);
      let k = 0;
      while (k < open.length - 1 && r >= weights[k]) r -= weights[k++];
      quota[open[k]] += 1;
      frac.set(open[k], 0);
      extra--;
    }
    break;
  }
  return quota;
}

// ---- the draw ----
// seen:   { key: dayNumber }  when each question was last used (missing = never)
// missed: { key: { day } }    questions answered wrongly and not yet answered right since
// Returns { keys, reviewCount, reviewKeys, toppedUp } where toppedUp is how many questions came from outside the focus topics.
export function pickQuestions({ catalog = buildCatalog(), size, focusTopicIds = null, seen = {}, missed = {}, day, rnd = Math.random, shares = null }) {
  const focused = focusTopicIds && focusTopicIds.length ? catalog.filter((i) => focusTopicIds.includes(i.topicId)) : null;
  const take = (pool, n, exclude) => {
    const chosen = [];
    // Which courses can give questions here, and how many each is allowed (their share of the quiz).
    const pools = new Map();
    for (const i of pool) {
      if (exclude.has(i.key)) continue;
      if (!pools.has(i.courseId)) pools.set(i.courseId, []);
      pools.get(i.courseId).push(i);
    }
    const capacity = Object.fromEntries([...pools].map(([id, list]) => [id, list.length]));
    let weights = shares || evenShares(Object.keys(capacity));
    // If every course that has questions here is at 0%, ignore the shares rather than return an empty quiz.
    if (!Object.keys(capacity).some((id) => (weights[id] || 0) > 0)) weights = evenShares(Object.keys(capacity));
    const quota = allocate(n, weights, capacity, rnd);
    const count = (id) => chosen.filter((i) => i.courseId === id).length;
    // 1. Questions to revisit: missed on an earlier day, oldest first. They count towards their course's share.
    const due = pool
      .filter((i) => !exclude.has(i.key) && missed[i.key] && missed[i.key].day < day && (quota[i.courseId] || 0) > 0)
      .sort((a, b) => missed[a.key].day - missed[b.key].day || rnd() - 0.5);
    const reviewQuota = Math.min(due.length, Math.floor(n / 3));
    for (const i of due) {
      if (chosen.length >= reviewQuota) break;
      if (count(i.courseId) < quota[i.courseId]) chosen.push(i);
    }
    const reviewKeys = chosen.map((i) => i.key);
    // 2. The rest of each course's share: the least recently seen questions come first.
    const used = new Set([...exclude, ...reviewKeys]);
    for (const [id, list] of pools) {
      const need = (quota[id] || 0) - count(id);
      if (need <= 0) continue;
      const tiebreak = new Map(list.map((i) => [i.key, rnd()]));
      const queue = list
        .filter((i) => !used.has(i.key))
        .sort((a, b) => (seen[a.key] ?? -1) - (seen[b.key] ?? -1) || tiebreak.get(a.key) - tiebreak.get(b.key));
      for (const i of queue.slice(0, need)) chosen.push(i);
    }
    return { chosen, reviewCount: reviewKeys.length, reviewKeys };
  };

  if (!focused) {
    const { chosen, reviewCount, reviewKeys } = take(catalog, size, new Set());
    return { keys: shuffled(chosen.map((i) => i.key), rnd), reviewCount, reviewKeys, toppedUp: 0 };
  }
  const first = take(focused, size, new Set());
  let chosen = first.chosen;
  let toppedUp = 0;
  if (chosen.length < size) {
    const rest = take(catalog, size - chosen.length, new Set(chosen.map((i) => i.key)));
    toppedUp = rest.chosen.length;
    chosen = [...chosen, ...rest.chosen];
  }
  return { keys: shuffled(chosen.map((i) => i.key), rnd), reviewCount: first.reviewCount, reviewKeys: first.reviewKeys, toppedUp };
}

// A random display order for one question's options (positions of the original options).
export const optionOrder = (n, rnd = Math.random) => shuffled(Array.from({ length: n }, (_, i) => i), rnd);

export const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
