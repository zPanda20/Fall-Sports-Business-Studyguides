// Chapter 20 practice: cost-volume-profit questions in the style of the exercises the instructor posted.
// Three kinds of question, three sets of numbers each (all original, all fictional sports businesses):
//   cvpUnits  one product, work in units: contribution margin per unit, break-even units, units for a target income
//   cvpRatio  one product, work in dollars: contribution margin ratio, break-even sales, target sales, margin of safety, operating income
//   cvpMix    three products: each product's contribution margin ratio, the weighted ratio, break-even and target sales, and which product to push
// Every number is chosen so that each answer is a whole number. The checks recompute them from the facts.
import { money } from './mock-exams.js';

const num = (n) => Math.round(n).toLocaleString('en-US');
const pct = (n) => `${n}%`;

// ------------------------------------------------------------------------------------------------ one product, in units
function buildUnits(c) {
  const cm = c.price - c.variable;
  const be = c.fixed / cm;
  const tgUnits = (c.fixed + c.target) / cm;
  return {
    kind: 'cvpUnits',
    title: 'Break-even and target profit in units',
    company: c.company,
    intro: [c.intro, 'The company sells one product. Its figures are below. All amounts are in U.S. dollars.'],
    table: {
      head: ['Item', 'Amount'],
      rows: [
        ['Sales price per unit', money(c.price)],
        ['Variable cost per unit', money(c.variable)],
        ['Total fixed costs per month', money(c.fixed)],
      ],
    },
    parts: [
      { letter: 'A', text: 'What is the unit contribution margin?', boxes: [{ id: 'cm', label: 'Unit contribution margin', unit: '$', answer: cm }] },
      { letter: 'B', text: 'How many units must be sold each month to break even?', boxes: [{ id: 'be', label: 'Break-even units per month', unit: 'units', answer: be }] },
      { letter: 'C', text: `How many units must be sold each month to earn an operating income of ${money(c.target)}?`, boxes: [{ id: 'tg', label: 'Units for the target income', unit: 'units', answer: tgUnits }] },
    ],
    facts: { price: c.price, variable: c.variable, fixed: c.fixed, target: c.target, cm, be, tgUnits },
    worked: [
      {
        title: 'Part A: unit contribution margin',
        idea: 'Each unit sold keeps some money after its own variable cost. That leftover is the contribution margin, and it pays for the fixed costs first and becomes profit after that.',
        working: [`Unit contribution margin = sales price − variable cost per unit = ${money(c.price)} − ${money(c.variable)} = ${money(cm)}.`],
        mistake: 'Subtracting the fixed costs here. Fixed costs are not per unit, so they do not belong in the unit contribution margin.',
      },
      {
        title: 'Part B: break-even units',
        idea: 'Break-even is the number of units whose total contribution margin exactly covers the fixed costs, so operating income is zero.',
        working: [
          `Break-even units = fixed costs ÷ unit contribution margin = ${money(c.fixed)} ÷ ${money(cm)} = ${num(be)} units.`,
          `Check: ${num(be)} × ${money(cm)} − ${money(c.fixed)} = $0.`,
        ],
        mistake: 'Dividing the fixed costs by the sales price. That ignores the variable cost, so it gives too few units.',
      },
      {
        title: 'Part C: units for the target income',
        idea: 'To earn a target income the contribution margin must cover the fixed costs and the profit you want, so add the target to the fixed costs before dividing.',
        working: [
          `Required units = (fixed costs + target operating income) ÷ unit contribution margin = (${money(c.fixed)} + ${money(c.target)}) ÷ ${money(cm)} = ${money(c.fixed + c.target)} ÷ ${money(cm)} = ${num(tgUnits)} units.`,
          `Check: ${num(tgUnits)} × ${money(cm)} − ${money(c.fixed)} = ${money(c.target)}.`,
          `This is ${num(tgUnits - be)} units above break-even, and ${num(tgUnits - be)} × ${money(cm)} = ${money(c.target)}, the target income.`,
        ],
        mistake: 'Adding the target income to the answer for break-even instead of adding it to the fixed costs.',
      },
    ],
  };
}

