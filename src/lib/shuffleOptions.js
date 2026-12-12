// Shuffle a multiple-choice question's options for display, and keep `answers` pointing at the same options.
// The order is stable while a page stays open (so nothing jumps when you tick a box or mark a question) and
// different the next time the page loads. Stored data is never changed.
const SEED = Math.floor(Math.random() * 2 ** 31);

function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleOptions(b, seed = SEED) {
  if (!Array.isArray(b.options) || b.options.length < 2) return b;
  const next = rng(hash(String(b.id)) ^ seed);
  const order = b.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    ...b,
    options: order.map((i) => b.options[i]),
    answers: order.map((old, pos) => (b.answers.includes(old) ? pos : -1)).filter((p) => p >= 0),
  };
}
