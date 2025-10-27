import Quiz from '@components/Quiz';
import { quizzes } from '@data/quizzes';

const LinearQuadratic = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-blue-100 to-purple-100 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-blue-600 mb-4">
            📈 Funciones Lineales y Cuadráticas
          </h1>
          <p className="text-2xl text-gray-700">
            ¡Vamos a dibujar líneas y curvas mágicas!
          </p>
        </div>

        {/* Funciones Lineales */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-6 flex items-center gap-3">
            <span>📏</span> Funciones Lineales
          </h2>
          
          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-blue-800 mb-3">¿Qué es?</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Una función lineal es como una línea recta que nunca se dobla. 
                Se escribe así: <span className="font-mono font-bold bg-blue-200 px-2 py-1 rounded">y = mx + b</span>
              </p>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-green-800 mb-3">Las partes 🧩</h3>
              <ul className="space-y-3 text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-2xl">📐</span>
                  <div>
                    <strong className="text-green-700">m (pendiente):</strong> Es qué tan inclinada está la línea. 
                    Si m es grande, la línea sube rápido. Si es pequeña, sube despacio.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <strong className="text-green-700">b (intercepto):</strong> Es donde la línea toca el eje Y. 
                    Es el punto de inicio cuando x = 0.
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-yellow-800 mb-3">Ejemplo 🎨</h3>
              <p className="text-lg text-gray-700 mb-4">
                Si tenemos <span className="font-mono font-bold bg-yellow-200 px-2 py-1 rounded">y = 2x + 3</span>
              </p>
              <ul className="space-y-2 text-lg">
                <li>✨ La pendiente m = 2 (la línea sube 2 por cada 1 que avanzamos)</li>
                <li>✨ El intercepto b = 3 (cruza el eje Y en el punto 3)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Funciones Cuadráticas */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-purple-600 mb-6 flex items-center gap-3">
            <span>🎪</span> Funciones Cuadráticas
          </h2>
          
          <div className="space-y-6">
            <div className="bg-purple-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-purple-800 mb-3">¿Qué es?</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Una función cuadrática hace una curva en forma de U (o una U al revés). 
                ¡Es como una sonrisa o una montaña! Se escribe así: 
                <span className="font-mono font-bold bg-purple-200 px-2 py-1 rounded block mt-2">y = ax² + bx + c</span>
              </p>
            </div>

            <div className="bg-pink-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-pink-800 mb-3">Las partes 🧩</h3>
              <ul className="space-y-3 text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-2xl">⬆️</span>
                  <div>
                    <strong className="text-pink-700">a:</strong> Decide si la parábola es una sonrisa (a positivo) 
                    o una montaña (a negativo). También qué tan ancha o angosta es.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">↔️</span>
                  <div>
                    <strong className="text-pink-700">b:</strong> Ayuda a mover la parábola a los lados.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <strong className="text-pink-700">c:</strong> Es donde la curva toca el eje Y cuando x = 0.
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-orange-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-orange-800 mb-3">Ejemplo 🎨</h3>
              <p className="text-lg text-gray-700 mb-4">
                Si tenemos <span className="font-mono font-bold bg-orange-200 px-2 py-1 rounded">y = x² - 4x + 3</span>
              </p>
              <ul className="space-y-2 text-lg">
                <li>✨ a = 1 (es positivo, así que es una sonrisa 😊)</li>
                <li>✨ b = -4 (mueve la curva)</li>
                <li>✨ c = 3 (toca el eje Y en el 3)</li>
              </ul>
            </div>

            <div className="bg-indigo-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-indigo-800 mb-3">El vértice 🎯</h3>
              <p className="text-lg text-gray-700">
                El vértice es el punto más bajo (o más alto) de la parábola. 
                ¡Es como la punta de la sonrisa o la cima de la montaña!
              </p>
            </div>
          </div>
        </section>

        {/* Tips divertidos */}
        <section className="bg-linear-to-r from-pink-400 to-purple-500 rounded-3xl shadow-xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <span>💡</span> Tips Súper Importantes
          </h2>
          <ul className="space-y-4 text-lg">
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Las funciones lineales siempre hacen líneas rectas</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Las funciones cuadráticas siempre hacen curvas en forma de U</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Puedes graficar estas funciones en papel para verlas mejor</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>¡Practica con diferentes números para ver cómo cambian!</span>
            </li>
          </ul>
        </section>

        {/* Ejercicios */}
        <Quiz
          courseKey="lineales-cuadraticas"
          title="Ejercicios: Lineales y Cuadráticas"
          questions={quizzes['lineales-cuadraticas']}
        />
      </div>
    </div>
  );
};

export default LinearQuadratic;
