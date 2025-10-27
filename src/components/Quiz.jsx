import { useEffect, useState } from 'react';
import QuizQuestion from '@components/QuizQuestion';
import { useProgress } from '@context/ProgressContext';

const Quiz = ({ title = 'Ejercicios', questions = [], courseKey }) => {
  const [results, setResults] = useState({}); // id -> {correct, answer}
  const [awarded, setAwarded] = useState(false);
  const { recordQuizResult, badges } = useProgress();

  const handleAnswered = (id, correct, answer) => {
    setResults((prev) => ({ ...prev, [id]: { correct, answer } }));
  };

  const correctCount = Object.values(results).filter(r => r.correct).length;
  const total = questions.length;

  // Record progress when quiz state changes
  useEffect(() => {
    if (!courseKey || total === 0) return;
    
    // Only record if we have at least one answer
    const answeredCount = Object.keys(results).length;
    if (answeredCount === 0) return;
    
    recordQuizResult(courseKey, correctCount, total);
    const completed = correctCount >= total && total > 0;
    setAwarded(completed && !!courseKey);
  }, [courseKey, correctCount, total, results]);

  const resetAll = () => {
    setResults({});
    setAwarded(false);
  };

  return (
    <section className="mt-12">
      <div className="bg-linear-to-r from-purple-50 to-pink-50 rounded-3xl p-8 shadow-xl border border-purple-100">
        <h2 className="text-3xl font-bold text-purple-700 mb-6">{title} ✍️</h2>
        <p className="text-gray-700 mb-6">Responde las preguntas. Puedes comprobar cada una y reintentar.</p>

        <div className="space-y-6">
          {questions.map((q) => (
            <QuizQuestion key={q.id} question={q} onAnswered={handleAnswered} />
          ))}
        </div>

        {awarded && (
          <div className="mt-6 p-4 rounded-2xl border border-green-200 bg-green-50">
            <p className="font-bold text-green-700">¡Quiz completado! 🏅 Has ganado la insignia de este curso.</p>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between bg-white border border-gray-200 p-4 rounded-2xl">
          <p className="text-lg">Puntuación: <span className="font-bold text-purple-700">{correctCount}</span> / {questions.length}</p>
          <button onClick={resetAll} type="button" className="px-4 py-2 rounded-xl bg-gray-100 text-gray-800 hover:bg-gray-200">Reiniciar todo</button>
        </div>
      </div>
    </section>
  );
};

export default Quiz;
