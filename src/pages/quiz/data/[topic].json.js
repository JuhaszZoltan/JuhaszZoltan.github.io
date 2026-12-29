import { loadQuiz } from '../../../lib/quiz.mjs';
import { isOpen } from '../../../lib/unfinished.mjs';

// Témánként egy fájl: a böngésző csak a kiválasztott vizsga témáit tölti le.
export const getStaticPaths = () => (isOpen('quiz') ? loadQuiz() : []).flatMap((exam) => exam.topics)
  .filter((t) => t.questions.length).map((t) => ({ params: { topic: t.id }, props: { questions: t.questions } }));
export const GET = ({ props }) => new Response(JSON.stringify(props.questions), { headers: { 'Content-Type': 'application/json' } });
