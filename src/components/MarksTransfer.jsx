import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { applyMarks, countMarks, decodeMarks, encodeMarks, useBankMarks } from '../lib/bankMarks.js';

// "Move my marks to another device": a share code (and a link that carries it) for one course's marks.
export default function MarksTransfer({ courseId, bankIds }) {
  const [params, setParams] = useSearchParams();
  const marks = useBankMarks(courseId);
  const incomingCode = params.get('code') || '';
  const [open, setOpen] = useState(Boolean(incomingCode));
  const [pasted, setPasted] = useState(incomingCode);
  const [copied, setCopied] = useState('');
  const [done, setDone] = useState('');
  const codeRef = useRef(null);

  useEffect(() => {
    if (incomingCode) {
      setOpen(true);
      setPasted(incomingCode);
      setDone('');
    }
  }, [incomingCode]);

  const mine = countMarks(marks, bankIds);
  const code = encodeMarks(courseId, marks);
  const link = `${window.location.href.split('#')[0]}#/course/${courseId}/bank/study?code=${encodeURIComponent(code)}`;
  const empty = mine.review + mine.ok === 0;

  const decoded = pasted.trim() ? decodeMarks(courseId, pasted) : null;
  const theirs = decoded && decoded.ok ? countMarks(decoded.marks, bankIds) : null;
  const theirTotal = theirs ? theirs.review + theirs.ok : 0;

  async function copy(text, what) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
    } catch {
      if (codeRef.current) {
        codeRef.current.focus();
        codeRef.current.select();
      }
      setCopied('select');
    }
    setTimeout(() => setCopied(''), 4000);
  }

  function use(mode) {
    applyMarks(courseId, decoded.marks, mode, bankIds);
    setDone(mode === 'merge' ? 'Added the code’s marks to yours.' : 'Your marks now match the code.');
    setPasted('');
    if (params.get('code')) {
      const next = new URLSearchParams(params);
      next.delete('code');
      setParams(next, { replace: true });
    }
  }

  return (
    <section className="marks-transfer glass" aria-label="Move my marks to another device">
      <button type="button" className="button secondary small fit irid" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {open ? 'Hide' : 'Move my marks to another device'}
      </button>
      {open && (
        <div className="stack">
          <div className="stack">
            <h2>Send my marks</h2>
            {empty ? (
              <p className="meta">Mark some questions first, then come back for a code.</p>
            ) : (
              <>
                <p className="meta">
                  This code holds your {mine.ok} comfortable and {mine.review} to review. Text it to yourself, then paste it on the
                  other device. If you mark more later, make a new code.
                </p>
                <textarea ref={codeRef} className="share-code" readOnly rows={3} value={code} aria-label="Share code" onFocus={(e) => e.target.select()} />
                <div className="bank-row">
                  <button type="button" className="button fit irid" onClick={() => copy(code, 'code')}>Copy code</button>
                  <button type="button" className="button secondary fit irid" onClick={() => copy(link, 'link')}>Copy link</button>
                </div>
                <p className="meta" aria-live="polite">
                  {copied === 'code' && 'Code copied.'}
                  {copied === 'link' && 'Link copied. Opening it on the other device fills the code in for you.'}
                  {copied === 'select' && 'Your browser would not copy it, so the code is selected. Copy it by hand.'}
                </p>
              </>
            )}
          </div>

          <div className="stack">
            <h2>Use a code from another device</h2>
            <textarea
              className="share-code"
              rows={3}
              value={pasted}
              onChange={(e) => { setPasted(e.target.value); setDone(''); }}
              placeholder="Paste the code or link here (it starts with SG1-)"
              aria-label="Paste a share code"
            />
            {decoded && !decoded.ok && <p className="feedback wrong" role="alert">{decoded.error}</p>}
            {theirs && (
              <>
                <p className="meta" aria-live="polite">
                  This code has {theirs.ok} comfortable and {theirs.review} to review.
                  {empty ? ' You have no marks on this device yet.' : ` This device has ${mine.ok} comfortable and ${mine.review} to review.`}
                </p>
                {theirTotal === 0 ? (
                  <p className="meta">The code has no marks in it.</p>
                ) : empty ? (
                  <div className="bank-row">
                    <button type="button" className="button fit irid" onClick={() => use('replace')}>Use these marks</button>
                  </div>
                ) : (
                  <div className="bank-row">
                    <button type="button" className="button fit irid" onClick={() => use('replace')}>Replace my marks</button>
                    <button type="button" className="button secondary fit irid" onClick={() => use('merge')}>Add to my marks</button>
                  </div>
                )}
                {!empty && theirTotal > 0 && <p className="meta">Add keeps your marks and lets the code win where both have a mark.</p>}
              </>
            )}
            {done && <p className="feedback right" aria-live="polite"><strong>Done.</strong> <span>{done}</span></p>}
          </div>
        </div>
      )}
    </section>
  );
}
