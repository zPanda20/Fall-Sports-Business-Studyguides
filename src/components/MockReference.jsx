import { useEffect, useState } from 'react';
import { ADJ_TYPES, CF_CLASS_LABEL, CF_CLASSES, TP_LABEL } from '../data/accounting/mock-exams.js';

// The "Account lists and adjustment types" page from the back of the real exam, kept one tap away at all times.
// A button stays fixed at the bottom of the screen and opens a panel that does not cover the questions, so answers
// can be typed while the list is open. Tabs follow the questions, as the real last page does.

const TABS = [
  { id: 'q1', label: 'Q1' },
  { id: 'q3', label: 'Q3' },
  { id: 'q4', label: 'Q4' },
  { id: 'q5', label: 'Q5' },
  { id: 'q6', label: 'Q6' },
];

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

export default function MockReference({ exam }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState('q1');
  const [q1, , q3, , , q6] = exam.questions;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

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
            {TABS.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
          <div className="mock-ref-body">
            {tab === 'q1' && (
              <>
                <List title="Question 1A. Account names" items={q1.accounts} />
                <List title="Question 1B. Adjustment types" items={ADJ_TYPES} columns={false} />
              </>
            )}
            {tab === 'q3' && <List title="Question 3A. Account names" items={q3.accounts} />}
            {tab === 'q4' && (
              <>
                <List title="Question 4A. Cash flow classes" items={CF_CLASSES.map((c) => CF_CLASS_LABEL[c])} columns={false} />
                <List title="Question 4B. Adjustments" items={['Add', 'Subtract']} columns={false} />
              </>
            )}
            {tab === 'q5' && (
              <List title="Question 5A. Effects" items={['I: increase', 'D: decrease', 'NE: no effect']} columns={false} />
            )}
            {tab === 'q6' && (
              <>
                <List title="Question 6A. Account types" items={[TP_LABEL.T, TP_LABEL.P]} columns={false} />
                <List title="Question 6B. Account names" items={q6.accountList} />
              </>
            )}
          </div>
        </aside>
      )}
    </>
  );
}
