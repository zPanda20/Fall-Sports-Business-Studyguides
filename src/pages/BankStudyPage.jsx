import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { getCourse, topicsForCourse } from '../data/index.js';
import Rich from '../lib/Rich.jsx';
import MarksTransfer from '../components/MarksTransfer.jsx';
import { shuffleOptions } from '../lib/shuffleOptions.js';
import { clearMarks, countMarks, getMarks, inScope, setMark, useBankMarks } from '../lib/bankMarks.js';

// Go through the whole question bank one question at a time: try an answer, check it, then mark the question as
// "Need to review" or "Comfortable". Marks stay in this browser. Nothing here is scored.

const LETTERS = 'ABCDEFGH';
const isMcq = (b) => Array.isArray(b.options);

function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function sameSet(a, b) {
  return a.size === b.length && b.every((x) => a.has(x));
}

function StudyCard({ b: stored, topicTitle, mark, position, onMark, onSkip, onBack, canGoBack }) {
  const b = useMemo(() => shuffleOptions(stored), [stored]);
  const mcq = isMcq(b);
  const multi = mcq && b.answers.length > 1;
  const [picks, setPicks] = useState(() => new Set());
  const [checked, setChecked] = useState(false);
  const [text, setText] = useState('');

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const got = mcq && checked && picks.size > 0 ? sameSet(picks, b.answers) : null;

  function choose(i) {
    if (checked) return;
    if (multi) {
      const next = new Set(picks);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      setPicks(next);
    } else {
      setPicks(new Set([i]));
      setChecked(true);
    }
  }

  const kind = mcq
    ? multi ? 'Select ALL correct answers' : 'Multiple choice'
    : `Short answer${b.maxWords ? ` · ${b.maxWords} words max` : ''}${b.marks ? ` · ${b.marks} points` : ''}`;

  return (
    <article className="exam-q glass" aria-label={`Question ${b.id}`}>
      <div className="exam-head">
        <span className="pill">{kind}</span>
        <span className="meta">{topicTitle} · {b.id}{b.source === 'mock' ? ' · Mock exam' : ''}</span>
        {mark && <span className={`mark-badge ${mark}`}>{mark === 'ok' ? 'Marked comfortable' : 'Marked to review'}</span>}
      </div>
      <p className="meta">{position}</p>
      <p className="question"><Rich text={b.q} /></p>

      {mcq && (
        <ul className="options" role="list">
          {b.options.map((opt, i) => {
            const correct = b.answers.includes(i);
            const isPicked = picks.has(i);
            const state = !checked ? (isPicked ? 'picked' : '') : correct ? 'right' : isPicked ? 'wrong' : 'dim';
            const sign = !checked
              ? isPicked ? '✓' : multi ? '☐' : LETTERS[i]
              : correct ? '✓' : isPicked ? '✕' : LETTERS[i];
            return (
              <li key={opt}>
                <button
                  type="button"
                  className={`option irid ${state}`}
                  aria-pressed={isPicked}
                  disabled={checked}
                  onClick={() => choose(i)}
                >
                  <span className="option-mark" aria-hidden="true">{sign}</span>
                  <span>{opt}</span>
                  {checked && correct && <span className="sr-only"> (correct answer)</span>}
                  {checked && isPicked && !correct && <span className="sr-only"> (your answer, incorrect)</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {!mcq && (
        <label className="exam-answer">
          <span>Your answer (optional, stays on this screen)</span>
          <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write it as you would in the exam…" />
          {b.maxWords && (
            <span className={`meta${words > b.maxWords ? ' over' : ''}`} aria-live="polite">
              {words} of {b.maxWords} words{words > b.maxWords ? ': over the limit' : ''}
            </span>
          )}
        </label>
      )}

      {!checked && (
        <div className="bank-row">
          {mcq && multi && (
            <button type="button" className="button fit irid" disabled={picks.size === 0} onClick={() => setChecked(true)}>
              Check my answer
            </button>
          )}
          <button type="button" className="button secondary fit irid" onClick={() => setChecked(true)}>
            {mcq ? 'Show the answer' : 'Show model answer and marking points'}
          </button>
        </div>
      )}

      {checked && mcq && (
        <div className={`feedback ${got === null ? 'neutral' : got ? 'right' : 'wrong'}`} aria-live="polite">
          <strong>
            {got === null ? 'Answer' : got ? 'Correct' : 'Not quite'}: {b.answers.map((i) => LETTERS[i]).join(', ')}
          </strong>
          {b.explanation && <span><Rich text={b.explanation} /></span>}
        </div>
      )}

      {checked && !mcq && (
        <div className="stack">
          <div className="feedback neutral">
            <strong>Model answer</strong>
            {(b.answer || []).map((line, i) => (
              <p key={i}><Rich text={line} /></p>
            ))}
          </div>
          {b.marking && b.marking.length > 0 && (
            <div>
              <p className="meta"><strong>Marking points: did your answer make them?</strong></p>
              <ul className="bank-marking">
                {b.marking.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="study-mark" role="group" aria-label="How did that feel?">
        <p className="meta"><strong>How do you feel about this one?</strong> Marking moves you to the next question.</p>
        <div className="study-mark-buttons">
          <button type="button" className="mark-btn review" aria-pressed={mark === 'review'} onClick={() => onMark('review')}>
            Need to review
          </button>
          <button type="button" className="mark-btn ok" aria-pressed={mark === 'ok'} onClick={() => onMark('ok')}>
            Comfortable
          </button>
        </div>
        <div className="bank-row">
          {canGoBack && <button type="button" className="button secondary small fit irid" onClick={onBack}>Previous</button>}
          <button type="button" className="button secondary small fit irid" onClick={onSkip}>Skip without marking</button>
          {mark && <button type="button" className="button secondary small fit irid" onClick={() => onMark(null, true)}>Clear this mark</button>}
        </div>
      </div>
    </article>
  );
}

export default function BankStudyPage() {
  const { courseId } = useParams();
  const course = getCourse(courseId);
  const [params] = useSearchParams();
  const marks = useBankMarks(courseId);

  const bank = useMemo(() => course?.examBank || [], [course]);
  const titles = useMemo(
    () => (course ? Object.fromEntries(topicsForCourse(course.id).map((t) => [t.id, t.title])) : {}),
    [course],
  );

  const [cfg, setCfg] = useState(() => ({
    scope: ['all', 'unmarked', 'review', 'ok'].includes(params.get('scope')) ? params.get('scope') : 'unmarked',
    type: ['all', 'mcq', 'short'].includes(params.get('type')) ? params.get('type') : 'all',
    topic: params.get('topic') || 'all',
    random: params.get('order') === 'random',
  }));

  // The queue is frozen when the filters change, so marking a question never reshuffles the list under you.
  const build = (c) => {
    const current = getMarks(courseId);
    const list = bank.filter(
      (b) =>
        (c.type === 'all' ? true : c.type === 'mcq' ? isMcq(b) : !isMcq(b)) &&
        (c.topic === 'all' || b.topic === c.topic) &&
        inScope(current, b.id, c.scope),
    );
    return (c.random ? shuffled(list) : list).map((b) => b.id);
  };
  const [queue, setQueue] = useState(() => (course ? build(cfg) : []));
  const [i, setI] = useState(0);
  const [confirmClear, setConfirmClear] = useState(false);
  const [setup, setSetup] = useState(false);
  const cardRef = useRef(null);

  // After marking or skipping, bring the next question to the top of the screen.
  useEffect(() => {
    if (i > 0 && cardRef.current) cardRef.current.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, [i]);

  if (!course || bank.length === 0) {
    return (
      <div className="stack">
        <h1>Question bank not found</h1>
        <Link to="/">Back to courses</Link>
      </div>
    );
  }

  const byId = Object.fromEntries(bank.map((b) => [b.id, b]));
  const allIds = bank.map((b) => b.id);
  const totals = countMarks(marks, allIds);
  const topicIds = [...new Set(bank.map((b) => b.topic))].sort((a, b) => (titles[a] || a).localeCompare(titles[b] || b));
  const apply = (patch) => {
    const next = { ...cfg, ...patch };
    setCfg(next);
    setQueue(build(next));
    setI(0);
  };

  const done = i >= queue.length;
  const current = !done ? byId[queue[i]] : null;
  const answeredInRound = queue.filter((id) => marks[id]).length;

  const mark = (status, clearOnly) => {
    setMark(courseId, current.id, status);
    if (!clearOnly) setI((n) => n + 1);
  };

  return (
    <div className="stack-lg narrow" data-course={course.id}>
      <header className="stack">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Courses</Link> <span aria-hidden="true">/</span>{' '}
          <Link to={`/course/${course.id}`}>{course.short}</Link> <span aria-hidden="true">/</span>{' '}
          <Link to={`/course/${course.id}/bank`}>Question bank</Link> <span aria-hidden="true">/</span> <span>Go through</span>
        </nav>
        <h1>Go through the bank</h1>
        <p className="lead">
          Try each question, check the answer, then mark it <strong>Need to review</strong> or <strong>Comfortable</strong>.
          Your marks are saved in this browser, so you can stop and carry on later.
        </p>
      </header>

      <MarksTransfer courseId={courseId} bankIds={bank.map((b) => b.id)} />

      <section className="bank-controls glass" aria-label="What to go through">
        <div className="bank-summary" aria-live="polite">
          <span className="mark-badge ok">{totals.ok} comfortable</span>
          <span className="mark-badge review">{totals.review} to review</span>
          <span className="mark-badge none">{totals.unmarked} not marked</span>
          <span className="meta">of {bank.length}</span>
        </div>
        <div className="bank-row">
          <span className="meta">
            Going through: {{ unmarked: 'not marked yet', review: 'need review', ok: 'comfortable', all: 'everything' }[cfg.scope]}
            {cfg.type !== 'all' ? `, ${cfg.type === 'mcq' ? 'multiple choice' : 'short answer'}` : ''}
            {cfg.topic !== 'all' ? `, ${titles[cfg.topic] || cfg.topic}` : ''}
            {cfg.random ? ', shuffled' : ''}
          </span>
          <button type="button" className="button secondary small fit irid" aria-expanded={setup} onClick={() => setSetup((v) => !v)}>
            {setup ? 'Hide choices' : 'Change what I go through'}
          </button>
        </div>
        {(setup || queue.length === 0) && (
        <>
        <div className="chips" role="group" aria-label="Which questions">
          {[
            ['unmarked', `Not marked yet (${totals.unmarked})`],
            ['review', `Need review (${totals.review})`],
            ['ok', `Comfortable (${totals.ok})`],
            ['all', `Everything (${bank.length})`],
          ].map(([key, label]) => (
            <button key={key} type="button" className="chip" aria-pressed={cfg.scope === key} onClick={() => apply({ scope: key })}>
              {label}
            </button>
          ))}
        </div>
        <div className="chips" role="group" aria-label="Question type">
          {[['all', 'All types'], ['mcq', 'Multiple choice'], ['short', 'Short answer']].map(([key, label]) => (
            <button key={key} type="button" className="chip" aria-pressed={cfg.type === key} onClick={() => apply({ type: key })}>
              {label}
            </button>
          ))}
          <button type="button" className="chip" aria-pressed={cfg.random} onClick={() => apply({ random: !cfg.random })}>
            Shuffle
          </button>
        </div>
        <label className="bank-topic">
          <span className="meta">Topic</span>
          <select value={cfg.topic} onChange={(e) => apply({ topic: e.target.value })}>
            <option value="all">All topics</option>
            {topicIds.map((id) => (
              <option key={id} value={id}>{titles[id] || id}</option>
            ))}
          </select>
        </label>
        </>
        )}
        {queue.length > 0 && (
          <div className="bank-track" role="progressbar" aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={Math.min(i, queue.length)} aria-label="Progress through this round">
            <div className="progress-bar" style={{ width: `${(Math.min(i, queue.length) / queue.length) * 100}%` }} />
          </div>
        )}
      </section>

      {queue.length === 0 && (
        <section className="glass study-end">
          <h2>Nothing here yet</h2>
          <p>
            {cfg.scope === 'review' ? 'You have not marked anything to review. Go through the bank and mark what you need to revisit.' :
              cfg.scope === 'ok' ? 'You have not marked anything as comfortable yet.' :
              cfg.scope === 'unmarked' ? 'Every question in this selection is marked. Pick another selection above.' :
              'No questions match these filters.'}
          </p>
          {cfg.scope !== 'all' && <button type="button" className="button fit" onClick={() => apply({ scope: 'all' })}>Go through everything</button>}
        </section>
      )}

      {current && (
        <div ref={cardRef} className="study-anchor">
        <StudyCard
          key={current.id}
          b={current}
          topicTitle={titles[current.topic] || current.topic}
          mark={marks[current.id]}
          position={`Question ${i + 1} of ${queue.length}`}
          canGoBack={i > 0}
          onBack={() => setI((n) => Math.max(0, n - 1))}
          onSkip={() => setI((n) => n + 1)}
          onMark={mark}
        />
        </div>
      )}

      {queue.length > 0 && done && (
        <section className="glass study-end" aria-live="polite">
          <h2>Round complete</h2>
          <p>
            You went through {queue.length} question{queue.length === 1 ? '' : 's'} and {answeredInRound} {answeredInRound === 1 ? 'is' : 'are'} marked.
            In total: {totals.ok} comfortable, {totals.review} to review, {totals.unmarked} not marked yet.
          </p>
          <div className="bank-row">
            {totals.review > 0 && (
              <button type="button" className="button fit" onClick={() => apply({ scope: 'review' })}>
                Go through my review pile ({totals.review})
              </button>
            )}
            {totals.unmarked > 0 && (
              <button type="button" className="button secondary fit" onClick={() => apply({ scope: 'unmarked' })}>
                Continue with the unmarked ({totals.unmarked})
              </button>
            )}
            <button type="button" className="button secondary fit" onClick={() => apply({})}>Start this round again</button>
          </div>
        </section>
      )}

      <section className="bank-row">
        <Link to={`/course/${course.id}/bank${cfg.scope === 'review' || cfg.scope === 'ok' ? `?mark=${cfg.scope}` : ''}`} className="button secondary small fit irid">Back to the question list</Link>
        {(totals.ok + totals.review > 0) && (
          confirmClear ? (
            <>
              <span className="meta">Remove all {totals.ok + totals.review} marks?</span>
              <button type="button" className="button secondary small fit irid" onClick={() => { clearMarks(courseId); setConfirmClear(false); setQueue(build(cfg)); setI(0); }}>Yes, clear them</button>
              <button type="button" className="button secondary small fit irid" onClick={() => setConfirmClear(false)}>Cancel</button>
            </>
          ) : (
            <button type="button" className="button secondary small fit irid" onClick={() => setConfirmClear(true)}>Clear all my marks</button>
          )
        )}
      </section>
    </div>
  );
}
