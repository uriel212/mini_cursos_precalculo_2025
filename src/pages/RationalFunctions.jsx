import { Link } from 'react-router-dom';

const RationalFunctions = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-green-100 to-teal-100 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-green-600 mb-4">
            ➗ Funciones Racionales
          </h1>
          <p className="text-2xl text-gray-700">
            ¡Aprende a dividir funciones de forma divertida!
          </p>
        </div>

        {/* ¿Qué son? */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-green-600 mb-6 flex items-center gap-3">
            <span>🤔</span> ¿Qué es una Función Racional?
          </h2>
          
          <div className="space-y-6">
            <div className="bg-green-50 p-6 rounded-2xl">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Una función racional es como una fracción, ¡pero con funciones! 
                Es cuando dividimos una función entre otra función.
              </p>
              <div className="bg-white p-4 rounded-xl border-4 border-green-300">
                <p className="text-center font-mono font-bold text-2xl">
                  f(x) = P(x) / Q(x)
                </p>
                <p className="text-center text-gray-600 mt-2">
                  (donde Q(x) ≠ 0)
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-yellow-800 mb-3">Ejemplo Simple 🎨</h3>
              <p className="text-lg text-gray-700 mb-4">
                <span className="font-mono font-bold bg-yellow-200 px-2 py-1 rounded">f(x) = 1/x</span>
              </p>
              <p className="text-lg text-gray-700">
                Esta es una de las funciones racionales más simples. 
                Cuando x es grande, f(x) es pequeño. ¡Es como magia matemática! ✨
              </p>
            </div>
          </div>
        </section>

        {/* Partes importantes */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-teal-600 mb-6 flex items-center gap-3">
            <span>🧩</span> Partes Importantes
          </h2>
          
          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-blue-800 mb-3 flex items-center gap-2">
                <span>📊</span> Numerador
              </h3>
              <p className="text-lg text-gray-700">
                Es la parte de arriba de la fracción. Es la función que estamos dividiendo.
              </p>
            </div>

            <div className="bg-purple-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-purple-800 mb-3 flex items-center gap-2">
                <span>📐</span> Denominador
              </h3>
              <p className="text-lg text-gray-700">
                Es la parte de abajo. ¡MUY IMPORTANTE! No puede ser cero porque 
                no podemos dividir entre cero (¡eso es imposible en matemáticas!).
              </p>
            </div>

            <div className="bg-red-50 p-6 rounded-2xl border-4 border-red-300">
              <h3 className="text-2xl font-bold text-red-800 mb-3 flex items-center gap-2">
                <span>⚠️</span> Puntos Prohibidos
              </h3>
              <p className="text-lg text-gray-700 mb-3">
                Los valores de x que hacen que el denominador sea 0 están prohibidos. 
                ¡Son como agujeros en la función!
              </p>
              <div className="bg-white p-4 rounded-xl">
                <p className="text-lg font-bold text-red-700">
                  Ejemplo: En f(x) = 1/x, no podemos usar x = 0
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Características especiales */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-indigo-600 mb-6 flex items-center gap-3">
            <span>🌟</span> Características Especiales
          </h2>
          
          <div className="space-y-6">
            <div className="bg-indigo-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-indigo-800 mb-3">Asíntotas Verticales 📏</h3>
              <p className="text-lg text-gray-700">
                Son líneas invisibles que la función se acerca pero nunca toca. 
                Aparecen donde el denominador es cero.
              </p>
            </div>

            <div className="bg-pink-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-pink-800 mb-3">Asíntotas Horizontales ↔️</h3>
              <p className="text-lg text-gray-700">
                Son líneas horizontales que la función se acerca cuando x se hace 
                muy grande o muy pequeño.
              </p>
            </div>
          </div>
        </section>

        {/* Ejemplo completo */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-green-600 mb-6 flex items-center gap-3">
            <span>🎯</span> Ejemplo Completo
          </h2>
          
          <div className="bg-linear-to-r from-green-50 to-teal-50 p-6 rounded-2xl">
            <p className="text-lg text-gray-700 mb-4">
              Vamos a analizar: <span className="font-mono font-bold bg-white px-3 py-2 rounded text-xl block my-4 text-center">f(x) = (2x + 1)/(x - 3)</span>
            </p>
            
            <div className="space-y-4 mt-6">
              <div className="bg-white p-4 rounded-xl">
                <p className="font-bold text-green-700 mb-2">✨ Numerador:</p>
                <p className="text-gray-700">2x + 1</p>
              </div>
              
              <div className="bg-white p-4 rounded-xl">
                <p className="font-bold text-green-700 mb-2">✨ Denominador:</p>
                <p className="text-gray-700">x - 3</p>
              </div>
              
              <div className="bg-white p-4 rounded-xl border-2 border-red-300">
                <p className="font-bold text-red-700 mb-2">⚠️ Punto Prohibido:</p>
                <p className="text-gray-700">x = 3 (porque 3 - 3 = 0)</p>
              </div>
              
              <div className="bg-white p-4 rounded-xl">
                <p className="font-bold text-blue-700 mb-2">📏 Asíntota Vertical:</p>
                <p className="text-gray-700">En x = 3 hay una línea vertical invisible</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tips */}
        <section className="bg-linear-to-r from-green-400 to-teal-500 rounded-3xl shadow-xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <span>💡</span> Tips para Recordar
          </h2>
          <ul className="space-y-4 text-lg">
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Una función racional es una división de funciones</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>El denominador NUNCA puede ser cero</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Las asíntotas son como líneas guía invisibles</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Siempre busca los valores prohibidos primero</span>
            </li>
          </ul>
        </section>

        {/* Call to Action - Quiz */}
        <section className="bg-linear-to-r from-green-500 via-emerald-500 to-teal-500 rounded-3xl shadow-2xl p-12 text-center text-white">
          <div className="mb-6">
            <span className="text-7xl">➗</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">¡Divide y Vencerás!</h2>
          <p className="text-xl mb-8">Pon a prueba tu maestría en funciones racionales</p>
          <Link
            to="/quiz/funciones-racionales"
            className="inline-block px-10 py-5 bg-white text-green-600 rounded-2xl font-bold text-2xl hover:scale-110 transition-transform shadow-xl hover:shadow-2xl"
          >
            🚀 ¡Tomar el Quiz!
          </Link>
          <p className="mt-4 text-sm opacity-90">¡Logra el puntaje perfecto y gana tu insignia! 🏅</p>
        </section>
      </div>
    </div>
  );
};

export default RationalFunctions;
