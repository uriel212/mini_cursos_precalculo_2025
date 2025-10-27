import { useState } from 'react';

/*
Question shape:
{
  id: string,
  type: 'multiple' | 'numeric' | 'truefalse',
  prompt: string,
  options?: string[], // for multiple
  correctAnswer: string | number | boolean,
  explanation?: string,
  tolerance?: number // for numeric
}
*/

const QuizQuestion = ({ question, onAnswered }) => {
  const [value, setValue] = useState('');
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);

  const normalize = (s) => (s ?? '').toString().trim().toLowerCase();

  const checkAnswer = () => {
    let correct = false;

    if (question.type === 'numeric') {
      const tol = question.tolerance ?? 0;
      const user = parseFloat((value ?? '').toString().replace(',', '.'));
      const expected = typeof question.correctAnswer === 'string' ? parseFloat(question.correctAnswer) : question.correctAnswer;
      if (!Number.isNaN(user) && !Number.isNaN(expected)) {
        correct = Math.abs(user - expected) <= tol;
      } else {
        correct = false;
      }
    } else if (question.type === 'multiple') {
      correct = normalize(value) === normalize(question.correctAnswer);
    } else if (question.type === 'truefalse') {
      const v = normalize(value);
      const exp = !!question.correctAnswer;
      correct = (v === 'true' && exp === true) || (v === 'false' && exp === false);
    }

    setIsCorrect(correct);
    setChecked(true);
    onAnswered?.(question.id, correct, value);
  };

  const reset = () => {
    setValue('');
    setChecked(false);
    setIsCorrect(null);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
      <p className="text-lg font-semibold text-gray-800 mb-4">{question.prompt}</p>

      {question.type === 'multiple' && (
        <div className="space-y-2">
          {question.options?.map((opt, i) => (
            <label key={i} className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-purple-300 cursor-pointer">
              <input
                type="radio"
                name={`q-${question.id}`}
                value={opt}
                checked={value === opt}
                onChange={(e) => setValue(e.target.value)}
              />
              <span className="text-gray-700">{opt}</span>
            </label>
          ))}
        </div>
      )}

      {question.type === 'numeric' && (
        <div className="flex items-center gap-3">
          <input
            type="text"
            inputMode="decimal"
            className="w-40 px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Escribe tu respuesta"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
      )}

      {question.type === 'truefalse' && (
        <div className="flex gap-4">
          <button
            type="button"
            className={`px-4 py-2 rounded-xl border ${value==='true' ? 'bg-purple-600 text-white' : 'bg-white text-gray-800'} border-gray-300`}
            onClick={() => setValue('true')}
          >Verdadero</button>
          <button
            type="button"
            className={`px-4 py-2 rounded-xl border ${value==='false' ? 'bg-purple-600 text-white' : 'bg-white text-gray-800'} border-gray-300`}
            onClick={() => setValue('false')}
          >Falso</button>
        </div>
      )}

      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={checkAnswer}
          className="px-4 py-2 rounded-xl bg-purple-600 text-white hover:bg-purple-700 disabled:opacity-50"
          disabled={value === ''}
        >Comprobar</button>
        {checked && (
          <button
            type="button"
            onClick={reset}
            className="px-4 py-2 rounded-xl bg-gray-100 text-gray-800 hover:bg-gray-200"
          >Reintentar</button>
        )}
      </div>

      {checked && (
        <div className={`mt-4 p-4 rounded-xl ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
          <p className={`font-bold ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
            {isCorrect ? '¡Correcto! 🎉' : 'No es correcto, ¡inténtalo de nuevo!'}
          </p>
          {question.explanation && (
            <p className="text-gray-700 mt-2">{question.explanation}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default QuizQuestion;
