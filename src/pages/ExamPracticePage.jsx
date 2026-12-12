import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCourse, topicsForCourse } from '../data/index.js';
import { ExamQuestion } from '../components/ExamQuestions.jsx';
import Rich from '../lib/Rich.jsx';
import Icon from '../components/Icon.jsx';
import QuestionBookmark from '../components/QuestionBookmark.jsx';
import { mcqPool } from './QuickTestPage.jsx';
import MockSitting from '../components/AccountingMock.jsx';
import GuidedMock from '../components/AccountingGuided.jsx';
import { mockExams, getMock as getMockExam } from '../data/accounting/mock-exams.js';
import { cvpPractice } from '../data/accounting/cvp-practice.js';

const getMock = (id) => getMockExam(id) || cvpPractice.find((m) => m.id === id);
import { useProgress } from '../lib/progress.js';
import { examPrep } from '../data/sport-management/exam-prep.js';
import { essayPrompts } from '../data/time-management/essay-prompts.js';

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}


const plain = (s) => String(s).replace(/\*\*/g, '');
const fmtClock = (sec) => {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const x = sec % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}`;
};

// A 2-hour clock for the full mock. It only counts; nothing stops you when it reaches zero.
function ExamClock({ minutes }) {
  const [left, setLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setLeft((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);
  return (
    <div className="mock-clock nm-inset" role="timer" aria-label="Exam clock">
      <b>{fmtClock(left)}</b>
      <span className="meta">{left === 0 ? 'Time is up. In the real exam you would stop here.' : running ? 'remaining' : `${minutes} minutes, as in the exam`}</span>
      <button type="button" className="button small secondary" onClick={() => setRunning((v) => !v)}>
        {running ? 'Pause' : left === minutes * 60 ? 'Start the clock' : 'Resume'}
      </button>
    </div>
  );
}

// Foundations of Sport Management mock, as announced: 17 multiple choice (14 single answer at 1 point and 3 "choose TWO" at 2 points
// = 20 points), 4 short answers (8 + 8 + 7 + 7 = 30 points) and 2 essays (17 + 18 = 35 points).
const FSM_SINGLES = 14;
const FSM_TWOS = 3;
// Market Research mock: the real number of questions is not announced, so these are a guess.
const MR_MOCK_MCQ = 30;
const MR_MOCK_OPEN = 3;

// Builds one sitting that follows the announced format.
function buildMock(bank, topicMcq, titles) {
  const fromTopic = topicMcq.map((q) => ({ id: q.key, topic: q.topicId, q: q.q, options: q.options, answers: [q.answer], explanation: q.explanation, review: q.review }));
  const bankMcq = bank.filter((q) => q.kind === 'mcq');
  const singles = shuffle([...fromTopic, ...bankMcq.filter((q) => q.answers.length === 1)]).slice(0, FSM_SINGLES);
  const twos = shuffle(bankMcq.filter((q) => q.answers.length === 2)).slice(0, FSM_TWOS);
  const shorts = bank.filter((q) => q.kind === 'short');
  const take = (list, marks, n) => shuffle(list.filter((q) => q.marks === marks)).slice(0, n);
  const essays = bank.filter((q) => q.kind === 'essay');
  const core = essays.filter((q) => q.group === 'core' && q.marks === 17);
  const choice = essays.filter((q) => q.group === 'choice' && q.marks === 18);
  return {
    mcq: shuffle([...singles, ...twos]).map((b) => prepItem(b, titles[b.topic] || b.topic)),
    shorts: shuffle([...take(shorts, 8, 2), ...take(shorts, 7, 2)]),
    core: shuffle(core)[0],
    choice: shuffle(choice).slice(0, 2),
  };
}

// ---- all-multiple-choice sittings (Business Strategy): single answer and "select ALL correct answers" ----
function prepItem(b, topicTitle) {
  const options = shuffle(b.options.map((text, i) => ({ text, i })));
  return {
    key: `bank:${b.id}`, multi: b.answers.length > 1, q: b.q, topicId: b.topic, topicTitle, review: b.review, explanation: b.explanation,
    options: options.map((o) => o.text),
    correct: options.map((o, pos) => (b.answers.includes(o.i) ? pos : -1)).filter((n) => n >= 0),
  };
}
function sameSet(a, b) {
  return a.size === b.length && b.every((n) => a.has(n));
}

// weighted: a "choose TWO" question is worth 2 points and the score is in points (Foundations mock). compact: no footer buttons.
function McqSitting({ qs, clock, minutes, onNew, onBack, weighted = false, compact = false, courseId }) {
  const [picks, setPicks] = useState({});
  const [finished, setFinished] = useState(false);
  const answered = Object.values(picks).filter((p) => p.size > 0).length;
  const results = qs.map((q, n) => sameSet(picks[n] || new Set(), q.correct));
  const weight = (q) => (weighted && q.multi ? 2 : 1);
  const total = qs.reduce((t, q) => t + weight(q), 0);
  const score = qs.reduce((t, q, n) => t + (results[n] ? weight(q) : 0), 0);
  const missed = qs.map((q, n) => ({ q, n })).filter(({ n }) => !results[n]);

  function toggle(n, i, multi) {
    if (finished) return;
    const cur = new Set(picks[n] || []);
    if (multi) {
      if (cur.has(i)) cur.delete(i);
      else cur.add(i);
    } else {
      cur.clear();
      cur.add(i);
    }
    setPicks({ ...picks, [n]: cur });
  }

  return (
    <>
      {clock && <ExamClock minutes={minutes} />}
      {finished && (
        <section className="exam-score glass" aria-live="polite">
          <h2>Score: {score} of {total}{weighted ? ' points' : ''}</h2>
          <p className="meta">
            {Math.round((score / total) * 100)}%. {weighted ? 'A “choose TWO” question counts 2 points only when you choose both correct answers and nothing else.' : 'A “select ALL” question counts only when you choose every correct answer and nothing else.'} The real exam may mark partial answers differently, so treat this as the strict version.
          </p>
          {missed.length > 0 && (
            <p className="meta">{missed.length} to revisit. Each one shows the correct answers and a link back to the slides.</p>
          )}
        </section>
      )}
      <div className="stack">
        {qs.map((q, n) => {
          const set = picks[n] || new Set();
          const ok = results[n];
          return (
            <article key={q.key} className="exam-q glass" aria-label={`Question ${n + 1}`}>
              <div className="exam-head">
                <span className="pill">{weighted ? (q.multi ? 'Choose TWO · 2 points' : 'Choose one · 1 point') : q.multi ? 'Select ALL correct answers' : 'Choose one'}</span>
                <span className="meta">{n + 1} of {qs.length}</span>
              </div>
              <p className="question"><Rich text={q.q} /></p>
              <ul className="options" role="list">
                {q.options.map((text, i) => {
                  const isCorrect = q.correct.includes(i);
                  const isPicked = set.has(i);
                  const state = !finished
                    ? isPicked ? 'picked' : ''
                    : isCorrect ? 'right' : isPicked ? 'wrong' : 'dim';
                  const mark = !finished
                    ? isPicked ? '✓' : q.multi ? '☐' : String.fromCharCode(65 + i)
                    : isCorrect ? '✓' : isPicked ? '✕' : String.fromCharCode(65 + i);
                  return (
                    <li key={text}>
                      <button
                        type="button"
                        className={`option irid ${state}`}
                        aria-pressed={isPicked}
                        disabled={finished}
                        onClick={() => toggle(n, i, q.multi)}
                      >
                        <span className="option-mark" aria-hidden="true">{mark}</span>
                        <span className="option-body">
                          <span>{text}</span>
                          {finished && isPicked && <span className={`option-tag ${isCorrect ? 'ok' : 'bad'}`}>Your answer</span>}
                          {finished && isCorrect && !isPicked && q.multi && <span className="option-tag miss">You missed this</span>}
                        </span>
                        {finished && isCorrect && <span className="sr-only"> (correct answer)</span>}
                        {finished && isPicked && !isCorrect && <span className="sr-only"> (your answer, incorrect)</span>}
                        {finished && isCorrect && !isPicked && <span className="sr-only"> (you missed this one)</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {finished && (
                <div className={`feedback ${ok ? 'right' : 'wrong'}`}>
                  <strong>{ok ? 'Correct.' : 'Not quite.'}</strong>
                  <span><Rich text={q.explanation} /></span>
                </div>
              )}
              {finished && courseId && (
                <div className="q-actions">
                  <QuestionBookmark
                    qKey={q.key}
                    topicId={q.topicId}
                    courseId={courseId}
                    topicTitle={q.topicTitle}
                    question={q.q}
                    picked={[...set].map((i) => q.options[i]).join('; ') || 'No answer'}
                    correct={q.correct.map((i) => q.options[i]).join('; ')}
                    explanation={q.explanation}
                    review={q.review}
                  />
                </div>
              )}
              {finished && !ok && (
                <Link className="text-link" to={`/topic/${q.topicId}?s=${q.review?.section || 'plain'}&slide=${q.review?.slide ?? 0}`}>
                  Review: {q.topicTitle}
                </Link>
              )}
            </article>
          );
        })}
      </div>
      <div className="row">
        {!finished ? (
          <button type="button" className="button" onClick={() => setFinished(true)}>
            {compact ? 'Mark part A' : 'Finish and mark'} ({answered} of {qs.length} answered)
          </button>
        ) : (
          !compact && <button type="button" className="button" onClick={onNew}>New set</button>
        )}
        {!compact && <button type="button" className="button secondary" onClick={onBack}>Back to the exam menu</button>}
      </div>
    </>
  );
}


// Accounting: several versions of the mock exam, plus a guided walk-through of any one of them.
function MockSets({ course, crumbs, pool }) {
  const progress = useProgress();
  const [mode, setMode] = useState(null); // null | 'sit' | 'guided' | 'older'
  const [ver, setVer] = useState('A');
  const [drawn, setDrawn] = useState(null);
  const exam = getMock(ver);
  const back = () => { setMode(null); setDrawn(null); };

  return (
    <div className="stack-lg narrow wide-mock" data-course={course.id}>
      <header className="stack">
        {crumbs}
        <h1>Exam practice</h1>
        <p className="lead">Mock exams in the style of the real one: three long questions each, with journal entries, calculations and financial statement work. Individual, closed book, on a computer, and each takes under two hours.</p>
      </header>

      {mode === null && (
        <>
          <section className="exam-format glass" aria-label="The mock exam format">
            <h2>What each mock exam contains</h2>
            <p>Every mock exam has <strong>three questions</strong> and takes under two hours. Mock exam 1 is the exam as given: adjusting entries, inventory, and stock and equity. Mock exams 2 to 8 shuffle the questions, so each one mixes three of these six kinds, in a different order:</p>
            <ol className="exam-parts">
              <li><strong>Adjusting entries.</strong> Nine December adjusting entries, the type of each, its effect on the financial statements, a year of loan interest and a building book value.</li>
              <li><strong>Inventory.</strong> Cost of goods sold and ending inventory under weighted average, LIFO and FIFO, and the gross profit difference.</li>
              <li><strong>Stock and equity.</strong> Journal entries for issuing stock and paying a dividend, the closing entries, and the stockholders’ equity section.</li>
              <li><strong>Cash flow statement.</strong> Classify cash flows, adjust net income to operating cash flow (indirect method), and find investing, financing and ending cash.</li>
              <li><strong>Effects of events.</strong> How nine events change revenue, expenses, net income, assets, liabilities and owners’ equity, and the totals.</li>
              <li><strong>Closing the books.</strong> Temporary and permanent accounts, the four closing entries, retained earnings, the post-closing trial balance and working capital.</li>
            </ol>
            <p>The <strong>Chapter 20 practice</strong> sets are extra. They cover cost-volume-profit analysis, in the style of the exercises in the instructor’s Chapter 20 document (and written from scratch, with new numbers). Each set has three questions: break-even and target profit in units, the same in dollars with a margin of safety, and break-even with three products and a sales mix. They have no clock and take about 40 minutes.</p>
            <p className="meta">No question is repeated between mock exams. The guided mock exam walks through Mock exam 1, the exam as given, step by step. The account lists and adjustment types stay one tap away on every question. Marks here are practice marks, since the real marks per part have not been announced.</p>
          </section>
          <div className="exam-modes">
            <button type="button" className="exam-mode nm irid featured" onClick={() => { setVer('A'); setMode('guided'); }}>
              <Icon name="practice" size={22} />
              <b>Guided mock exam</b>
              <span>Walks through Mock exam 1, the exam as given, in small steps, with a plain-language explanation, the working and the usual slip. Start here if the exam feels big.</span>
            </button>
            {mockExams.map((m) => {
              const last = progress.exams[`acc-mock:${m.id}`];
              return (
                <button key={m.id} type="button" className="exam-mode nm irid" onClick={() => { setVer(m.id); setMode('sit'); }}>
                  <Icon name="dice" size={22} />
                  <b>{m.label}</b>
                  <span>{m.subtitle}. About {m.minutes} minutes.{last ? ` Last score: ${last.got} of ${last.of}.` : ''}</span>
                </button>
              );
            })}
            {cvpPractice.map((m) => {
              const last = progress.exams[`acc-mock:${m.id}`];
              return (
                <button key={m.id} type="button" className="exam-mode nm irid" onClick={() => { setVer(m.id); setMode('sit'); }}>
                  <Icon name="practice" size={22} />
                  <b>{m.label}</b>
                  <span>Cost-volume-profit: {m.subtitle}. About {m.minutes} minutes.{last ? ` Last score: ${last.got} of ${last.of}.` : ''}</span>
                </button>
              );
            })}
            {pool.length > 0 && (
              <button type="button" className="exam-mode nm irid" onClick={() => { setDrawn(shuffle(pool).slice(0, Math.min(5, pool.length))); setMode('older'); }}>
                <Icon name="practice" size={22} />
                <b>Short exercises ({pool.length})</b>
                <span>Smaller written exercises from each topic, with model answers. Good for warming up.</span>
              </button>
            )}
          </div>
        </>
      )}

      {mode === 'sit' && (
        <MockSitting
          key={exam.id}
          exam={exam}
          clock={exam.practice ? null : <ExamClock minutes={120} />}
          onBack={back}
          onOther={() => {
            const group = exam.practice ? cvpPractice : mockExams;
            setVer(group[(group.findIndex((m) => m.id === ver) + 1) % group.length].id);
          }}
        />
      )}

      {mode === 'guided' && <GuidedMock exam={exam} versions={mockExams} onPick={setVer} onBack={back} />}

      {mode === 'older' && drawn && (
        <>
          <div className="stack">
            {drawn.map((item, i) => (
              <ExamQuestion key={item.qid} q={item.q} qid={item.qid} heading={`${i + 1} of ${drawn.length} · ${item.topic}`} />
            ))}
          </div>
          <div className="row">
            <button type="button" className="button" onClick={() => setDrawn(shuffle(pool).slice(0, Math.min(5, pool.length)))}>New random set</button>
            <button type="button" className="button secondary" onClick={back}>Back to the exam menu</button>
          </div>
        </>
      )}
    </div>
  );
}

// Foundations of Sport Management: how to sit the exam and what to prepare for each likely essay theme.
function ExamPrep({ practice }) {
  const p = examPrep;
  const totalMinutes = p.timePlan.reduce((n, x) => n + x.minutes, 0);
  return (
    <div className="stack-lg">
      <section className="exam-format glass" aria-label="Format and time plan">
        <h2>The exam and a time plan</h2>
        <ul className="exam-parts">
          {p.format.map((f) => (
            <li key={f.part}><strong>{f.part}.</strong> {f.detail}</li>
          ))}
        </ul>
        <p className="meta">{p.note}</p>
        <h3>Time plan ({totalMinutes} minutes)</h3>
        <ol className="exam-parts">
          {p.timePlan.map((t) => (
            <li key={t.part}><strong>{t.part}: {t.minutes} min</strong>{t.points ? ` (${t.points} points)` : ''}. {t.tip}</li>
          ))}
        </ol>
      </section>

      <section className="exam-format glass" aria-label="How to answer each part">
        <h2>Part A. Multiple choice</h2>
        <ul className="exam-parts">
          {p.mcqTips.map((t, i) => (<li key={i}><Rich text={t} /></li>))}
        </ul>
        <h2>Part B. Short answers</h2>
        <ul className="exam-parts">
          {p.shortMethod.map((t, i) => (<li key={i}><Rich text={t} /></li>))}
        </ul>
        <h2>Part C. Essays</h2>
        <ol className="exam-parts">
          {p.essayMethod.map((e) => (
            <li key={e.step}><strong>{e.step}.</strong> <Rich text={e.text} /></li>
          ))}
        </ol>
        <p className="meta"><Rich text={p.essayAim} /></p>
        <p className="meta">{p.essayWords}</p>
      </section>

      {p.themes.map((t) => (
        <section key={t.id} className="exam-format glass" aria-label={t.title}>
          <h2>{t.title}</h2>
          <p className="meta">{t.ask}</p>
          <h3>What to cover</h3>
          <ul className="exam-parts">
            {t.timeline.map((x, i) => (<li key={i}><Rich text={x} /></li>))}
          </ul>
          <h3>Evidence to use</h3>
          <ul className="exam-parts">
            {t.evidence.map((x, i) => (<li key={i}><Rich text={x} /></li>))}
          </ul>
          <h3>Essay plan</h3>
          <ol className="exam-parts">
            {t.plan.map((x, i) => (<li key={i}><Rich text={x} /></li>))}
          </ol>
          <p className="meta">
            <strong>Study:</strong>{' '}
            {t.topics.map(([id, label], i) => (
              <span key={id}>{i > 0 && ' · '}<Link className="text-link" to={`/topic/${id}`}>{label}</Link></span>
            ))}
          </p>
          <div className="row">
            <button type="button" className="button secondary" onClick={() => practice(t.practice.short)}>Practice the short answers ({t.practice.short.length})</button>
            <button type="button" className="button" onClick={() => practice(t.practice.essay)}>Practice the essays ({t.practice.essay.length})</button>
          </div>
        </section>
      ))}

      <section className="exam-format glass" aria-label="Numbers to know">
        <h2>Numbers and facts to know</h2>
        <ul className="exam-parts">
          {p.numbers.map(([k, v]) => (<li key={k}><strong>{k}.</strong> {v}</li>))}
        </ul>
        <h3>What is not covered yet</h3>
        <ul className="exam-parts">
          {p.gaps.map((g, i) => (<li key={i}><Rich text={g} /></li>))}
        </ul>
      </section>
    </div>
  );
}

export default function ExamPracticePage() {
  const { courseId } = useParams();
  const course = getCourse(courseId);
  const pool = useMemo(
    () =>
      course
        ? topicsForCourse(course.id).flatMap((t) =>
            (t.exam || []).map((q) => ({ q, qid: `${t.id}:${q.id}`, topic: t.title })),
          )
        : [],
    [course],
  );
  const bank = useMemo(
    () => (course?.examBank || []).map((q) => ({ q, qid: `bank:${q.id}`, topic: q.area })),
    [course],
  );
  const mcq = useMemo(() => (course ? mcqPool(course.id) : []), [course]);
  const [set, setSet] = useState(null);
  const [mode, setMode] = useState(null); // format view: null | 'mock' | 'mcq' | 'short' | 'essay' | 'older'
  const [mock, setMock] = useState(null);
  const [drawn, setDrawn] = useState(null);

  if (!course) {
    return (
      <div className="stack">
        <h1>Course not found</h1>
        <Link to="/">Back to courses</Link>
      </div>
    );
  }

  const crumbs = (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link to="/">Courses</Link> <span aria-hidden="true">/</span>{' '}
      <Link to={`/course/${course.id}`}>{course.short}</Link> <span aria-hidden="true">/</span> <span>Exam practice</span>
    </nav>
  );


  // ------------------------------------------------------------------ all-multiple-choice exam (Business Strategy)
  if (course.mcqExam) {
    const fmt = course.examFormat;
    const titles = Object.fromEntries(topicsForCourse(course.id).map((t) => [t.id, t.title]));
    const items = (course.examBank || []).map((b) => ({ b, t: titles[b.topic] || b.topic }));
    const singles = items.filter(({ b }) => b.answers.length === 1);
    const multis = items.filter(({ b }) => b.answers.length > 1);

    function build(kind) {
      const take = (list, n) => shuffle(list).slice(0, Math.min(n, list.length));
      const mk = (nSingle, nMulti) =>
        shuffle([
          ...take(singles, nSingle).map(({ b, t }) => prepItem(b, t)),
          ...take(multis, nMulti).map(({ b, t }) => prepItem(b, t)),
        ]);
      if (kind === 'mock') return mk(45, 15);
      if (kind === 'quick') return mk(15, 5);
      return mk(0, 10);
    }
    function start(kind) {
      setMock({ kind, qs: build(kind), id: Date.now() });
      setMode(kind);
    }
    const leave = () => {
      setMode(null);
      setMock(null);
    };

    return (
      <div className="stack-lg narrow" data-course={course.id}>
        <header className="stack">
          {crumbs}
          <h1>Exam practice</h1>
          <p className="lead">Built to match the real final exam: {fmt.minutes / 60} hours, all multiple choice, and some questions with more than one correct answer.</p>
        </header>

        {mode === null && (
          <>
            <section className="exam-format glass" aria-label="The real exam format">
              <h2>What the real exam looks like</h2>
              <ol className="exam-parts">
                {fmt.parts.map((pt) => (
                  <li key={pt.name}><strong>{pt.name}.</strong> {pt.detail}</li>
                ))}
              </ol>
              <p className="meta">The exam is on {fmt.date}, but the number of questions and how partial answers are marked have not been announced. The mock below uses 60 questions as a guess, and marks “select ALL” questions all-or-nothing, which is the strictest reading.</p>
            </section>
            <div className="exam-modes">
              <button type="button" className="exam-mode nm irid" onClick={() => start('mock')}>
                <Icon name="dice" size={22} />
                <b>Full mock exam</b>
                <span>60 questions (45 single answer and 15 “select ALL”) with the 2-hour clock.</span>
              </button>
              <button type="button" className="exam-mode nm irid" onClick={() => start('quick')}>
                <Icon name="practice" size={22} />
                <b>Quick set</b>
                <span>20 questions, with 5 “select ALL”. No clock.</span>
              </button>
              <button type="button" className="exam-mode nm irid" onClick={() => start('multi')}>
                <Icon name="practice" size={22} />
                <b>“Select ALL” drill ({multis.length})</b>
                <span>10 questions that all have more than one correct answer. The hardest type to get right.</span>
              </button>
            </div>
          </>
        )}

        {mock && ['mock', 'quick', 'multi'].includes(mode) && (
          <McqSitting
            key={mock.id}
            courseId={course.id}
            qs={mock.qs}
            clock={mode === 'mock'}
            minutes={fmt.minutes}
            onNew={() => start(mode)}
            onBack={leave}
          />
        )}
      </div>
    );
  }

  // ------------------------------------------------------------------ mock exams in the instructor's style (Accounting)
  if (course.mockSets) {
    return (
      <MockSets
        course={course}
        crumbs={crumbs}
        pool={pool}
      />
    );
  }

  // ------------------------------------------------------------------ real question bank (Market Research)
  // The final exam is drawn from the instructor's bank of 140 questions: multiple choice plus open-ended answers of at most 15 words.
  if (course.bankExam) {
    const titles = Object.fromEntries(topicsForCourse(course.id).map((t) => [t.id, t.title]));
    const mcqs = (course.examBank || []).filter((b) => b.kind === 'mcq');
    const opens = (course.examBank || []).filter((b) => b.kind === 'short');
    const take = (list, n) => shuffle(list).slice(0, Math.min(n, list.length));
    const prep = (list, n) => take(list, n).map((b) => prepItem(b, titles[b.topic] || b.topic));

    function startBank(kind) {
      if (kind === 'mock') setMock({ kind, qs: prep(mcqs, MR_MOCK_MCQ), opens: take(opens, MR_MOCK_OPEN), id: Date.now() });
      if (kind === 'mcq') setMock({ kind, qs: prep(mcqs, 20), opens: [], id: Date.now() });
      if (kind === 'open') setMock({ kind, qs: [], opens: take(opens, MR_MOCK_OPEN + 2), id: Date.now() });
      setMode(kind);
    }
    const leave = () => {
      setMode(null);
      setMock(null);
    };

    return (
      <div className="stack-lg narrow" data-course={course.id}>
        <header className="stack">
          {crumbs}
          <h1>Exam practice</h1>
          <p className="lead">Built from the real exam question bank: Wednesday 16 December 2026, 13:00 to 15:00, closed book, no AI.</p>
        </header>

        {mode === null && (
          <>
            <section className="exam-format glass" aria-label="The real exam format">
              <h2>What the real exam looks like</h2>
              <ol className="exam-parts">
                <li><strong>Drawn from a bank of 140 questions.</strong> The instructor will build the final exam from it.</li>
                <li><strong>Multiple choice.</strong> Choose one answer.</li>
                <li><strong>Open-ended.</strong> Short written answers of no more than 15 words.</li>
              </ol>
              <p className="meta">
                The question and correct answer wording is the instructor's, word for word. {mcqs.length} multiple-choice and {opens.length} open-ended questions are loaded so far; more are added as they arrive.
                The number of questions in the exam has not been announced, so the mock uses {MR_MOCK_MCQ} multiple-choice and {MR_MOCK_OPEN} open-ended as a guess.
                Where the answer schemes list only the correct answer, the other options and the explanations are written for this app.
              </p>
            </section>
            <div className="exam-modes">
              <button type="button" className="exam-mode nm irid" onClick={() => startBank('mock')}>
                <Icon name="dice" size={22} />
                <b>Full mock exam</b>
                <span>{Math.min(MR_MOCK_MCQ, mcqs.length)} multiple choice and {Math.min(MR_MOCK_OPEN, opens.length)} open-ended, with the 2-hour clock.</span>
              </button>
              <button type="button" className="exam-mode nm irid" onClick={() => startBank('mcq')}>
                <Icon name="practice" size={22} />
                <b>Multiple choice ({mcqs.length})</b>
                <span>20 random questions from the bank. No clock.</span>
              </button>
              <button type="button" className="exam-mode nm irid" onClick={() => startBank('open')}>
                <Icon name="practice" size={22} />
                <b>Open-ended ({opens.length})</b>
                <span>Write a 15-word answer, then compare with the model answer.</span>
              </button>
              <Link to={`/course/${course.id}/bank`} className="exam-mode nm irid">
                <Icon name="info" size={22} />
                <b>Browse the whole bank ({(course.examBank || []).length})</b>
                <span>Every question with its answer: search, filter by topic, and check what you got wrong.</span>
              </Link>
              <Link to={`/course/${course.id}/bank/study`} className="exam-mode nm irid">
                <Icon name="practice" size={22} />
                <b>Go through every question</b>
                <span>One at a time: try an answer, then mark it Need to review or Comfortable. Your marks are saved on this device.</span>
              </Link>
            </div>
          </>
        )}

        {mock && ['mock', 'mcq', 'open'].includes(mode) && (
          <>
            {mock.qs.length > 0 && (
              <McqSitting key={mock.id} courseId={course.id} qs={mock.qs} clock={mode === 'mock'} minutes={120} onNew={() => startBank(mode)} onBack={leave} />
            )}
            {mock.opens.length > 0 && (
              <>
                {mode === 'mock' && <h2>Open-ended questions</h2>}
                <div className="stack">
                  {mock.opens.map((q, i) => (
                    <ExamQuestion key={q.id} q={q} qid={`bank:${q.id}`} heading={`${i + 1} of ${mock.opens.length} · ${titles[q.topic] || q.topic}`} />
                  ))}
                </div>
              </>
            )}
            {mock.qs.length === 0 && (
              <div className="row">
                <button type="button" className="button" onClick={() => startBank(mode)}>New random set</button>
                <button type="button" className="button secondary" onClick={leave}>Back to the exam menu</button>
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  // ------------------------------------------------------------------ 6 multiple choice + a reflective essay (Time Management)
  // The final is 1 hour: 6 multiple choice questions and a self-reflection essay of about 10 lines. No sample questions were shared.
  if (course.reflectiveExam) {
    const fmt = course.examFormat;
    const titles = Object.fromEntries(topicsForCourse(course.id).map((t) => [t.id, t.title]));
    const asItem = (q) => prepItem({ id: q.key, topic: q.topicId, q: q.q, options: q.options, answers: [q.answer], explanation: q.explanation, review: q.review }, titles[q.topicId] || q.topicId);
    const six = () => shuffle(mcq).slice(0, 6).map(asItem);
    const startSitting = (kind) => {
      setMock({ kind, id: Date.now(), qs: six(), essay: shuffle(essayPrompts)[0] });
      setMode(kind);
    };
    const leave = () => { setMode(null); setMock(null); setDrawn(null); };
    const back = (
      <div className="row">
        <button type="button" className="button secondary" onClick={leave}>Back to the exam menu</button>
      </div>
    );

    return (
      <div className="stack-lg narrow" data-course={course.id}>
        <header className="stack">
          {crumbs}
          <h1>Exam practice</h1>
          <p className="lead">Built to match the announced final: {fmt.minutes} minutes, 6 multiple choice questions and a short reflective essay.</p>
        </header>

        {mode === null && (
          <>
            <section className="exam-format glass" aria-label="The real exam format">
              <h2>What the real exam looks like</h2>
              <ol className="exam-parts">
                {fmt.parts.map((pt) => (
                  <li key={pt.name}><strong>{pt.name}.</strong> {pt.detail}</li>
                ))}
              </ol>
              <p className="meta"><strong>It tests:</strong> {fmt.focus}</p>
              <p className="meta">The instructor has not shared sample questions or the essay prompt, so everything here is written for this guide. Questions cover only the sessions added so far. Time management and emotions will be added when those slides arrive.</p>
            </section>
            <div className="exam-modes">
              <button type="button" className="exam-mode nm irid" onClick={() => startSitting('mock')}>
                <Icon name="dice" size={22} />
                <b>Full mock exam</b>
                <span>6 multiple choice questions and 1 reflective essay of about 10 lines, with the 1-hour clock.</span>
              </button>
              <button type="button" className="exam-mode nm irid" onClick={() => startSitting('mcq')}>
                <Icon name="practice" size={22} />
                <b>6 multiple choice</b>
                <span>A random set of 6 from all topics, with no clock. Each wrong answer links back to the topic.</span>
              </button>
              <button type="button" className="exam-mode nm irid" onClick={() => startSitting('essay')}>
                <Icon name="practice" size={22} />
                <b>Reflective essay ({essayPrompts.length} prompts)</b>
                <span>One random prompt. Write about 10 lines about yourself, then check your points against the model structure.</span>
              </button>
              {pool.length > 0 && (
                <button type="button" className="exam-mode nm irid" onClick={() => { setDrawn(shuffle(pool).slice(0, Math.min(3, pool.length))); setMode('topic'); }}>
                  <Icon name="practice" size={22} />
                  <b>Topic questions ({pool.length})</b>
                  <span>Short written questions from each topic. Good for revising the ideas in your own words.</span>
                </button>
              )}
            </div>
          </>
        )}

        {mode === 'mock' && mock && (
          <>
            <ExamClock minutes={fmt.minutes} />
            <section className="stack" aria-label="Part 1 multiple choice">
              <h2 className="exam-section">Part 1. Multiple choice (6 questions)</h2>
              <McqSitting key={mock.id} qs={mock.qs} compact courseId={course.id} />
            </section>
            <section className="stack" aria-label="Part 2 reflective essay">
              <h2 className="exam-section">Part 2. Reflective essay (about 10 lines)</h2>
              <ExamQuestion q={mock.essay} qid={`reflect:${mock.essay.id}`} heading="Self-reflection" note={mock.essay.note} />
            </section>
            <div className="row">
              <button type="button" className="button" onClick={() => startSitting('mock')}>New mock exam</button>
              {back}
            </div>
          </>
        )}

        {mode === 'mcq' && mock && (
          <McqSitting key={mock.id} qs={mock.qs} courseId={course.id} onNew={() => startSitting('mcq')} onBack={leave} />
        )}

        {mode === 'essay' && mock && (
          <>
            <ExamQuestion key={mock.id} q={mock.essay} qid={`reflect:${mock.essay.id}`} heading="Self-reflection" note={mock.essay.note} />
            <div className="row">
              <button type="button" className="button" onClick={() => startSitting('essay')}>New prompt</button>
              {back}
            </div>
          </>
        )}

        {mode === 'topic' && drawn && (
          <>
            <div className="stack">
              {drawn.map((item, i) => (
                <ExamQuestion key={item.qid} q={item.q} qid={item.qid} heading={`${i + 1} of ${drawn.length} · ${item.topic}`} />
              ))}
            </div>
            <div className="row">
              <button type="button" className="button" onClick={() => setDrawn(shuffle(pool).slice(0, Math.min(3, pool.length)))}>New random set</button>
              {back}
            </div>
          </>
        )}
      </div>
    );
  }

  // ------------------------------------------------------------------ courses with a known exam format
  if (course.examFormat) {
    const fmt = course.examFormat;
    const titles = Object.fromEntries(topicsForCourse(course.id).map((t) => [t.id, t.title]));
    const shorts = bank.filter((b) => b.q.kind === 'short');
    const essays = bank.filter((b) => b.q.kind === 'essay');
    const core = essays.filter((b) => b.q.group === 'core');
    const choice = essays.filter((b) => b.q.group === 'choice');
    const twoAnswer = bank.filter((b) => b.q.kind === 'mcq' && b.q.answers.length > 1).length;
    const byId = Object.fromEntries(bank.map((b) => [b.q.id, b]));

    function startMock() {
      setMock(buildMock(bank.map((b) => b.q), mcq, titles));
      setMode('mock');
    }
    function draw(m) {
      if (m === 'short') setDrawn(shuffle(shorts).slice(0, 4));
      if (m === 'essay') setDrawn([shuffle(core)[0], ...shuffle(choice).slice(0, 2)]);
      if (m === 'older') setDrawn(shuffle(pool).slice(0, Math.min(5, pool.length)));
      setMode(m);
    }
    // Practice a chosen set of items from the exam prep guide.
    function practice(ids) {
      setDrawn(ids.map((id) => byId[id]).filter(Boolean));
      setMode('chosen');
    }

    const back = (
      <div className="row">
        <button type="button" className="button secondary" onClick={() => { setMode(null); setMock(null); setDrawn(null); }}>Back to the exam menu</button>
      </div>
    );

    return (
      <div className="stack-lg narrow" data-course={course.id}>
        <header className="stack">
          {crumbs}
          <h1>Exam practice</h1>
          <p className="lead">Built to match the real final exam: {fmt.date}, {fmt.minutes / 60} hours, {fmt.mode.toLowerCase()}.</p>
        </header>

        {mode === null && (
          <>
            <section className="exam-format glass" aria-label="The real exam format">
              <h2>What the real exam looks like</h2>
              <ol className="exam-parts">
                {fmt.parts.map((pt) => (
                  <li key={pt.name}><strong>{pt.name}.</strong> {pt.detail}</li>
                ))}
              </ol>
              <p className="meta"><strong>It tests:</strong> {fmt.focus}</p>
              <p className="meta">The multiple choice part is 14 single-answer questions (1 point) and 3 “choose TWO” questions (we count 2 points each) to reach 20. The short answers here are 8, 8, 7 and 7 points, and the essays are 17 and 18 points. Those splits are our assumption, since the instructor gave only the totals.</p>
            </section>
            <div className="exam-modes">
              <button type="button" className="exam-mode nm irid" onClick={startMock}>
                <Icon name="dice" size={22} />
                <b>Full mock exam</b>
                <span>17 multiple choice (3 choose-two), 4 short answers and 2 essays (one compulsory, one from two). 85 points, with the 2-hour clock.</span>
              </button>
              <button type="button" className="exam-mode nm irid" onClick={() => setMode('prep')}>
                <Icon name="practice" size={22} />
                <b>Exam prep guide</b>
                <span>Time plan, how to write short answers and essays, and plans for technology, the five pillars, and women’s sport and pay.</span>
              </button>
              <button type="button" className="exam-mode nm irid" onClick={() => setMode('mcq')}>
                <Icon name="practice" size={22} />
                <b>Multiple choice</b>
                <span>{mcq.length + bank.filter((b) => b.q.kind === 'mcq').length} questions, including {twoAnswer} choose-two, in the Quick test and the daily quiz.</span>
              </button>
              <button type="button" className="exam-mode nm irid" onClick={() => draw('short')}>
                <Icon name="practice" size={22} />
                <b>Short answers ({shorts.length})</b>
                <span>4 random questions. Answer with one separate point per mark, then mark yourself.</span>
              </button>
              <button type="button" className="exam-mode nm irid" onClick={() => draw('essay')}>
                <Icon name="practice" size={22} />
                <b>Essays ({essays.length})</b>
                <span>One everyone answers and two to choose from. Practice planning an argument.</span>
              </button>
              {pool.length > 0 && (
                <button type="button" className="exam-mode nm irid" onClick={() => draw('older')}>
                  <Icon name="practice" size={22} />
                  <b>Topic questions ({pool.length})</b>
                  <span>Shorter written questions from each lecture topic.</span>
                </button>
              )}
            </div>
          </>
        )}

        {mode === 'prep' && (
          <>
            <ExamPrep practice={practice} />
            {back}
          </>
        )}

        {mode === 'mock' && mock && (
          <>
            <ExamClock minutes={fmt.minutes} />
            <section className="stack" aria-label="Part A multiple choice">
              <h2 className="exam-section">Part A. Multiple choice (20 points)</h2>
              <p className="meta">17 questions. Choose the best answer. Three questions say “choose TWO” and need both correct answers.</p>
              <McqSitting qs={mock.mcq} weighted compact courseId={course.id} />
            </section>
            <section className="stack" aria-label="Part B short answers">
              <h2 className="exam-section">Part B. Short answers (30 points)</h2>
              <p className="meta">Four questions. Give one separate, specific point for every mark. Short sentences or bullet points are fine.</p>
              {mock.shorts.map((q, i) => (
                <ExamQuestion key={q.id} q={q} qid={`bank:${q.id}`} heading={`${i + 1} of ${mock.shorts.length} · ${q.area}`} note={q.note} />
              ))}
            </section>
            <section className="stack" aria-label="Part C essays">
              <h2 className="exam-section">Part C. Essays (35 points)</h2>
              <p className="meta">Write proper essays with an introduction, body and conclusion. Essay 1 is compulsory. For essay 2, choose one of the two options.</p>
              <ExamQuestion q={mock.core} qid={`bank:${mock.core.id}`} heading={`Essay 1 (everyone) · ${mock.core.area}`} note={mock.core.note} />
              <p className="meta"><strong>Essay 2: choose one of these two.</strong></p>
              {mock.choice.map((q, i) => (
                <ExamQuestion key={q.id} q={q} qid={`bank:${q.id}`} heading={`Option ${String.fromCharCode(65 + i)} · ${q.area}`} note={q.note} />
              ))}
            </section>
            <div className="row">
              <button type="button" className="button" onClick={startMock}>New mock exam</button>
              {back}
            </div>
          </>
        )}

        {mode === 'mcq' && (
          <div className="glass" style={{ padding: 24 }}>
            <p>The multiple choice questions are in the Quick test, which shows a review link for every answer you miss. The extra choose-two questions appear in the daily quiz and in the full mock exam.</p>
            <div className="row">
              <Link to={`/course/${course.id}/test`} className="button fit">Open the Quick test</Link>
              {back}
            </div>
          </div>
        )}

        {(mode === 'short' || mode === 'essay' || mode === 'older' || mode === 'chosen') && drawn && (
          <>
            {mode === 'essay' && (
              <p className="meta">Essay 1 is the one everyone answers. Pick one of the other two for essay 2, and plan your argument before you read the model answer.</p>
            )}
            <div className="stack">
              {drawn.map((item, i) => {
                const q = item.q || item;
                const qid = item.qid || `bank:${q.id}`;
                const label =
                  mode === 'essay'
                    ? i === 0 ? `Essay 1 (everyone) · ${q.area}` : `Option ${String.fromCharCode(64 + i)} for essay 2 · ${q.area}`
                    : `${i + 1} of ${drawn.length} · ${item.topic || q.area}`;
                return <ExamQuestion key={qid} q={q} qid={qid} heading={label} note={q.note} />;
              })}
            </div>
            <div className="row">
              {mode !== 'chosen' && <button type="button" className="button" onClick={() => draw(mode)}>New random set</button>}
              {back}
            </div>
          </>
        )}
      </div>
    );
  }

  // ------------------------------------------------------------------ other courses
  return (
    <div className="stack-lg narrow" data-course={course.id}>
      <header className="stack">
        {crumbs}
        <h1>Exam practice</h1>
        <p className="lead">
          Written questions at exam level. Write your own answer first, then compare with the model answer and mark yourself point by point.
        </p>
      </header>

      {pool.length === 0 ? (
        <div className="glass" style={{ padding: 24 }}>
          <p>No exam-style questions are ready for this course yet.</p>
        </div>
      ) : !set ? (
        <>
          <div className="size-picker" role="group" aria-label="How many questions">
            {[3, 5, 8].map((n) => (
              <button key={n} type="button" className="size-btn nm irid" onClick={() => setSet(shuffle(pool).slice(0, Math.min(n, pool.length)))}>
                <Icon name="dice" size={22} />
                <b>{Math.min(n, pool.length)}</b>
                <span>random questions</span>
              </button>
            ))}
          </div>
          <p className="meta">{pool.length} exam-style questions across {course.short}. You can also find them in the Practice section of each topic.</p>
        </>
      ) : (
        <>
          <div className="stack">
            {set.map((item, i) => (
              <ExamQuestion key={item.qid} q={item.q} qid={item.qid} heading={`${i + 1} of ${set.length} · ${item.topic}`} />
            ))}
          </div>
          <div className="row">
            <button type="button" className="button" onClick={() => setSet(shuffle(pool).slice(0, set.length))}>New random {set.length}</button>
            <button type="button" className="button secondary" onClick={() => setSet(null)}>Change size</button>
          </div>
        </>
      )}
    </div>
  );
}