// ------------------------------------------------------------------------------------------------ one product, in dollars
function buildRatio(c) {
  const cm = c.price - c.variable;
  const ratio = (cm * 100) / c.price; // percent
  const be = (c.fixed * 100) / ratio;
  const tg = ((c.fixed + c.target) * 100) / ratio;
  const expectedSales = c.expectedUnits * c.price;
  const mos = expectedSales - be;
  const oi = (mos * ratio) / 100;
  return {
    kind: 'cvpRatio',
    title: 'Break-even and target profit in dollars',
    company: c.company,
    intro: [c.intro, 'The company sells one product. Its figures are below. All amounts are in U.S. dollars.'],
    table: {
      head: ['Item', 'Amount'],
      rows: [
        ['Sales price per unit', money(c.price)],
        ['Variable cost per unit', money(c.variable)],
        ['Fixed costs per year', money(c.fixed)],
      ],
    },
    parts: [
      { letter: 'A', text: 'What is the contribution margin ratio?', boxes: [{ id: 'cmr', label: 'Contribution margin ratio', unit: '%', answer: ratio }] },
      { letter: 'B', text: 'What sales volume, in dollars, is needed to break even?', boxes: [{ id: 'be', label: 'Break-even sales', unit: '$', answer: be }] },
      { letter: 'C', text: `What sales volume, in dollars, is needed to earn an annual operating income of ${money(c.target)}?`, boxes: [{ id: 'tg', label: 'Sales for the target income', unit: '$', answer: tg }] },
      { letter: 'D', text: `What is the margin of safety, in dollars, if annual sales total ${num(c.expectedUnits)} units?`, boxes: [{ id: 'mos', label: 'Margin of safety', unit: '$', answer: mos }] },
      { letter: 'E', text: `What is the operating income if annual sales total ${num(c.expectedUnits)} units?`, boxes: [{ id: 'oi', label: 'Operating income', unit: '$', answer: oi }] },
    ],
    facts: { price: c.price, variable: c.variable, fixed: c.fixed, target: c.target, expectedUnits: c.expectedUnits, cm, ratio, be, tg, expectedSales, mos, oi },
    worked: [
      {
        title: 'Part A: contribution margin ratio',
        idea: 'The ratio says how many cents of every sales dollar are left after variable costs. Those cents pay for fixed costs and then become profit.',
        working: [
          `Contribution margin ratio = (sales price − variable cost) ÷ sales price = (${money(c.price)} − ${money(c.variable)}) ÷ ${money(c.price)} = ${money(cm)} ÷ ${money(c.price)} = ${pct(ratio)}.`,
          `So $${((100 - ratio) / 100).toFixed(2)} of each sales dollar covers variable costs and $${(ratio / 100).toFixed(2)} contributes to fixed costs and profit.`,
        ],
        mistake: 'Dividing by the variable cost instead of the sales price. The ratio is always a share of sales.',
      },
      {
        title: 'Part B: break-even sales in dollars',
        idea: 'Break-even in dollars is the sales level where the contribution margin just covers the fixed costs.',
        working: [
          `Break-even sales = fixed costs ÷ contribution margin ratio = ${money(c.fixed)} ÷ ${pct(ratio)} = ${money(be)}.`,
          `In units: ${money(be)} ÷ ${money(c.price)} = ${num(be / c.price)} units. Check: ${num(be / c.price)} × ${money(cm)} − ${money(c.fixed)} = $0.`,
        ],
        mistake: 'Dividing by the ratio written as a whole number, such as 75, instead of 0.75. Divide by 75% (that is, 0.75).',
      },
      {
        title: 'Part C: sales for the target income',
        idea: 'As with units, the contribution margin must cover the fixed costs plus the profit you want.',
        working: [
          `Required sales = (fixed costs + target operating income) ÷ contribution margin ratio = (${money(c.fixed)} + ${money(c.target)}) ÷ ${pct(ratio)} = ${money(c.fixed + c.target)} ÷ ${pct(ratio)} = ${money(tg)}.`,
          `Check: ${money(tg)} × ${pct(ratio)} − ${money(c.fixed)} = ${money(c.target)}.`,
        ],
        mistake: 'Forgetting to add the target income to the fixed costs.',
      },
      {
        title: 'Part D: margin of safety',
        idea: 'The margin of safety is how far sales can fall before the company reaches break-even and starts to lose money.',
        working: [
          `Expected sales = ${num(c.expectedUnits)} units × ${money(c.price)} = ${money(expectedSales)}.`,
          `Margin of safety = expected sales − break-even sales = ${money(expectedSales)} − ${money(be)} = ${money(mos)}.`,
          `That is ${num(mos / c.price)} units, or ${Math.round((mos / expectedSales) * 100)}% of expected sales.`,
        ],
        mistake: 'Using the break-even units in the subtraction. The margin of safety here is asked in dollars.',
      },
      {
        title: 'Part E: operating income',
        idea: 'Only the sales above break-even create profit, and each of those dollars brings in the contribution margin ratio.',
        working: [
          `Contribution format: sales ${money(expectedSales)} − variable costs ${money(c.expectedUnits * c.variable)} = contribution margin ${money(c.expectedUnits * cm)}; less fixed costs ${money(c.fixed)} = operating income ${money(oi)}.`,
          `Shortcut check: margin of safety × contribution margin ratio = ${money(mos)} × ${pct(ratio)} = ${money(oi)}.`,
        ],
        mistake: 'Leaving the fixed costs out. Contribution margin is not operating income until the fixed costs come off.',
      },
    ],
  };
}

