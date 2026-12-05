// Small pieces shared by the mock exam and the guided mock exam: a finished journal entry, a working list, effect chips.
import { EFFECT_COLUMNS, NONE, money } from '../data/accounting/mock-exams.js';

// A finished journal entry as a small table. Debits first, credits indented, as in a real journal.
export function EntryTable({ entries, date }) {
  if (!entries.length) {
    return (
      <div className="mock-entry nm-inset">
        <p className="mock-entry-none">{NONE}</p>
      </div>
    );
  }
  return (
    <div className="mock-entry nm-inset" role="table" aria-label="Journal entry">
      <div className="mock-entry-head" role="row">
        <span role="columnheader">{date || 'Account'}</span>
        <span role="columnheader">Debit</span>
        <span role="columnheader">Credit</span>
      </div>
      {entries.map((e, i) => (
        <div key={i} className={`mock-entry-row${e.credit > 0 ? ' credit' : ''}`} role="row">
          <span role="cell">{e.account}</span>
          <span role="cell">{e.debit > 0 ? money(e.debit) : ''}</span>
          <span role="cell">{e.credit > 0 ? money(e.credit) : ''}</span>
        </div>
      ))}
    </div>
  );
}

// "What is going on", the working, and the usual slip. Used under every item once it is marked.
export function Explain({ idea, working, mistake, children }) {
  return (
    <div className="mock-explain">
      {idea && (
        <p>
          <strong>What is going on. </strong>
          {idea}
        </p>
      )}
      {children}
      {working && working.length > 0 && (
        <div>
          <strong>Working</strong>
          <ul className="mock-working">
            {working.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>
      )}
      {mistake && (
        <p className="mock-mistake">
          <strong>Common slip. </strong>
          {mistake}
        </p>
      )}
    </div>
  );
}

const WORD = { I: 'Increase', D: 'Decrease', NE: 'No effect' };

// The six financial statement effects as little chips.
export function EffectChips({ effects }) {
  return (
    <ul className="mock-effects" aria-label="Financial statement effects">
      {EFFECT_COLUMNS.map((c) => (
        <li key={c.key} className={`eff-${effects[c.key]}`}>
          <span>{c.label}</span>
          <b>{effects[c.key]}</b>
          <span className="sr-only"> ({WORD[effects[c.key]]})</span>
        </li>
      ))}
    </ul>
  );
}

// "Debit or credit?" explained line by line with the DEALER memory trick.
export function DealerBox({ lines }) {
  if (!lines || !lines.length) return null;
  return (
    <div className="mock-dealer nm-inset">
      <strong>Debit or credit? Use DEALER</strong>
      <p className="meta">Debit side grows: <b>D</b>ividends, <b>E</b>xpenses, <b>A</b>ssets. Credit side grows: <b>L</b>iabilities, <b>E</b>quity, <b>R</b>evenue.</p>
      <ul className="mock-working">
        {lines.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ul>
    </div>
  );
}

// An adjusted trial balance as a table: account, debit, credit, then the totals.
export function TrialBalanceTable({ tb, totals }) {
  const f = (n) => n.toLocaleString('en-US');
  return (
    <div className="mock-scroll">
      <table className="mock-data-table mock-tb-table">
        <thead>
          <tr>
            <th scope="col">Account</th>
            <th scope="col">Debit ($)</th>
            <th scope="col">Credit ($)</th>
          </tr>
        </thead>
        <tbody>
          {tb.map((r) => (
            <tr key={r.name}>
              <th scope="row">{r.name}</th>
              <td>{r.debit ? f(r.debit) : ''}</td>
              <td>{r.credit ? f(r.credit) : ''}</td>
            </tr>
          ))}
          <tr className="total">
            <th scope="row">Totals</th>
            <td>{f(totals.debits)}</td>
            <td>{f(totals.credits)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
