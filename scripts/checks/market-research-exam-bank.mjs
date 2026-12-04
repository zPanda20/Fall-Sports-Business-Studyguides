// Market Research real exam bank: well formed, wired into the course, and used by the daily quiz and the mock.
// The wording of these questions is the instructor's, so the check pins that the bank stays in the shape the pages expect.
import { courses, topics, getCourse } from '../../src/data/index.js';
import { examBank } from '../../src/data/market-research/exam-bank.js';
import { buildCatalog } from '../../src/lib/dailyPick.js';

export default function ({ eq, ok_ }) {
  const course = getCourse('market-research');
  ok_(course.bankExam === true, 'MR bank: the course uses the real exam bank');
  ok_(course.examBank === examBank, 'MR bank: the course exposes the bank');
  const topicIds = new Set(topics.filter((t) => t.course === 'market-research').map((t) => t.id));
  eq(new Set(examBank.map((q) => q.id)).size, examBank.length, 'MR bank: unique ids');
  const mcqs = examBank.filter((q) => q.kind === 'mcq');
  const opens = examBank.filter((q) => q.kind === 'short');
  eq(mcqs.length + opens.length, examBank.length, 'MR bank: every item is multiple choice or open-ended');
  ok_(mcqs.length >= 40 && opens.length >= 5, `MR bank: loaded ${mcqs.length} multiple choice and ${opens.length} open-ended`);

  for (const q of mcqs) {
    ok_(topicIds.has(q.topic), `MR bank: ${q.id} topic ${q.topic} exists`);
    eq(q.options.length, 4, `MR bank: ${q.id} has four options`);
    eq(new Set(q.options).size, 4, `MR bank: ${q.id} options are distinct`);
    ok_(q.answers.length >= 1 && q.answers.every((a) => Number.isInteger(a) && a >= 0 && a < q.options.length), `MR bank: ${q.id} answer index is valid`);
    ok_(typeof q.explanation === 'string' && q.explanation.length > 20, `MR bank: ${q.id} has an explanation`);
    ok_(q.q.trim().endsWith('?'), `MR bank: ${q.id} is asked as a question`);
  }
  for (const q of opens) {
    ok_(topicIds.has(q.topic), `MR bank: ${q.id} topic ${q.topic} exists`);
    eq(q.maxWords, 15, `MR bank: ${q.id} has the 15-word limit`);
    ok_(q.marking.length === q.marks && q.answer.length >= 1, `MR bank: ${q.id} has a model answer and one marking point per mark`);
    for (const line of q.answer.filter((l) => l.startsWith('In 15 words or fewer: '))) {
      const words = line.replace('In 15 words or fewer: ', '').trim().split(/\s+/).length;
      ok_(words <= q.maxWords, `MR bank: ${q.id} model answer fits ${q.maxWords} words (is ${words})`);
    }
  }

  // Pinned from the screenshots: the regression question and the answers that are easy to get wrong.
  const m30 = examBank.find((q) => q.id === 'm30');
  eq(+(1.2 + 0.65 * 4).toFixed(2), 3.8, 'MR bank: 1.20 + 0.65 x 4 = 3.80');
  eq(m30.options[m30.answers[0]], '3.80.', 'MR bank: the regression question is keyed to 3.80');
  eq(examBank.find((q) => q.id === 'm6').options[examBank.find((q) => q.id === 'm6').answers[0]], 'The mean increases, while the median remains unchanged.', 'MR bank: outlier question is keyed correctly');

  // The daily quiz uses only the bank for this course, and skips the open-ended items.
  const mr = buildCatalog().filter((i) => i.courseId === 'market-research');
  eq(mr.length, mcqs.length, 'MR bank: the daily pool is exactly the multiple-choice bank');
  ok_(mr.every((i) => i.key.startsWith('bank:')), 'MR bank: no topic practice questions in the Market Research daily pool');
  ok_(courses.every((c) => c.id === 'market-research' || !c.bankExam), 'MR bank: only Market Research uses the bank-only mode');
}
