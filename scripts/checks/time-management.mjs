// Time Management & Collaborative Work: the three finished topics, the "coming soon" sessions and the exam format.
import { getCourse, topicsForCourse } from '../../src/data/index.js';
import { essayPrompts } from '../../src/data/time-management/essay-prompts.js';

export default function ({ eq, ok_ }) {
  const course = getCourse('time-management');
  const topics = topicsForCourse('time-management');
  ok_(!!course, 'time management: the course exists');
  eq(topics.length, 3, 'time management: three topics are ready');
  eq(course.examFormat.minutes, 60, 'time management: the final exam is 1 hour');
  ok_(course.reflectiveExam === true, 'time management: uses the reflective exam practice');
  const units = course.blocks.flatMap((b) => b.units);
  for (const id of ['styles-time-management', 'styles-emotions']) {
    ok_(units.some((u) => u.id === id) && !topics.some((t) => t.id === id), `time management: ${id} stays "coming soon" until slides arrive`);
  }
  for (const t of topics) {
    ok_(t.terms.length >= 8, `time management: ${t.id} has 8 or more terms`);
    ok_(t.cards.length >= 8, `time management: ${t.id} has 8 or more flashcards`);
    ok_(t.questions.length >= 10, `time management: ${t.id} has 10 or more multiple choice questions`);
    ok_(t.exam.length >= 2, `time management: ${t.id} has 2 or more written questions`);
    eq(t.sports.universe, 'crestline', `time management: ${t.id} uses the Crestline universe`);
    for (const e of t.exam) {
      eq(e.marks, e.marking.length, `time management: ${t.id}:${e.id} marks equal the number of marking points`);
    }
  }
  for (const p of essayPrompts) {
    eq(p.marks, p.marking.length, `time management: essay prompt ${p.id} marks equal the number of marking points`);
    ok_(p.answer.length >= 3 && p.q.length > 40, `time management: essay prompt ${p.id} has a guide`);
  }
  // The behavioral styles table must keep every color mapped to the right pair of parameters.
  const styles = topics.find((t) => t.id === 'behavioral-styles');
  const table = styles.plain.flatMap((s) => s.blocks).find((b) => b.type === 'table' && b.head[0] === 'Color');
  const map = Object.fromEntries(table.rows.map((r) => [r[0], `${r[1]}|${r[2].split(':')[0]}`]));
  eq(map.Red, 'Thought|Extroverted', 'time management: red is thought and extroverted');
  eq(map.Yellow, 'Feelings|Extroverted', 'time management: yellow is feelings and extroverted');
  eq(map.Green, 'Feelings|Introverted', 'time management: green is feelings and introverted');
  eq(map.Blue, 'Thought|Introverted', 'time management: blue is thought and introverted');
}