// ------------------------------------------------------------------------------------------------ three products
function buildMix(c) {
  const rows = c.products.map((p) => ({ ...p, cm: p.price - p.variable, ratio: ((p.price - p.variable) * 100) / p.price }));
  const weightedTimes100 = rows.reduce((s, r) => s + r.ratio * r.mix, 0); // percent × percent
  const weighted = weightedTimes100 / 100;
  const be = (c.fixed * 100) / weighted;
  const tg = ((c.fixed + c.target) * 100) / weighted;
  const best = rows.reduce((b, r) => (r.ratio > b.ratio ? r : b), rows[0]);
  const bestUnit = rows.reduce((b, r) => (r.cm > b.cm ? r : b), rows[0]);
  const low = rows.reduce((l, r) => (r.ratio < l.ratio ? r : l), rows[0]);
  const names = rows.map((r) => r.name);
  const boxesA = rows.map((r, i) => ({ id: `r${i}`, label: `${r.name}: contribution margin ratio`, unit: '%', answer: r.ratio }));
  boxesA.push({ id: 'w', label: 'Weighted average contribution margin ratio', unit: '%', answer: weighted });
  boxesA.push({ id: 'be', label: 'Break-even sales', unit: '$', answer: be });
  const split = (total) => rows.map((r) => `${r.name} ${money((total * r.mix) / 100)}`).join(', ');
  const cmFor = (total) => rows.map((r) => (total * r.mix * r.ratio) / 10000);
  return {
    kind: 'cvpMix',
    title: 'Break-even with several products',
    company: c.company,
    intro: [
      c.intro,
      `The company sells three products. The sales mix is each product’s share of total sales revenue, and it is assumed to stay the same at every sales level. Annual fixed costs are ${money(c.fixed)}. All amounts are in U.S. dollars.`,
    ],
    table: {
      head: ['Item', ...names],
      rows: [
        ['Unit selling price', ...rows.map((r) => money(r.price))],
        ['Unit variable cost', ...rows.map((r) => money(r.variable))],
        ['Sales mix (share of sales revenue)', ...rows.map((r) => pct(r.mix))],
      ],
    },
    parts: [
      { letter: 'A', text: 'Find each product’s contribution margin ratio and the weighted average ratio. Then compute the total annual sales needed to break even.', boxes: boxesA },
      { letter: 'B', text: `Compute the total annual sales needed to earn an operating income of ${money(c.target)}.`, boxes: [{ id: 'tg', label: 'Sales for the target income', unit: '$', answer: tg }] },
      {
        letter: 'C',
        text: 'The marketing manager wants more operating income without raising total sales or fixed costs. Which product should the company push, so that it makes up a larger share of sales?',
        select: { id: 'push', label: 'Product to push', options: names, answer: best.name },
      },
    ],
    facts: { rows, weighted, be, tg, fixed: c.fixed, target: c.target, best: best.name, bestUnit: bestUnit.name },
    worked: [
      {
        title: 'Part A: ratios, weighted ratio and break-even',
        idea: 'With several products, each dollar of sales earns a different share depending on which product it comes from. The weighted average ratio blends the product ratios using the sales mix, and it is then used just like the single-product ratio.',
        working: [
          ...rows.map((r) => `${r.name}: unit contribution margin ${money(r.price)} − ${money(r.variable)} = ${money(r.cm)}; ratio ${money(r.cm)} ÷ ${money(r.price)} = ${pct(r.ratio)}.`),
          `Weighted average ratio = ${rows.map((r) => `${pct(r.ratio)} × ${pct(r.mix)}`).join(' + ')} = ${rows.map((r) => `${((r.ratio * r.mix) / 100)}%`).join(' + ')} = ${pct(weighted)}.`,
          `Break-even sales = fixed costs ÷ weighted ratio = ${money(c.fixed)} ÷ ${pct(weighted)} = ${money(be)}.`,
          `Check: split ${split(be)}. Contribution margin ${cmFor(be).map((x, i) => `${rows[i].name} ${money(x)}`).join(', ')}, total ${money(cmFor(be).reduce((s, x) => s + x, 0))}, which equals the fixed costs.`,
        ],
        mistake: 'Averaging the three ratios (or the three unit margins) with equal weight. The mix percentages are shares of sales revenue, so they must be used as the weights.',
      },
      {
        title: 'Part B: sales for the target income',
        idea: 'Same method, with the target income added to the fixed costs.',
        working: [
          `Required sales = (fixed costs + target operating income) ÷ weighted ratio = (${money(c.fixed)} + ${money(c.target)}) ÷ ${pct(weighted)} = ${money(c.fixed + c.target)} ÷ ${pct(weighted)} = ${money(tg)}.`,
          `Check: split ${split(tg)}. Contribution margin ${cmFor(tg).map((x, i) => `${rows[i].name} ${money(x)}`).join(', ')}, total ${money(cmFor(tg).reduce((s, x) => s + x, 0))}. Less fixed costs ${money(c.fixed)} = ${money(c.target)}.`,
        ],
        mistake: 'Using the break-even sales as the starting point and adding the target income to it.',
      },
      {
        title: 'Part C: which product to push',
        idea: 'When total sales are held constant, each dollar moved toward a product with a higher contribution margin ratio brings in more contribution. So compare the ratios, not the unit margins.',
        working: [
          `Ratios: ${rows.map((r) => `${r.name} ${pct(r.ratio)}`).join(', ')}. The highest is ${best.name} at ${pct(best.ratio)}.`,
          `The highest unit contribution margin belongs to ${bestUnit.name} (${money(bestUnit.cm)}), but that is per unit sold, not per dollar of sales.`,
          `Example: with ${money(tg)} of sales, moving one percentage point of the mix (${money(tg / 100)}) from ${low.name} to ${best.name} adds ${money(((tg / 100) * (best.ratio - low.ratio)) / 100)} of contribution margin, before any extra promotion cost.`,
          'A real plan would also check demand, capacity and the cost of the marketing needed.',
        ],
        mistake: 'Choosing the product with the biggest unit contribution margin. That answers a different question: profit per unit, not profit per dollar of sales.',
      },
    ],
  };
}

