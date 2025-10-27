import { useState } from 'react';

const QuizQuestionSimple = ({ question, onAnswer, userAnswer, showResult }) => {
  const { id, type, prompt, options, correctAnswer } = question;
  const [localAnswer, setLocalAnswer] = useState(userAnswer || '');

  const handleChange = (value) => {
    setLocalAnswer(value);
    onAnswer(id, value);
  };

  const isCorrect = showResult && (
    type === 'truefalse' 
      ? String(localAnswer) === String(correctAnswer)
      : type === 'numeric'
        ? Math.abs(parseFloat(localAnswer) - correctAnswer) <= (question.tolerance || 0)
        : localAnswer === correctAnswer
  );

  return (
    <div className={`p-6 rounded-2xl border-2 ${
      showResult 
        ? isCorrect 
          ? 'border-green-400 bg-green-50' 
          : 'border-red-300 bg-red-50'
        : 'border-purple-200 bg-white'
    }`}>
      <p className="text-lg font-semibold text-gray-800 mb-4">{prompt}</p>

      {type === 'multiple' && (
        <div className="space-y-2">
          {options.map((opt, idx) => (
            <label
              key={idx}
              className={`flex items-center p-3 rounded-xl cursor-pointer transition-colors ${
                showResult && opt === correctAnswer
                  ? 'bg-green-200 border-2 border-green-400'
                  : localAnswer === opt
                    ? 'bg-purple-100 border-2 border-purple-400'
                    : 'bg-gray-50 hover:bg-gray-100 border-2 border-gray-200'
              }`}
            >
              <input
                type="radio"
                name={`q-${id}`}
                value={opt}
                checked={localAnswer === opt}
                onChange={(e) => handleChange(e.target.value)}
                disabled={showResult}
                className="mr-3"
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      )}

      {type === 'truefalse' && (
        <div className="space-y-2">
          {[
            { value: 'true', label: 'Verdadero ✓' },
            { value: 'false', label: 'Falso ✗' }
          ].map((opt) => (
            <label
              key={opt.value}
              className={`flex items-center p-3 rounded-xl cursor-pointer transition-colors ${
                showResult && String(correctAnswer) === opt.value
                  ? 'bg-green-200 border-2 border-green-400'
                  : String(localAnswer) === opt.value
                    ? 'bg-purple-100 border-2 border-purple-400'
                    : 'bg-gray-50 hover:bg-gray-100 border-2 border-gray-200'
              }`}
            >
              <input
                type="radio"
                name={`q-${id}`}
                value={opt.value}
                checked={String(localAnswer) === opt.value}
                onChange={(e) => handleChange(e.target.value === 'true')}
                disabled={showResult}
                className="mr-3"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      )}

      {type === 'numeric' && (
        <input
          type="number"
          value={localAnswer}
          onChange={(e) => handleChange(e.target.value)}
          disabled={showResult}
          className="w-full p-3 border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none"
          placeholder="Escribe tu respuesta"
        />
      )}

      {showResult && (
        <div className={`mt-4 p-3 rounded-xl ${isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
          {isCorrect ? (
            <p className="text-green-800 font-semibold">✓ ¡Correcto!</p>
          ) : (
            <div>
              <p className="text-red-800 font-semibold mb-1">✗ Incorrecto</p>
              <p className="text-gray-700 text-sm">
                <strong>Respuesta correcta:</strong> {String(correctAnswer)}
              </p>
            </div>
          )}
          {question.explanation && (
            <p className="text-gray-700 text-sm mt-2">
              <strong>Explicación:</strong> {question.explanation}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default QuizQuestionSimple;
