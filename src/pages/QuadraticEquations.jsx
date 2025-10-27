import { Link } from 'react-router-dom';

const QuadraticEquations = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-pink-100 to-purple-100 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-pink-600 mb-4">
            🎪 Ecuaciones Cuadráticas
          </h1>
          <p className="text-2xl text-gray-700">
            ¡Ecuaciones con x² - Un nivel más avanzado!
          </p>
        </div>

        {/* Video explicativo */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-pink-600 mb-6 flex items-center gap-3">
            <span>🎥</span> Video Explicativo
          </h2>
          <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
            <iframe 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: '15px' }}
              src="https://www.youtube.com/embed/XVdBl20F6ZA" 
              title="Ecuaciones Cuadráticas - Video Explicativo" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerPolicy="strict-origin-when-cross-origin" 
              allowFullScreen
            />
          </div>
          <p className="text-gray-600 mt-4 text-center">
            📚 Mira el video completo para dominar las ecuaciones cuadráticas
          </p>
        </section>

        {/* Qué son */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-pink-600 mb-6 flex items-center gap-3">
            <span>🎯</span> ¿Qué son las Ecuaciones Cuadráticas?
          </h2>
          
          <div className="space-y-6">
            <div className="bg-pink-50 p-6 rounded-2xl">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Son ecuaciones donde x está elevada al cuadrado (x²). 
                ¡Son un poquito más desafiantes pero muy divertidas!
              </p>
              <div className="bg-white p-4 rounded-xl border-4 border-pink-300 text-center">
                <p className="font-mono font-bold text-3xl mb-2">ax² + bx + c = 0</p>
                <p className="text-gray-600">Forma general</p>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-purple-800 mb-3">¿Por qué "Cuadrática"? 🤔</h3>
              <p className="text-lg text-gray-700">
                El nombre viene de "cuadrado" porque x está elevada a la potencia 2 (x²). 
                ¡Tiene relación con las áreas de cuadrados!
              </p>
            </div>

            <div className="bg-indigo-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-indigo-800 mb-3">Ejemplos 📝</h3>
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-xl">x² - 5x + 6 = 0</p>
                </div>
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-xl">2x² + 3x - 2 = 0</p>
                </div>
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-xl">x² - 9 = 0</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Características especiales */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-purple-600 mb-6 flex items-center gap-3">
            <span>✨</span> Características Especiales
          </h2>
          
          <div className="space-y-4">
            <div className="bg-purple-50 p-4 rounded-xl">
              <p className="font-bold text-purple-700 mb-2">🌟 Pueden tener 2 soluciones</p>
              <p className="text-gray-700">A diferencia de las lineales, ¡estas pueden tener dos valores de x!</p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-xl">
              <p className="font-bold text-purple-700 mb-2">🌟 Forman parábolas</p>
              <p className="text-gray-700">Su gráfica es una curva en forma de U (o U invertida)</p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-xl">
              <p className="font-bold text-purple-700 mb-2">🌟 a, b y c son coeficientes</p>
              <p className="text-gray-700">a no puede ser 0 (si no, sería lineal)</p>
            </div>
          </div>
        </section>

        {/* Métodos de solución */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-indigo-600 mb-6 flex items-center gap-3">
            <span>🛠️</span> Formas de Resolverlas
          </h2>
          
          <div className="space-y-6">
            <div className="bg-indigo-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-indigo-800 mb-3">1️⃣ Factorización</h3>
              <p className="text-lg text-gray-700 mb-4">
                Descomponer la ecuación en factores más simples (como encontrar dos números que multiplicados den el resultado).
              </p>
              <div className="bg-white p-4 rounded-xl">
                <p className="font-mono text-lg mb-2">x² - 5x + 6 = 0</p>
                <p className="text-gray-600 mb-2">Se puede factorizar como:</p>
                <p className="font-mono text-lg">(x - 2)(x - 3) = 0</p>
                <p className="text-green-600 font-bold mt-2">Por lo tanto: x = 2 o x = 3</p>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-blue-800 mb-3">2️⃣ Fórmula General (Cuadrática)</h3>
              <p className="text-lg text-gray-700 mb-4">
                Una fórmula mágica que SIEMPRE funciona para cualquier ecuación cuadrática:
              </p>
              <div className="bg-white p-4 rounded-xl border-4 border-blue-300 text-center">
                <p className="font-mono font-bold text-2xl mb-2">x = (-b ± √(b² - 4ac)) / 2a</p>
                <p className="text-sm text-gray-600">¡Memoriza esta fórmula! Es tu mejor amiga</p>
              </div>
            </div>

            <div className="bg-teal-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-teal-800 mb-3">3️⃣ Completar el Cuadrado</h3>
              <p className="text-lg text-gray-700">
                Reorganizar la ecuación para formar un cuadrado perfecto. Es como un rompecabezas matemático.
              </p>
            </div>
          </div>
        </section>

        {/* Ejemplo con factorización */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-green-600 mb-6 flex items-center gap-3">
            <span>📐</span> Ejemplo: Factorización
          </h2>
          
          <div className="bg-green-50 p-6 rounded-2xl">
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-xl">
                <p className="font-mono text-lg mb-1">x² - 5x + 6 = 0</p>
                <p className="text-sm text-gray-500">Ecuación original</p>
              </div>
              
              <div className="text-center text-2xl">⬇️</div>
              
              <div className="bg-white p-4 rounded-xl">
                <p className="text-gray-700 mb-2">Buscamos dos números que:</p>
                <p className="text-gray-700">• Multiplicados den 6</p>
                <p className="text-gray-700">• Sumados den -5</p>
                <p className="font-bold text-green-700 mt-2">¡Los números son -2 y -3!</p>
              </div>
              
              <div className="text-center text-2xl">⬇️</div>
              
              <div className="bg-white p-4 rounded-xl">
                <p className="font-mono text-lg mb-1">(x - 2)(x - 3) = 0</p>
                <p className="text-sm text-gray-500">Factorizada</p>
              </div>
              
              <div className="text-center text-2xl">⬇️</div>
              
              <div className="bg-white p-4 rounded-xl border-4 border-green-400">
                <p className="font-mono text-lg mb-1">x - 2 = 0  o  x - 3 = 0</p>
                <p className="font-mono text-lg mb-2">x = 2  o  x = 3</p>
                <p className="text-sm text-green-700 font-bold">¡Dos soluciones! 🎉</p>
              </div>
            </div>
          </div>
        </section>

        {/* Ejemplo con fórmula general */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-orange-600 mb-6 flex items-center gap-3">
            <span>🔮</span> Ejemplo: Fórmula General
          </h2>
          
          <div className="bg-orange-50 p-6 rounded-2xl">
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-xl">
                <p className="font-mono text-lg mb-1">2x² + 5x - 3 = 0</p>
                <p className="text-sm text-gray-500">Ecuación original</p>
              </div>
              
              <div className="text-center text-2xl">⬇️</div>
              
              <div className="bg-white p-4 rounded-xl">
                <p className="text-gray-700 mb-2">Identificamos:</p>
                <p className="font-mono">a = 2, b = 5, c = -3</p>
              </div>
              
              <div className="text-center text-2xl">⬇️</div>
              
              <div className="bg-white p-4 rounded-xl">
                <p className="text-gray-700 mb-2">Aplicamos la fórmula:</p>
                <p className="font-mono text-sm">x = (-5 ± √(5² - 4(2)(-3))) / (2(2))</p>
                <p className="font-mono text-sm">x = (-5 ± √(25 + 24)) / 4</p>
                <p className="font-mono text-sm">x = (-5 ± √49) / 4</p>
                <p className="font-mono text-sm">x = (-5 ± 7) / 4</p>
              </div>
              
              <div className="text-center text-2xl">⬇️</div>
              
              <div className="bg-white p-4 rounded-xl border-4 border-green-400">
                <p className="font-mono text-lg">x₁ = (-5 + 7) / 4 = 0.5</p>
                <p className="font-mono text-lg">x₂ = (-5 - 7) / 4 = -3</p>
                <p className="text-sm text-green-700 font-bold mt-2">¡Dos soluciones! 🎉</p>
              </div>
            </div>
          </div>
        </section>

        {/* El discriminante */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-yellow-600 mb-6 flex items-center gap-3">
            <span>💎</span> El Discriminante
          </h2>
          
          <div className="space-y-4">
            <div className="bg-yellow-50 p-6 rounded-2xl">
              <p className="text-lg text-gray-700 mb-4">
                La parte b² - 4ac se llama discriminante y nos dice cuántas soluciones tiene la ecuación:
              </p>
              
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-green-700">Si b² - 4ac {'>'} 0</p>
                  <p className="text-gray-700">Hay 2 soluciones reales diferentes</p>
                </div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-blue-700">Si b² - 4ac = 0</p>
                  <p className="text-gray-700">Hay 1 solución real (doble)</p>
                </div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-red-700">Si b² - 4ac {'<'} 0</p>
                  <p className="text-gray-700">No hay soluciones reales (son imaginarias)</p>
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
                <p className="font-bold text-red-700 mb-1">Igualada a cero</p>
                <p className="text-gray-700">Siempre lleva la ecuación a la forma ax² + bx + c = 0</p>
              </div>
            </div>
            
            <div className="bg-red-50 p-4 rounded-xl flex items-start gap-3">
              <span className="text-2xl">2️⃣</span>
              <div>
                <p className="font-bold text-red-700 mb-1">Verifica ambas soluciones</p>
                <p className="text-gray-700">Sustituye cada x en la ecuación original</p>
              </div>
            </div>
            
            <div className="bg-red-50 p-4 rounded-xl flex items-start gap-3">
              <span className="text-2xl">3️⃣</span>
              <div>
                <p className="font-bold text-red-700 mb-1">Cuidado con el ±</p>
                <p className="text-gray-700">Ese símbolo significa que debes hacer dos operaciones: una con + y otra con -</p>
              </div>
            </div>

            <div className="bg-red-50 p-4 rounded-xl flex items-start gap-3">
              <span className="text-2xl">4️⃣</span>
              <div>
                <p className="font-bold text-red-700 mb-1">Revisa el discriminante</p>
                <p className="text-gray-700">Antes de resolver, calcula b² - 4ac para saber qué esperar</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tips */}
        <section className="bg-linear-to-r from-pink-400 to-purple-500 rounded-3xl shadow-xl p-12 text-white mb-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <span>💡</span> Tips para Recordar
          </h2>
          <ul className="space-y-4 text-lg">
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Si c = 0, puedes factorizar sacando x como factor común</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Si b = 0, la ecuación se simplifica mucho: x² = -c/a</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>La fórmula general funciona SIEMPRE, incluso cuando factorizar es difícil</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Practica identificar cuándo factorizar es más fácil que usar la fórmula</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>¡Las ecuaciones cuadráticas aparecen en física, arquitectura y videojuegos!</span>
            </li>
          </ul>
        </section>

        {/* Call to Action - Quiz */}
        <section className="bg-linear-to-r from-purple-500 via-pink-500 to-red-500 rounded-3xl shadow-2xl p-12 text-center text-white">
          <div className="mb-6">
            <span className="text-7xl">🎯</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">¿Listo para el Desafío?</h2>
          <p className="text-xl mb-8">Demuestra que dominas las ecuaciones cuadráticas</p>
          <Link
            to="/quiz/ecuaciones-cuadraticas"
            className="inline-block px-10 py-5 bg-white text-purple-600 rounded-2xl font-bold text-2xl hover:scale-110 transition-transform shadow-xl hover:shadow-2xl"
          >
            🚀 ¡Tomar el Quiz!
          </Link>
          <p className="mt-4 text-sm opacity-90">Completa el quiz perfectamente y gana tu insignia 🏅</p>
        </section>
      </div>
    </div>
  );
};

export default QuadraticEquations;