// ------------------------------------------------------------------------------------------------ the numbers
export const CVP_SETS = {
  units: [
    {
      company: 'Pinecrest Sleds',
      intro: 'Pinecrest Sleds is a fictional company that makes a specialized resistance training sled for professional football teams.',
      price: 2400, variable: 900, fixed: 480000, target: 300000,
    },
    {
      company: 'Marathon Machines',
      intro: 'Marathon Machines is a fictional company that makes a commercial treadmill for athletic training centers.',
      price: 5200, variable: 1700, fixed: 1050000, target: 700000,
    },
    {
      company: 'Kestrel Racing Skiffs',
      intro: 'Kestrel Racing Skiffs is a fictional company that builds a lightweight racing skiff for rowing clubs.',
      price: 9500, variable: 3100, fixed: 2240000, target: 1920000,
    },
  ],
  ratio: [
    {
      company: 'Fanfare Games',
      intro: 'Fanfare Games is a fictional company that writes and manufactures sports trivia board games and sells them to sporting goods stores.',
      price: 40, variable: 10, fixed: 420000, target: 300000, expectedUnits: 30000,
    },
    {
      company: 'Boundary Bats',
      intro: 'Boundary Bats is a fictional company that makes a youth baseball bat and sells it to equipment retailers.',
      price: 50, variable: 30, fixed: 280000, target: 160000, expectedUnits: 40000,
    },
    {
      company: 'Slipstream Bottles',
      intro: 'Slipstream Bottles is a fictional company that makes insulated cycling bottles for sports clubs and bike shops.',
      price: 25, variable: 10, fixed: 540000, target: 360000, expectedUnits: 100000,
    },
  ],
  mix: [
    {
      company: 'Kickoff Corner',
      intro: 'Kickoff Corner is a fictional football shop near a stadium. It sells jerseys, match balls and scarves.',
      fixed: 380000, target: 190000,
      products: [
        { name: 'Jerseys', price: 100, variable: 60, mix: 30 },
        { name: 'Match balls', price: 200, variable: 140, mix: 60 },
        { name: 'Scarves', price: 25, variable: 5, mix: 10 },
      ],
    },
    {
      company: 'Trailhead Sports',
      intro: 'Trailhead Sports is a fictional cycling store. It sells helmets, bikes and gloves.',
      fixed: 372000, target: 93000,
      products: [
        { name: 'Helmets', price: 80, variable: 48, mix: 25 },
        { name: 'Bikes', price: 500, variable: 400, mix: 65 },
        { name: 'Gloves', price: 40, variable: 8, mix: 10 },
      ],
    },
    {
      company: 'Rinkside Hockey Shop',
      intro: 'Rinkside Hockey Shop is a fictional store beside an ice rink. It sells sticks, skates and stick tape.',
      fixed: 546000, target: 156000,
      products: [
        { name: 'Sticks', price: 150, variable: 90, mix: 40 },
        { name: 'Skates', price: 400, variable: 280, mix: 50 },
        { name: 'Stick tape', price: 10, variable: 2, mix: 10 },
      ],
    },
  ],
};

export const cvpQuestionBank = {
  cvpUnits: CVP_SETS.units.map(buildUnits),
  cvpRatio: CVP_SETS.ratio.map(buildRatio),
  cvpMix: CVP_SETS.mix.map(buildMix),
};

export const CVP_KINDS = ['cvpUnits', 'cvpRatio', 'cvpMix'];

// Three practice sets of three questions: one of each kind, with new numbers each time.
export const cvpPractice = [0, 1, 2].map((i) => ({
  id: `C${i + 1}`,
  label: `Chapter 20 practice ${i + 1}`,
  subtitle: `${CVP_SETS.units[i].company}, ${CVP_SETS.ratio[i].company} and ${CVP_SETS.mix[i].company}`,
  topics: ['Break-even and target profit in units', 'Break-even and target profit in dollars', 'Break-even with several products'],
  minutes: 40,
  practice: true,
  questions: CVP_KINDS.map((kind, k) => ({ ...cvpQuestionBank[kind][i], n: k + 1, variant: String(i + 1) })),
}));
