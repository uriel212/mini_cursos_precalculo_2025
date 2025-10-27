import { useState, useEffect } from 'react';
import QuizQuestionSimple from '@components/QuizQuestionSimple';
import { useProgress } from '@context/ProgressContext';

const QuizComplete = ({ title = 'Quiz', questions = [], courseKey }) => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const { recordQuizResult } = useProgress();

  const handleAnswer = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const calculateResults = () => {
    let correct = 0;
    questions.forEach((q) => {
      const userAnswer = answers[q.id];
      if (userAnswer === undefined || userAnswer === '') return;

      let isCorrect = false;
      if (q.type === 'truefalse') {
        isCorrect = String(userAnswer) === String(q.correctAnswer);
      } else if (q.type === 'numeric') {
        const tolerance = q.tolerance || 0;
        isCorrect = Math.abs(parseFloat(userAnswer) - q.correctAnswer) <= tolerance;
      } else {
        isCorrect = userAnswer === q.correctAnswer;
      }
      if (isCorrect) correct++;
    });
    return { correct, total: questions.length };
  };

  const handleSubmit = () => {
    const { correct, total } = calculateResults();
    setSubmitted(true);

    if (courseKey) {
      recordQuizResult(courseKey, correct, total);
    }

    // Show confetti animation if perfect score
    if (correct === total && total > 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }

    // Scroll to top to see results
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setShowConfetti(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { correct, total } = submitted ? calculateResults() : { correct: 0, total: questions.length };
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
  const allAnswered = questions.length > 0 && questions.every(q => answers[q.id] !== undefined && answers[q.id] !== '');

  return (
    <div className="min-h-screen bg-linear-to-b from-purple-50 to-pink-50 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Confetti Animation */}
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
            <div className="text-center animate-bounce">
              <div className="text-9xl mb-4">🎉</div>
              <div className="text-6xl font-bold text-purple-600 mb-2">¡PERFECTO!</div>
              <div className="text-3xl text-pink-600">¡Todas las respuestas correctas! 🌟</div>
            </div>
            {/* Confetti elements */}
            <div className="absolute inset-0">
              {[...Array(50)].map((_, i) => (
                <div
                  key={i}
                  className="absolute animate-ping"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    fontSize: `${20 + Math.random() * 30}px`,
                  }}
                >
                  {['🎊', '🎉', '⭐', '✨', '🌟', '💫'][Math.floor(Math.random() * 6)]}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-purple-600 mb-3">{title}</h1>
          {!submitted ? (
            <p className="text-xl text-gray-700">Responde todas las preguntas y envía tu quiz al final</p>
          ) : (
            <div className="mt-4">
              <div className={`inline-block px-8 py-4 rounded-3xl ${
                percentage === 100
                  ? 'bg-linear-to-r from-green-400 to-emerald-500'
                  : percentage >= 70
                    ? 'bg-linear-to-r from-blue-400 to-cyan-500'
                    : 'bg-linear-to-r from-orange-400 to-red-500'
              } text-white shadow-xl`}>
                <p className="text-3xl font-bold">{correct} / {total}</p>
                <p className="text-xl">{percentage}% Correcto</p>
              </div>
              {percentage === 100 && (
                <p className="text-2xl mt-4 text-green-600 font-bold">🏅 ¡Insignia ganada!</p>
              )}
            </div>
          )}
        </div>

        {/* Questions */}
        <div className="space-y-6 mb-8">
          {questions.map((q, index) => (
            <div key={q.id}>
              <div className="mb-2">
                <span className="inline-block bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Pregunta {index + 1} de {questions.length}
                </span>
              </div>
              <QuizQuestionSimple
                question={q}
                onAnswer={handleAnswer}
                userAnswer={answers[q.id]}
                showResult={submitted}
              />
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="sticky bottom-4 bg-white rounded-3xl shadow-2xl p-6 border-2 border-purple-200">
          {!submitted ? (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-700">
                  <span className="font-bold text-purple-600">{Object.keys(answers).length}</span> de {questions.length} respondidas
                </p>
                {!allAnswered && (
                  <p className="text-sm text-orange-600">⚠️ Responde todas las preguntas antes de enviar</p>
                )}
              </div>
              <button
                onClick={handleSubmit}
                disabled={!allAnswered}
                className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all ${
                  allAnswered
                    ? 'bg-linear-to-r from-purple-500 to-pink-500 text-white hover:scale-105 shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                ✓ Enviar Quiz
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-purple-600">Quiz completado</p>
                <p className="text-gray-600">Revisa tus respuestas arriba</p>
              </div>
              <button
                onClick={handleReset}
                className="px-8 py-4 rounded-2xl font-bold text-lg bg-linear-to-r from-blue-500 to-cyan-500 text-white hover:scale-105 transition-all shadow-lg"
              >
                🔄 Intentar de nuevo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizComplete;
