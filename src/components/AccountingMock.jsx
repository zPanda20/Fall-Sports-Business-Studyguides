import { useEffect, useMemo, useState } from 'react';
import { ADJ_TYPES, EFFECT_COLUMNS, NONE, money } from '../data/accounting/mock-exams.js';
import { ROWS_PER_ENTRY, scoreQuestion } from '../lib/mockGrade.js';
import { recordExam } from '../lib/progress.js';
import { EntryTable, Explain, EffectChips, DealerBox } from './MockExplain.jsx';

const KEY = (id) => `sbsg:accmock:v1:${id}`;
const blankRows = (n) => Array.from({ length: n }, () => ({ account: '', debit: '', credit: '' }));
const short = (text) => {
  const first = text.split(/(?<=\.)\s/)[0];
  return first.length > 78 ? `${first.slice(0, 75).trim()}…` : first;
};
const shortDate = (t) => t.replace(/, 20\d\d$/, '');

function load(id) {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY(id)) || 'null');
    if (raw && typeof raw === 'object') return { answers: raw.answers || {}, checked: raw.checked || {} };
  } catch { /* storage can be unavailable */ }
  return { answers: {}, checked: {} };
}

// ---------------------------------------------------------------------------------------- answer boxes
function NumberBox({ id, label, answers, set, locked, mark, correct, wide }) {
  const state = locked ? (mark ? 'ok' : 'bad') : '';
  return (
    <label className={`mock-num ${state}${wide ? ' wide' : ''}`}>
      <span className="mock-num-label">{label}</span>
      <span className="mock-num-box">
        <span aria-hidden="true">$</span>
        <input
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={answers[id] ?? ''}
          disabled={locked}
          onChange={(e) => set(id, e.target.value)}
          aria-label={`${label}, in dollars`}
        />
      </span>
      {locked && !mark && <span className="mock-correct-inline">Correct: {money(correct)}</span>}
      {locked && mark && <span className="mock-correct-inline good">Correct</span>}
    </label>
  );
}

function PlainNumber({ id, label, answers, set, locked, mark, correct, dollars = true }) {
  return (
    <NumberBox id={id} label={label} answers={answers} set={set} locked={locked} mark={mark} correct={correct} wide />
  );
}

