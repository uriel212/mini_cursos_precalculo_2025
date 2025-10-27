import QuizComplete from '@components/QuizComplete';
import { quizzes } from '@data/quizzes';
import { Link } from 'react-router-dom';

const QuizLinearFunction = () => {
  return (
    <>
      <QuizComplete
        title="📏 Quiz: Función Lineal"
        questions={quizzes['funcion-lineal'] || []}
        courseKey="funcion-lineal"
      />
      <div className="container mx-auto max-w-4xl px-4 pb-8">
        <Link
          to="/curso/funcion-lineal"
          className="inline-block px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl text-gray-700 font-semibold transition-colors"
        >
          ← Volver al curso
        </Link>
      </div>
    </>
  );
};

export default QuizLinearFunction;
