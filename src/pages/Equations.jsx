import Quiz from '@components/Quiz';
import { quizzes } from '@data/quizzes';

const Equations = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-purple-100 to-pink-100 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-purple-600 mb-4">
            🔢 Ecuaciones
          </h1>
          <p className="text-2xl text-gray-700">
            ¡Resolvamos misterios matemáticos juntos!
          </p>
        </div>

        {/* Qué es una ecuación */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-purple-600 mb-6 flex items-center gap-3">
            <span>🎯</span> ¿Qué es una Ecuación?
          </h2>
          
          <div className="space-y-6">
            <div className="bg-purple-50 p-6 rounded-2xl">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Una ecuación es como un acertijo matemático. Es una igualdad que tiene 
                una incógnita (normalmente x) que tenemos que descubrir.
              </p>
              <div className="bg-white p-4 rounded-xl border-4 border-purple-300 text-center">
                <p className="font-mono font-bold text-3xl mb-2">2x + 5 = 13</p>
                <p className="text-gray-600">¿Qué número es x?</p>
              </div>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-yellow-800 mb-3">La balanza ⚖️</h3>
              <p className="text-lg text-gray-700">
                Imagina que una ecuación es como una balanza en equilibrio. 
                Lo que está a la izquierda del = debe pesar lo mismo que lo que está a la derecha.
              </p>
            </div>
          </div>
        </section>

        {/* Ecuaciones Lineales */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-6 flex items-center gap-3">
            <span>📏</span> Ecuaciones Lineales
          </h2>
          
          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-blue-800 mb-3">¿Qué son?</h3>
              <p className="text-lg text-gray-700 mb-4">
                Son ecuaciones donde x no tiene exponentes (no hay x², x³, etc.). 
                Solo hay x a la primera potencia.
              </p>
              <div className="bg-white p-4 rounded-xl">
                <p className="font-mono font-bold text-xl">Ejemplo: 3x - 7 = 14</p>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-green-800 mb-3">¿Cómo resolverlas? 🔍</h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-green-700 mb-2">Paso 1: Aislar la x</p>
                  <p className="text-gray-700">Mueve todos los números al otro lado</p>
                </div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-green-700 mb-2">Paso 2: Simplificar</p>
                  <p className="text-gray-700">Haz las operaciones</p>
                </div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-green-700 mb-2">Paso 3: Despejar x</p>
                  <p className="text-gray-700">Deja x solita</p>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-orange-800 mb-3">Ejemplo Paso a Paso 👣</h3>
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-lg mb-1">2x + 6 = 14</p>
                  <p className="text-sm text-gray-500">Ecuación original</p>
                </div>
                
                <div className="text-center text-2xl">⬇️</div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-lg mb-1">2x = 14 - 6</p>
                  <p className="text-sm text-gray-500">Restamos 6 a ambos lados</p>
                </div>
                
                <div className="text-center text-2xl">⬇️</div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-lg mb-1">2x = 8</p>
                  <p className="text-sm text-gray-500">Simplificamos</p>
                </div>
                
                <div className="text-center text-2xl">⬇️</div>
                
                <div className="bg-white p-4 rounded-xl border-4 border-green-400">
                  <p className="font-mono text-lg mb-1">x = 4</p>
                  <p className="text-sm text-green-700 font-bold">¡Solución! 🎉</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ecuaciones Cuadráticas */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-pink-600 mb-6 flex items-center gap-3">
            <span>🎪</span> Ecuaciones Cuadráticas
          </h2>
          
          <div className="space-y-6">
            <div className="bg-pink-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-pink-800 mb-3">¿Qué son?</h3>
              <p className="text-lg text-gray-700 mb-4">
                Son ecuaciones donde x está elevada al cuadrado (x²). 
                ¡Son un poquito más desafiantes pero muy divertidas!
              </p>
              <div className="bg-white p-4 rounded-xl">
                <p className="font-mono font-bold text-xl text-center">ax² + bx + c = 0</p>
              </div>
            </div>

            <div className="bg-indigo-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-indigo-800 mb-3">Formas de Resolverlas 🛠️</h3>
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-indigo-700">1️⃣ Factorización</p>
                  <p className="text-gray-700">Descomponer en factores más simples</p>
                </div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-indigo-700">2️⃣ Fórmula General</p>
                  <p className="text-gray-700">Una fórmula mágica que siempre funciona</p>
                </div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-indigo-700">3️⃣ Completar el Cuadrado</p>
                  <p className="text-gray-700">Reorganizar la ecuación de forma especial</p>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-purple-800 mb-3">Ejemplo Simple 🎨</h3>
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-lg mb-1">x² - 5x + 6 = 0</p>
                  <p className="text-sm text-gray-500">Podemos factorizar</p>
                </div>
                
                <div className="text-center text-2xl">⬇️</div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-lg mb-1">(x - 2)(x - 3) = 0</p>
                  <p className="text-sm text-gray-500">Factorizada</p>
                </div>
                
                <div className="text-center text-2xl">⬇️</div>
                
                <div className="bg-white p-4 rounded-xl border-4 border-green-400">
                  <p className="font-mono text-lg mb-1">x = 2 o x = 3</p>
                  <p className="text-sm text-green-700 font-bold">¡Dos soluciones! 🎉</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reglas importantes */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-red-600 mb-6 flex items-center gap-3">
            <span>⚠️</span> Reglas Súper Importantes
          </h2>
          
          <div className="space-y-4">
            <div className="bg-red-50 p-4 rounded-xl flex items-start gap-3">
              <span className="text-2xl">1️⃣</span>
              <div>
                <p className="font-bold text-red-700 mb-1">Mantén el equilibrio</p>
                <p className="text-gray-700">Lo que hagas a un lado, hazlo al otro</p>
              </div>
            </div>
            
            <div className="bg-red-50 p-4 rounded-xl flex items-start gap-3">
              <span className="text-2xl">2️⃣</span>
              <div>
                <p className="font-bold text-red-700 mb-1">Cuidado con los signos</p>
                <p className="text-gray-700">Los + y - pueden cambiar todo</p>
              </div>
            </div>
            
            <div className="bg-red-50 p-4 rounded-xl flex items-start gap-3">
              <span className="text-2xl">3️⃣</span>
              <div>
                <p className="font-bold text-red-700 mb-1">Verifica tu respuesta</p>
                <p className="text-gray-700">Siempre sustituye x en la ecuación original</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tips */}
        <section className="bg-linear-to-r from-purple-400 to-pink-500 rounded-3xl shadow-xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <span>💡</span> Tips Geniales
          </h2>
          <ul className="space-y-4 text-lg">
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Practica con números pequeños primero</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Escribe todos los pasos, no te saltes ninguno</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Las ecuaciones cuadráticas pueden tener 2 soluciones</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>¡No te rindas! Cada ecuación es un rompecabezas divertido</span>
            </li>
          </ul>
        </section>

        {/* Ejercicios */}
        <Quiz
          courseKey="ecuaciones"
          title="Ejercicios: Ecuaciones"
          questions={quizzes['ecuaciones']}
        />
      </div>
    </div>
  );
};

export default Equations;