function EntryInput({ id, count, accounts, answers, set, locked, mark, expected, label }) {
  const rows = answers[id] || blankRows(count);
  const upd = (i, patch) => set(id, rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  return (
    <div className={`mock-entry-input${locked ? (mark ? ' ok' : ' bad') : ''}`}>
      {rows.map((r, i) => (
        <div className="mock-row" key={i}>
          <select aria-label={`${label}, row ${i + 1}, account`} value={r.account} disabled={locked} onChange={(e) => upd(i, { account: e.target.value })}>
            <option value="">Choose an account</option>
            {accounts.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
          <input type="text" inputMode="decimal" autoComplete="off" placeholder="Debit" aria-label={`${label}, row ${i + 1}, debit`} value={r.debit} disabled={locked} onChange={(e) => upd(i, { debit: e.target.value })} />
          <input type="text" inputMode="decimal" autoComplete="off" placeholder="Credit" aria-label={`${label}, row ${i + 1}, credit`} value={r.credit} disabled={locked} onChange={(e) => upd(i, { credit: e.target.value })} />
        </div>
      ))}
      {locked && (
        <div className="mock-verdict" aria-live="polite">
          <strong>{mark ? 'Correct.' : 'Not quite. The entry is:'}</strong>
          {!mark && <EntryTable entries={expected} />}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------------------- question 1
function Question1({ q, answers, set, locked, marks }) {
  const effectsOptions = ['I', 'D', 'NE'];
  return (
    <>
      {q.intro.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <section className="mock-part" aria-label="Part A">
        <h3>A. Adjusting entries</h3>
        <p className="meta">Prepare each adjusting entry at December 31, 2026. Choose one account on each row and enter the amount. Enter amounts without dollar signs or thousands separators. If no entry is required, choose “{NONE}” in both account fields and enter 0 in the two amount fields.</p>
        <div className="stack">
          {q.items.map((it) => (
            <article key={it.n} className="mock-item nm-inset">
              <p className="mock-item-text"><b>{it.n}.</b> {it.text}</p>
              <EntryInput
                id={`1:e:${it.n}`}
                count={ROWS_PER_ENTRY[1]}
                accounts={q.accounts}
                answers={answers}
                set={set}
                locked={locked}
                mark={marks[`1:e:${it.n}`]}
                expected={it.entries}
                label={`Item ${it.n}`}
              />
            </article>
          ))}
        </div>
      </section>

      <section className="mock-part" aria-label="Part B">
        <h3>B. Types of adjusting entries</h3>
        <p className="meta">For each item, choose the adjustment type.</p>
        <div className="mock-grid2">
          {q.items.map((it) => {
            const ok = marks[`1:t:${it.n}`];
            return (
              <label key={it.n} className={`mock-field${locked ? (ok ? ' ok' : ' bad') : ''}`}>
                <span><b>{it.n}.</b> {short(it.text)}</span>
                <select value={answers[`1:t:${it.n}`] || ''} disabled={locked} onChange={(e) => set(`1:t:${it.n}`, e.target.value)}>
                  <option value="">Choose a type</option>
                  {ADJ_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                {locked && !ok && <span className="mock-correct-inline">Correct: {it.type}</span>}
              </label>
            );
          })}
        </div>
      </section>

      <section className="mock-part" aria-label="Part C">
        <h3>C. Financial statement effects</h3>
        <p className="meta">Indicate how each December adjustment affects total revenue, total expenses, net income, assets, liabilities and owners’ equity. I = increase, D = decrease, NE = no effect.</p>
        <div className="mock-scroll">
          <table className="mock-effects-table">
            <thead>
              <tr>
                <th scope="col">Item</th>
                {EFFECT_COLUMNS.map((c) => (
                  <th key={c.key} scope="col">{c.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {q.items.map((it) => {
                const id = `1:f:${it.n}`;
                const ok = marks[id];
                const cur = answers[id] || {};
                return (
                  <tr key={it.n} className={locked ? (ok ? 'ok' : 'bad') : ''}>
                    <th scope="row">{it.n}</th>
                    {EFFECT_COLUMNS.map((c) => (
                      <td key={c.key}>
                        <select aria-label={`Item ${it.n}, ${c.label}`} value={cur[c.key] || ''} disabled={locked} onChange={(e) => set(id, { ...cur, [c.key]: e.target.value })}>
                          <option value="">–</option>
                          {effectsOptions.map((o) => (
                            <option key={o} value={o}>{o}</option>
                          ))}
                        </select>
                        {locked && !ok && cur[c.key] !== it.effects[c.key] && <span className="mock-cell-fix">{it.effects[c.key]}</span>}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mock-part" aria-label="Part D">
        <h3>D. Interest expense for the year</h3>
        <p>Determine the total interest expense for the year ended December 31, 2026, on the {money(q.partD.amountDue)} bank loan obtained on {shortDate(q.partD.startText)}. Refer to item {q.partD.itemN}.</p>
        <PlainNumber id="1:D" label="Amount" answers={answers} set={set} locked={locked} mark={marks['1:D']} correct={q.partD.answer} />
      </section>

      <section className="mock-part" aria-label="Part E">
        <h3>E. Buildings book value</h3>
        <p>Determine the book value of the buildings to be reported in the December 31, 2026 balance sheet after recording the December depreciation adjustment. Refer to item {q.partE.itemN}.</p>
        <PlainNumber id="1:E" label="Amount" answers={answers} set={set} locked={locked} mark={marks['1:E']} correct={q.partE.answer} />
      </section>
    </>
  );
}

function Worked1({ q }) {
  return (
    <div className="stack">
      {q.items.map((it) => (
        <details key={it.n} className="mock-worked">
          <summary>Item {it.n}: {it.type}</summary>
          <Explain idea={it.idea} working={it.working} mistake={it.mistake}>
            <p><strong>Type. </strong>{it.typeWhy}</p>
            <EntryTable entries={it.entries} />
            <DealerBox lines={it.dealer} />
            <EffectChips effects={it.effects} />
          </Explain>
        </details>
      ))}
      <details className="mock-worked">
        <summary>Part D: interest expense for the year</summary>
        <Explain working={q.partD.working} mistake={q.partD.mistake} />
      </details>
      <details className="mock-worked">
        <summary>Part E: buildings book value</summary>
        <Explain working={q.partE.working} mistake={q.partE.mistake} />
      </details>
    </div>
  );
}

// ---------------------------------------------------------------------------------------- question 2
function Question2({ q, answers, set, locked, marks }) {
  const a = q.answers;
  const box = (id, label, correct) => <NumberBox key={id} id={id} label={label} answers={answers} set={set} locked={locked} mark={marks[id]} correct={correct} />;
  return (
    <>
      {q.intro.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <div className="mock-scroll">
        <table className="mock-data-table">
          <thead>
            <tr>
              <th scope="col">Inventory / purchase</th>
              <th scope="col">Number of units</th>
              <th scope="col">Cost per unit ($)</th>
              <th scope="col">Total cost ($)</th>
            </tr>
          </thead>
          <tbody>
            {q.rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>{r.units}</td>
                <td>{r.cost.toLocaleString('en-US')}</td>
                <td>{r.total.toLocaleString('en-US')}</td>
              </tr>
            ))}
            <tr className="total">
              <th scope="row">Goods available for sale</th>
              <td>{q.available.units}</td>
              <td />
              <td>{q.available.total.toLocaleString('en-US')}</td>
            </tr>
            <tr>
              <th scope="row">Inventory, December 31</th>
              <td>{q.endUnits}</td>
              <td />
              <td />
            </tr>
          </tbody>
        </table>
      </div>
      <section className="mock-part">
        <h3>Required</h3>
        <p>Determine cost of goods sold for the year and ending inventory at December 31 under the weighted-average, LIFO and FIFO methods. Enter numerical answers in whole dollars, without currency symbols or thousands separators.</p>
        <h4>Weighted-average method</h4>
        <div className="mock-grid3">
          {box('2:perUnit', 'Per unit cost', a.perUnit)}
          {box('2:waCogs', 'Cost of goods sold', a.waCogs)}
          {box('2:waEnd', 'Ending inventory', a.waEnd)}
        </div>
        <h4>LIFO and FIFO</h4>
        <div className="mock-grid2">
          {box('2:lifoCogs', 'LIFO: cost of goods sold', a.lifoCogs)}
          {box('2:lifoEnd', 'LIFO: ending inventory', a.lifoEnd)}
          {box('2:fifoCogs', 'FIFO: cost of goods sold', a.fifoCogs)}
          {box('2:fifoEnd', 'FIFO: ending inventory', a.fifoEnd)}
        </div>
        <p>Assume that sales revenue is identical under the three inventory cost flow assumptions. By how much is gross profit under {q.higher} higher than gross profit under {q.lower}?</p>
        <div className="mock-grid1">{box('2:gp', 'Gross profit difference', a.gpDiff)}</div>
      </section>
    </>
  );
}

function Worked2({ q }) {
  const t = q.text;
  const block = (title, lines) => (
    <details className="mock-worked" key={title}>
      <summary>{title}</summary>
      <Explain working={lines} />
    </details>
  );
  return (
    <div className="stack">
      {block('Goods available for sale and units sold', [...t.available, ...t.sold])}
      {block('Weighted-average method', t.wa)}
      {block('LIFO', t.lifo)}
      {block('FIFO', t.fifo)}
      {block('Gross profit difference', t.gp)}
    </div>
  );
}

// ---------------------------------------------------------------------------------------- question 3
function Question3({ q, answers, set, locked, marks }) {
  const s = q.shareTable;
  const eq = q.equity;
  const box = (id, label, correct) => <NumberBox key={id} id={id} label={label} answers={answers} set={set} locked={locked} mark={marks[id]} correct={correct} />;
  return (
    <>
      {q.intro.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <section className="mock-part" aria-label="Part A">
        <h3>A. General journal</h3>
        <p className="meta">Prepare the journal entries for these transactions. Include both December 31 entries to close Income Summary and Dividends. Enter debits first. If two accounts are credited in an entry, list the credit accounts alphabetically. Enter amounts without currency symbols or thousands separators.</p>
        <div className="stack">
          {q.transactions.map((t, i) => (
            <article key={i} className="mock-item nm-inset">
              <p className="mock-item-text"><b>{t.closeLabel || t.date}.</b> {t.text}</p>
              <EntryInput
                id={`3:tx:${i}`}
                count={ROWS_PER_ENTRY[3]}
                accounts={q.accounts}
                answers={answers}
                set={set}
                locked={locked}
                mark={marks[`3:tx:${i}`]}
                expected={t.entries}
                label={`${t.closeLabel || t.date}`}
              />
            </article>
          ))}
        </div>
      </section>

      <section className="mock-part" aria-label="Part B">
        <h3>B. Stockholders’ equity</h3>
        <p className="meta">Prepare the stockholders’ equity section of the balance sheet at December 31, 2027. Include the share disclosures for each class of stock.</p>
        <h4>Share disclosures</h4>
        <div className="mock-scroll">
          <table className="mock-data-table mock-share-table">
            <thead>
              <tr>
                <th scope="col">Share class</th>
                <th scope="col">Par value ($)</th>
                <th scope="col">Shares authorized</th>
                <th scope="col">Shares issued and outstanding</th>
              </tr>
            </thead>
            <tbody>
              {[['pref', 'Preferred', s.preferred], ['com', 'Common', s.common]].map(([cls, label, row]) => (
                <tr key={cls}>
                  <th scope="row">{label}</th>
                  {[['Par', row.par], ['Auth', row.authorized], ['Issued', row.issued]].map(([f, expected]) => {
                    const id = `3:sh:${cls}${f}`;
                    const ok = marks[id];
                    return (
                      <td key={f} className={locked ? (ok ? 'ok' : 'bad') : ''}>
                        <input type="text" inputMode="decimal" autoComplete="off" aria-label={`${label} ${f === 'Par' ? 'par value' : f === 'Auth' ? 'shares authorized' : 'shares issued and outstanding'}`} value={answers[id] ?? ''} disabled={locked} onChange={(e) => set(id, e.target.value)} />
                        {locked && !ok && <span className="mock-cell-fix">{expected.toLocaleString('en-US')}</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h4>Stockholders’ equity at December 31, 2027</h4>
        <div className="mock-grid1">
          {box('3:eq:pref', q.prefLabel, eq.prefStock)}
          {box('3:eq:common', 'Common stock', eq.commonStock)}
          {box('3:eq:apicCommon', 'Additional paid-in capital - common stock', eq.apicCommon)}
          {q.hasPrefPremium && box('3:eq:apicPref', 'Additional paid-in capital - preferred stock', eq.apicPref)}
          {box('3:eq:paidIn', 'Total paid-in capital', eq.totalPaidIn)}
          {box('3:eq:re', 'Retained earnings', eq.retained)}
          {box('3:eq:total', 'Total stockholders’ equity', eq.total)}
        </div>
      </section>
    </>
  );
}

function Worked3({ q }) {
  return (
    <div className="stack">
      {q.transactions.map((t, i) => (
        <details key={i} className="mock-worked">
          <summary>{t.closeLabel || t.date}</summary>
          <Explain idea={t.idea} working={t.working} mistake={t.mistake}>
            <EntryTable entries={t.entries} />
            <DealerBox lines={t.dealer} />
          </Explain>
        </details>
      ))}
      <details className="mock-worked">
        <summary>Share disclosures</summary>
        <Explain working={q.steps.shares} />
      </details>
      <details className="mock-worked">
        <summary>Stockholders’ equity section</summary>
        <Explain working={q.steps.equity} />
      </details>
    </div>
  );
}

// ---------------------------------------------------------------------------------------- the whole sitting
export default function MockSitting({ exam, clock, onBack, onOther }) {
  const [state, setState] = useState(() => load(exam.id));
  const { answers, checked } = state;

  useEffect(() => {
    try {
      localStorage.setItem(KEY(exam.id), JSON.stringify(state));
    } catch { /* ignore */ }
  }, [exam.id, state]);

  const set = (key, value) => setState((s) => ({ ...s, answers: { ...s.answers, [key]: value } }));
  const scores = useMemo(() => exam.questions.map((q) => scoreQuestion(q, answers)), [exam, answers]);
  const done = exam.questions.filter((q) => checked[q.n]);
  const got = done.reduce((n, q) => n + scores[q.n - 1].got, 0);
  const of = done.reduce((n, q) => n + scores[q.n - 1].of, 0);
  const everyChecked = done.length === exam.questions.length;

  useEffect(() => {
    if (everyChecked) recordExam(`acc-mock:${exam.id}`, got, of);
  }, [everyChecked, got, of, exam.id]);

  const toggleCheck = (n) => setState((s) => ({ ...s, checked: { ...s.checked, [n]: !s.checked[n] } }));
  const restart = () => {
    if (typeof window !== 'undefined' && !window.confirm('Clear every answer in this version and start again?')) return;
    setState({ answers: {}, checked: {} });
  };

  return (
    <div className="stack-lg">
      {clock}
      <section className="exam-score glass" aria-live="polite">
        <h2>{exam.label}: {exam.subtitle}</h2>
        <p className="meta">
          {done.length === 0
            ? 'Work through the three questions, then press “Check” under each one. Your answers are saved on this device, so you can leave and come back.'
            : `Checked ${done.length} of ${exam.questions.length} questions. Score so far: ${got} of ${of} (${Math.round((got / of) * 100)}%).`}
        </p>
      </section>

      {exam.questions.map((q) => {
        const locked = !!checked[q.n];
        const sc = scores[q.n - 1];
        return (
          <article key={q.n} className="mock-q glass" aria-label={`Question ${q.n}`}>
            <header className="mock-q-head">
              <h2>Question {q.n}. {q.title}</h2>
              {locked && <span className="pill ready">{sc.got} of {sc.of}</span>}
            </header>
            {q.kind === 'adjusting' && <Question1 q={q} answers={answers} set={set} locked={locked} marks={sc.marks} />}
            {q.kind === 'inventory' && <Question2 q={q} answers={answers} set={set} locked={locked} marks={sc.marks} />}
            {q.kind === 'equity' && <Question3 q={q} answers={answers} set={set} locked={locked} marks={sc.marks} />}
            <div className="row">
              <button type="button" className="button" onClick={() => toggleCheck(q.n)}>
                {locked ? 'Edit my answers' : `Check question ${q.n}`}
              </button>
            </div>
            {locked && (
              <div className="stack">
                <h3>Worked solutions</h3>
                {q.kind === 'adjusting' && <Worked1 q={q} />}
                {q.kind === 'inventory' && <Worked2 q={q} />}
                {q.kind === 'equity' && <Worked3 q={q} />}
              </div>
            )}
          </article>
        );
      })}

      <div className="row">
        <button type="button" className="button secondary" onClick={restart}>Clear answers</button>
        {onOther && <button type="button" className="button secondary" onClick={onOther}>Another version</button>}
        <button type="button" className="button secondary" onClick={onBack}>Back to the exam menu</button>
      </div>
      <p className="meta">The marks are practice marks: one point per answer box, one per adjusting entry, and one per row of effects. The real marks have not been announced.</p>
    </div>
  );
}
