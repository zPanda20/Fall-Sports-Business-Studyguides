// Chapter 20 practice: every answer is recomputed here from the facts, by a different route, and the marking is tested.
import { cvpPractice, cvpQuestionBank, CVP_SETS, CVP_KINDS } from '../../src/data/accounting/cvp-practice.js';
import { solution, scoreQuestion } from '../../src/lib/mockGrade.js';

export default function ({ eq, ok_ }) {
  // ---- structure ----
  eq(cvpPractice.length, 3, 'cvp practice: three sets');
  eq(cvpPractice.map((m) => m.id).join(), 'C1,C2,C3', 'cvp practice: ids');
  for (const m of cvpPractice) {
    eq(m.questions.map((q) => q.kind).join(), CVP_KINDS.join(), `${m.id}: one question of each kind`);
    eq(m.questions.map((q) => q.n).join(), '1,2,3', `${m.id}: numbered 1 to 3`);
    ok_(m.practice === true, `${m.id}: flagged as practice (no clock)`);
  }
  const companies = [...CVP_SETS.units, ...CVP_SETS.ratio, ...CVP_SETS.mix].map((c) => c.company);
  eq(new Set(companies).size, companies.length, 'cvp practice: every company name is different');

  // ---- one product, in units ----
  CVP_SETS.units.forEach((c, i) => {
    const q = cvpQuestionBank.cvpUnits[i];
    const a = Object.fromEntries(q.parts.flatMap((p) => p.boxes).map((b) => [b.id, b.answer]));
    const profit = (units) => units * c.price - units * c.variable - c.fixed;
    eq(a.cm, c.price - c.variable, `units ${i + 1}: unit contribution margin`);
    ok_(Number.isInteger(a.be) && Number.isInteger(a.tg), `units ${i + 1}: answers are whole units`);
    eq(profit(a.be), 0, `units ${i + 1}: operating income is zero at break-even`);
    eq(profit(a.tg), c.target, `units ${i + 1}: operating income equals the target at the target units`);
    ok_(profit(a.be - 1) < 0 && profit(a.tg - 1) < c.target, `units ${i + 1}: one unit fewer falls short`);
  });

  // ---- one product, in dollars ----
  CVP_SETS.ratio.forEach((c, i) => {
    const q = cvpQuestionBank.cvpRatio[i];
    const a = Object.fromEntries(q.parts.flatMap((p) => p.boxes).map((b) => [b.id, b.answer]));
    const sales = (units) => units * c.price;
    const profit = (units) => units * (c.price - c.variable) - c.fixed;
    ok_(Object.values(a).every(Number.isInteger), `ratio ${i + 1}: every answer is a whole number`);
    eq(a.cmr / 100, (c.price - c.variable) / c.price, `ratio ${i + 1}: contribution margin ratio`);
    eq(profit(a.be / c.price), 0, `ratio ${i + 1}: operating income is zero at break-even sales`);
    eq(profit(a.tg / c.price), c.target, `ratio ${i + 1}: operating income equals the target at the target sales`);
    eq(a.mos, sales(c.expectedUnits) - a.be, `ratio ${i + 1}: margin of safety`);
    eq(a.oi, profit(c.expectedUnits), `ratio ${i + 1}: operating income by the long route`);
    eq(a.oi, (a.mos * a.cmr) / 100, `ratio ${i + 1}: operating income = margin of safety × ratio`);
    ok_(a.mos > 0 && a.tg > a.be, `ratio ${i + 1}: the company is above break-even and the target needs more sales`);
  });

  // ---- three products ----
  CVP_SETS.mix.forEach((c, i) => {
    const q = cvpQuestionBank.cvpMix[i];
    const boxes = Object.fromEntries(q.parts.flatMap((p) => p.boxes || []).map((b) => [b.id, b.answer]));
    const sel = q.parts.find((p) => p.select).select;
    eq(c.products.reduce((s, p) => s + p.mix, 0), 100, `mix ${i + 1}: the sales mix adds to 100%`);
    // contribution at a total sales level, product by product, in cents of whole dollars
    const contribution = (total) => c.products.reduce((s, p) => s + (total * p.mix * (p.price - p.variable)) / (100 * p.price), 0);
    ok_(Object.values(boxes).every(Number.isInteger), `mix ${i + 1}: every answer is a whole number`);
    eq(contribution(boxes.be), c.fixed, `mix ${i + 1}: contribution equals fixed costs at break-even sales`);
    eq(contribution(boxes.tg), c.fixed + c.target, `mix ${i + 1}: contribution equals fixed costs plus target at the target sales`);
    eq(boxes.w, (contribution(1000000) / 1000000) * 100, `mix ${i + 1}: weighted ratio`);
    c.products.forEach((p, k) => eq(boxes[`r${k}`], ((p.price - p.variable) * 100) / p.price, `mix ${i + 1}: ratio of ${p.name}`));
    // the trap: the product with the biggest unit margin is not the one with the best ratio
    const bestRatio = c.products.reduce((b, p) => ((p.price - p.variable) / p.price > (b.price - b.variable) / b.price ? p : b));
    const bestUnit = c.products.reduce((b, p) => (p.price - p.variable > b.price - b.variable ? p : b));
    eq(sel.answer, bestRatio.name, `mix ${i + 1}: push the product with the highest ratio`);
    ok_(bestUnit.name !== bestRatio.name, `mix ${i + 1}: the biggest unit margin is a different product (the trap)`);
    // a plain average of the three ratios would give a different break-even
    const simple = c.products.reduce((s, p) => s + (p.price - p.variable) / p.price, 0) / 3;
    ok_(Math.abs((c.fixed / simple) - boxes.be) > 1, `mix ${i + 1}: a simple average of the ratios gives a different answer`);
  });

  // ---- marking ----
  for (const m of cvpPractice) {
    for (const q of m.questions) {
      const sol = solution(q);
      const keys = Object.keys(sol);
      const full = scoreQuestion(q, sol);
      eq(full.got, full.of, `${m.id} Q${q.n}: the model answers score full marks`);
      eq(full.of, keys.length, `${m.id} Q${q.n}: one mark for each answer`);
      eq(scoreQuestion(q, {}).got, 0, `${m.id} Q${q.n}: a blank answer sheet scores nothing`);
      // numbers typed with commas, dollar signs and spaces still count
      const dressed = Object.fromEntries(Object.entries(sol).map(([k, v]) => [k, /^\d+$/.test(v) ? `$ ${Number(v).toLocaleString('en-US')}` : v]));
      eq(scoreQuestion(q, dressed).got, full.of, `${m.id} Q${q.n}: commas and dollar signs are accepted`);
      // one wrong number loses exactly one mark
      const numericKey = keys.find((k) => /^\d+$/.test(sol[k]));
      eq(scoreQuestion(q, { ...sol, [numericKey]: String(Number(sol[numericKey]) + 1) }).got, full.of - 1, `${m.id} Q${q.n}: one wrong number loses one mark`);
    }
  }
  const ratioQ = cvpPractice[0].questions[1];
  const pctKey = `c${ratioQ.n}:cmr`;
  for (const typed of ['75', '75%', '0.75', ' 75 % ']) {
    eq(scoreQuestion(ratioQ, { ...solution(ratioQ), [pctKey]: typed }).marks[pctKey], true, `percentage typed as "${typed}" is accepted`);
  }
  for (const typed of ['0.075', '7.5', '', 'abc', '750']) {
    eq(scoreQuestion(ratioQ, { ...solution(ratioQ), [pctKey]: typed }).marks[pctKey], false, `percentage typed as "${typed}" is not accepted`);
  }
  const mixQ = cvpPractice[0].questions[2];
  const pushKey = `c${mixQ.n}:push`;
  eq(scoreQuestion(mixQ, { ...solution(mixQ), [pushKey]: 'Match balls' }).marks[pushKey], false, 'the product with the biggest unit margin is marked wrong');
}
