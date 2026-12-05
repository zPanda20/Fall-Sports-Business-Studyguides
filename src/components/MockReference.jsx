import { useEffect, useState } from 'react';
import { ADJ_TYPES, CF_CLASS_LABEL, CF_CLASSES, TP_LABEL } from '../data/accounting/mock-exams.js';

// The "Account lists and adjustment types" page from the back of the real exam, kept one tap away at all times.
// A button stays fixed at the bottom of the screen and opens a panel that does not cover the questions, so answers
// can be typed while the list is open. There is one tab for each question that has a list, numbered as in the exam.

function List({ title, items, columns = true }) {
  return (
    <section className="mock-ref-section">
      <h4>{title}</h4>
      <ul className={`mock-ref-list${columns ? ' cols' : ''}`}>
        {items.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </section>
  );
}

// What the last page of the exam lists for one question. Inventory has nothing to choose from, so it has no tab.
function listsFor(q) {
  const n = q.n;
  switch (q.kind) {
    case 'adjusting':
      return [
        <List key="a" title={`Question ${n}A. Account names`} items={q.accounts} />,
        <List key="b" title={`Question ${n}B. Adjustment types`} items={ADJ_TYPES} columns={false} />,
      ];
    case 'equity':
      return [<List key="a" title={`Question ${n}A. Account names`} items={q.accounts} />];
    case 'cashflow':
      return [
        <List key="a" title={`Question ${n}A. Cash flow classes`} items={CF_CLASSES.map((c) => CF_CLASS_LABEL[c])} columns={false} />,
        <List key="b" title={`Question ${n}B. Adjustments`} items={['Add', 'Subtract']} columns={false} />,
      ];
    case 'effects':
      return [<List key="a" title={`Question ${n}A. Effects`} items={['I: increase', 'D: decrease', 'NE: no effect']} columns={false} />];
    case 'closing':
      return [
        <List key="a" title={`Question ${n}A. Account types`} items={[TP_LABEL.T, TP_LABEL.P]} columns={false} />,
        <List key="b" title={`Question ${n}B. Account names`} items={q.accountList} />,
      ];
    default:
      return null;
  }
}

export default function MockReference({ exam }) {
  const tabs = exam.questions.map((q) => ({ n: q.n, lists: listsFor(q) })).filter((t) => t.lists);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(tabs.length ? tabs[0].n : 1);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const current = tabs.find((t) => t.n === tab) || tabs[0];

  return (
    <>
      <button
        type="button"
        className="mock-ref-btn nm irid"
        aria-expanded={open}
        aria-controls="mock-ref-panel"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Hide account lists' : 'Account lists'}
      </button>
      {open && (
        <aside id="mock-ref-panel" className="mock-ref glass" role="complementary" aria-label="Account lists and adjustment types">
          <header className="mock-ref-head">
            <h3>Account lists and adjustment types</h3>
            <button type="button" className="button secondary" onClick={() => setOpen(false)} aria-label="Close the account lists">Close</button>
          </header>
          <div className="mock-ref-tabs" role="tablist" aria-label="Which question">
            {tabs.map((t) => (
              <button key={t.n} type="button" role="tab" aria-selected={current && current.n === t.n} className={current && current.n === t.n ? 'on' : ''} onClick={() => setTab(t.n)}>
                Q{t.n}
              </button>
            ))}
          </div>
          <div className="mock-ref-body">{current && current.lists}</div>
        </aside>
      )}
    </>
  );
}
