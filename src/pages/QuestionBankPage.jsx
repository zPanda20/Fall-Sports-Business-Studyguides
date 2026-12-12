import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { getCourse, topicsForCourse } from '../data/index.js';
import { shuffleOptions } from '../lib/shuffleOptions.js';
import Rich from '../lib/Rich.jsx';
import { countMarks, inScope, setMark, useBankMarks } from '../lib/bankMarks.js';

// The whole exam question bank in one place: read it, search it, filter by topic or type, and check the answers.
// Nothing here is scored. Use Exam practice for a sitting and this page for browsing.

const LETTERS = 'ABCDEFGH';

function searchText(b) {
  return [b.id, b.q, ...(b.options || []), ...(b.answer || []), ...(b.marking || []), b.explanation || ''].join(' ').toLowerCase();
}

function Answer({ b }) {
  if (b.options) {
    return (
      <div className={`feedback neutral`}>
        <strong>
          Answer: {b.answers.map((i) => LETTERS[i]).join(', ')}
        </strong>
        {b.explanation && <span><Rich text={b.explanation} /></span>}
      </div>
    );
  }
  return (
    <div className="stack">
      <div className="feedback neutral">
        <strong>Model answer</strong>
        {(b.answer || []).map((line, i) => (
          <p key={i}><Rich text={line} /></p>
        ))}
      </div>
      {b.marking && b.marking.length > 0 && (
        <div>
          <p className="meta"><strong>Marking points</strong></p>
          <ul className="bank-marking">
            {b.marking.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function BankItem({ b: stored, n, topicTitle, showAll, courseId, mark }) {
  const b = useMemo(() => shuffleOptions(stored), [stored]);
  const [open, setOpen] = useState(false);
  const shown = showAll || open;
  const isMcq = Array.isArray(b.options);
  const multi = isMcq && b.answers.length > 1;
  const kindLabel = isMcq ? (multi ? 'Select ALL correct answers' : 'Multiple choice') : `Short answer${b.maxWords ? ` · ${b.maxWords} words max` : ''}${b.marks ? ` · ${b.marks} points` : ''}`;

  return (
    <article className="exam-q glass" aria-label={`Question ${b.id}`}>
      <div className="exam-head">
        <span className="pill">{kindLabel}</span>
        <span className="meta">{topicTitle} · {b.id}{b.source === 'mock' ? ' · Mock exam' : ''}</span>
        {mark && <span className={`mark-badge ${mark}`}>{mark === 'ok' ? 'Comfortable' : 'To review'}</span>}
      </div>
      <p className="question"><Rich text={b.q} /></p>
      {isMcq && (
        <ul className="bank-opts" role="list">
          {b.options.map((text, i) => {
            const right = shown && b.answers.includes(i);
            return (
              <li key={text} className={`bank-opt${right ? ' right' : ''}`}>
                <span className="option-mark" aria-hidden="true">{right ? '✓' : LETTERS[i]}</span>
                <span>{text}{right && <span className="sr-only"> (correct answer)</span>}</span>
              </li>
            );
          })}
        </ul>
      )}
      {shown ? <Answer b={b} /> : null}
      {!showAll && (
        <button type="button" className="button secondary fit irid" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? 'Hide answer' : isMcq ? 'Show answer' : 'Show model answer and marking points'}
        </button>
      )}
      <div className="chips" role="group" aria-label={`Mark question ${b.id}`}>
        <button type="button" className="chip mark-chip review" aria-pressed={mark === 'review'} onClick={() => setMark(courseId, b.id, mark === 'review' ? null : 'review')}>
          Need to review
        </button>
        <button type="button" className="chip mark-chip ok" aria-pressed={mark === 'ok'} onClick={() => setMark(courseId, b.id, mark === 'ok' ? null : 'ok')}>
          Comfortable
        </button>
      </div>
    </article>
  );
}

export default function QuestionBankPage() {
  const { courseId } = useParams();
  const course = getCourse(courseId);
  const [params, setParams] = useSearchParams();
  const [showAll, setShowAll] = useState(false);
  const marks = useBankMarks(courseId);

  const bank = useMemo(() => course?.examBank || [], [course]);
  const titles = useMemo(
    () => (course ? Object.fromEntries(topicsForCourse(course.id).map((t) => [t.id, t.title])) : {}),
    [course],
  );
  const texts = useMemo(() => bank.map(searchText), [bank]);

  if (!course || bank.length === 0) {
    return (
      <div className="stack">
        <h1>Question bank not found</h1>
        <Link to="/">Back to courses</Link>
      </div>
    );
  }

  const q = params.get('q') || '';
  const type = params.get('type') || 'all';
  const topic = params.get('topic') || 'all';
  const markFilter = ['unmarked', 'review', 'ok'].includes(params.get('mark')) ? params.get('mark') : 'all';
  const set = (key, value, empty) => {
    const next = new URLSearchParams(params);
    if (!value || value === empty) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const isMcq = (b) => Array.isArray(b.options);
  const topicIds = [...new Set(bank.map((b) => b.topic))].sort((a, b) => (titles[a] || a).localeCompare(titles[b] || b));
  const nMcq = bank.filter(isMcq).length;
  const nOpen = bank.length - nMcq;
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);

  const shownItems = bank
    .map((b, i) => ({ b, i }))
    .filter(({ b }) => (type === 'all' ? true : type === 'mcq' ? isMcq(b) : !isMcq(b)))
    .filter(({ b }) => topic === 'all' || b.topic === topic)
    .filter(({ b }) => inScope(marks, b.id, markFilter))
    .filter(({ i }) => words.every((w) => texts[i].includes(w)));

  const clear = () => setParams({}, { replace: true });
  const filtered = q || type !== 'all' || topic !== 'all' || markFilter !== 'all';
  const totals = countMarks(marks, bank.map((b) => b.id));

  return (
    <div className="stack-lg narrow" data-course={course.id}>
      <header className="stack">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Courses</Link> <span aria-hidden="true">/</span>{' '}
          <Link to={`/course/${course.id}`}>{course.short}</Link> <span aria-hidden="true">/</span> <span>Question bank</span>
        </nav>
        <h1>Question bank</h1>
        <p className="lead">
          Every question collected so far: {nMcq} multiple choice and {nOpen} short answer. Search it, filter by topic, and check the answer when you are ready.
          For a timed sitting, use <Link to={`/course/${course.id}/exam`}>Exam practice</Link>.
        </p>
        <div className="study-cta glass" aria-label="Go through the questions">
          <div>
            <strong>Go through every question</strong>
            <p className="meta">Try each one, then mark it Need to review or Comfortable. You can also mark any question below.</p>
          </div>
          <div className="bank-row">
            <Link to={`/course/${course.id}/bank/study`} className="button fit irid">Start going through them</Link>
            {totals.review > 0 && (
              <Link to={`/course/${course.id}/bank/study?scope=review`} className="button secondary fit irid">
                Review pile ({totals.review})
              </Link>
            )}
          </div>
        </div>
      </header>

      <section className="bank-controls glass" aria-label="Find questions">
        <label className="search" htmlFor="bank-q">
          <span className="sr-only">Search the question bank</span>
          <input
            id="bank-q"
            type="search"
            value={q}
            onChange={(e) => set('q', e.target.value, '')}
            placeholder="Search the questions and answers, or type an id like m72"
            autoComplete="off"
          />
        </label>
        <div className="chips" role="group" aria-label="Question type">
          <button type="button" className="chip" aria-pressed={type === 'all'} onClick={() => set('type', 'all', 'all')}>All ({bank.length})</button>
          <button type="button" className="chip" aria-pressed={type === 'mcq'} onClick={() => set('type', 'mcq', 'all')}>Multiple choice ({nMcq})</button>
          <button type="button" className="chip" aria-pressed={type === 'short'} onClick={() => set('type', 'short', 'all')}>Short answer ({nOpen})</button>
        </div>
        <div className="chips" role="group" aria-label="My marks">
          <button type="button" className="chip" aria-pressed={markFilter === 'all'} onClick={() => set('mark', 'all', 'all')}>Any mark</button>
          <button type="button" className="chip" aria-pressed={markFilter === 'review'} onClick={() => set('mark', 'review', 'all')}>Need review ({totals.review})</button>
          <button type="button" className="chip" aria-pressed={markFilter === 'ok'} onClick={() => set('mark', 'ok', 'all')}>Comfortable ({totals.ok})</button>
          <button type="button" className="chip" aria-pressed={markFilter === 'unmarked'} onClick={() => set('mark', 'unmarked', 'all')}>Not marked ({totals.unmarked})</button>
        </div>
        <label className="bank-topic">
          <span className="meta">Topic</span>
          <select value={topic} onChange={(e) => set('topic', e.target.value, 'all')}>
            <option value="all">All topics ({bank.length})</option>
            {topicIds.map((id) => (
              <option key={id} value={id}>
                {titles[id] || id} ({bank.filter((b) => b.topic === id).length})
              </option>
            ))}
          </select>
        </label>
        <div className="bank-row">
          <button type="button" className="chip" aria-pressed={showAll} onClick={() => setShowAll((s) => !s)}>
            {showAll ? 'Hide all answers' : 'Show all answers'}
          </button>
          <span className="meta" aria-live="polite">Showing {shownItems.length} of {bank.length}</span>
          {filtered && <button type="button" className="button secondary small fit irid" onClick={clear}>Clear filters</button>}
        </div>
      </section>

      {shownItems.length === 0 ? (
        <p>No questions match. Try a shorter word, or clear the filters.</p>
      ) : (
        <div className="stack">
          {shownItems.map(({ b }, n) => (
            <BankItem key={b.id} b={b} n={n} topicTitle={titles[b.topic] || b.topic} showAll={showAll} courseId={course.id} mark={marks[b.id]} />
          ))}
        </div>
      )}
    </div>
  );
}
