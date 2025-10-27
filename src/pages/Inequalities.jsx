import { Link } from 'react-router-dom';

const Inequalities = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-orange-100 to-yellow-100 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-orange-600 mb-4">
            ⚖️ Inecuaciones
          </h1>
          <p className="text-2xl text-gray-700">
            ¡Descubre rangos de soluciones increíbles!
          </p>
        </div>

        {/* Video explicativo */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-orange-600 mb-6 flex items-center gap-3">
            <span>🎥</span> Video Explicativo
          </h2>
          <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
            <iframe 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: '15px' }}
              src="https://www.youtube.com/embed/QJ5lId95WvM" 
              title="Inecuaciones - Video Explicativo" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerPolicy="strict-origin-when-cross-origin" 
              allowFullScreen
            />
          </div>
          <p className="text-gray-600 mt-4 text-center">
            📚 Mira el video completo para entender las inecuaciones
          </p>
        </section>

        {/* Qué son las inecuaciones */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-orange-600 mb-6 flex items-center gap-3">
            <span>🤔</span> ¿Qué es una Inecuación?
          </h2>
          
          <div className="space-y-6">
            <div className="bg-orange-50 p-6 rounded-2xl">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Una inecuación es parecida a una ecuación, pero en vez de tener un signo igual (=), 
                tiene signos de comparación como mayor que o menor que.
              </p>
              <div className="bg-white p-4 rounded-xl border-4 border-orange-300">
                <p className="font-mono font-bold text-2xl text-center mb-3">x + 3 {'>'} 7</p>
                <p className="text-center text-gray-600">
                  ¿Qué números hacen que esto sea verdad?
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-yellow-800 mb-3">La Diferencia ✨</h3>
              <p className="text-lg text-gray-700 mb-4">
                Mientras una ecuación tiene UNA solución (o pocas), 
                ¡una inecuación tiene MUCHAS soluciones! Es como un rango entero de números.
              </p>
              <div className="bg-white p-4 rounded-xl">
                <p className="text-gray-700">
                  <span className="font-bold">Ecuación:</span> x = 5 (solo una respuesta) <br />
                  <span className="font-bold">Inecuación:</span> x {'>'} 5 (5.1, 6, 7, 100, etc.)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Los símbolos */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-6 flex items-center gap-3">
            <span>🔣</span> Los Símbolos Mágicos
          </h2>
          
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-xl flex items-center gap-4">
              <span className="text-4xl font-bold text-blue-600">{'>'}</span>
              <div>
                <p className="font-bold text-blue-800">Mayor que</p>
                <p className="text-gray-700">x {'>'} 3 significa "x es mayor que 3"</p>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-xl flex items-center gap-4">
              <span className="text-4xl font-bold text-green-600">{'<'}</span>
              <div>
                <p className="font-bold text-green-800">Menor que</p>
                <p className="text-gray-700">x {'<'} 5 significa "x es menor que 5"</p>
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded-xl flex items-center gap-4">
              <span className="text-4xl font-bold text-purple-600">≥</span>
              <div>
                <p className="font-bold text-purple-800">Mayor o igual que</p>
                <p className="text-gray-700">x ≥ 2 significa "x es mayor o igual a 2"</p>
              </div>
            </div>

            <div className="bg-pink-50 p-4 rounded-xl flex items-center gap-4">
              <span className="text-4xl font-bold text-pink-600">≤</span>
              <div>
                <p className="font-bold text-pink-800">Menor o igual que</p>
                <p className="text-gray-700">x ≤ 8 significa "x es menor o igual a 8"</p>
              </div>
            </div>
          </div>
        </section>

        {/* Cómo resolverlas */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-indigo-600 mb-6 flex items-center gap-3">
            <span>🔍</span> ¿Cómo Resolverlas?
          </h2>
          
          <div className="space-y-6">
            <div className="bg-indigo-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-indigo-800 mb-3">Pasos Básicos</h3>
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-indigo-700">✨ Paso 1: Igual que las ecuaciones</p>
                  <p className="text-gray-700">Mueve términos de un lado a otro</p>
                </div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-indigo-700">✨ Paso 2: Simplifica</p>
                  <p className="text-gray-700">Haz las operaciones normales</p>
                </div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-indigo-700">✨ Paso 3: Despeja x</p>
                  <p className="text-gray-700">Deja x de un lado</p>
                </div>
              </div>
            </div>

            <div className="bg-red-50 p-6 rounded-2xl border-4 border-red-300">
              <h3 className="text-2xl font-bold text-red-800 mb-3 flex items-center gap-2">
                <span>⚠️</span> ¡Regla Súper Importante!
              </h3>
              <p className="text-lg text-gray-700 mb-3">
                Si multiplicas o divides por un número NEGATIVO, 
                tienes que voltear el símbolo de comparación.
              </p>
              <div className="bg-white p-4 rounded-xl">
                <p className="font-mono text-lg mb-2">-2x {'>'} 6</p>
                <p className="text-center my-2">⬇️ Dividimos entre -2</p>
                <p className="font-mono text-lg text-green-700 font-bold">x {'<'} -3</p>
                <p className="text-sm text-red-600 mt-2">¡El símbolo se volteó! {'>'} cambió a {'<'}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Ejemplo paso a paso */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-green-600 mb-6 flex items-center gap-3">
            <span>🎯</span> Ejemplo Paso a Paso
          </h2>
          
          <div className="bg-green-50 p-6 rounded-2xl">
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-xl">
                <p className="font-mono text-lg mb-1">3x - 5 {'>'} 10</p>
                <p className="text-sm text-gray-500">Inecuación original</p>
              </div>
              
              <div className="text-center text-2xl">⬇️</div>
              
              <div className="bg-white p-4 rounded-xl">
                <p className="font-mono text-lg mb-1">3x {'>'} 10 + 5</p>
                <p className="text-sm text-gray-500">Sumamos 5 a ambos lados</p>
              </div>
              
              <div className="text-center text-2xl">⬇️</div>
              
              <div className="bg-white p-4 rounded-xl">
                <p className="font-mono text-lg mb-1">3x {'>'} 15</p>
                <p className="text-sm text-gray-500">Simplificamos</p>
              </div>
              
              <div className="text-center text-2xl">⬇️</div>
              
              <div className="bg-white p-4 rounded-xl border-4 border-green-400">
                <p className="font-mono text-lg mb-1">x {'>'} 5</p>
                <p className="text-sm text-green-700 font-bold">
                  ¡Solución! x puede ser cualquier número mayor que 5 🎉
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Representación gráfica */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-purple-600 mb-6 flex items-center gap-3">
            <span>📊</span> Dibujar la Solución
          </h2>
          
          <div className="space-y-6">
            <div className="bg-purple-50 p-6 rounded-2xl">
              <p className="text-lg text-gray-700 mb-4">
                Podemos dibujar las soluciones en una recta numérica para verlas mejor.
              </p>
              
              <div className="bg-white p-6 rounded-xl space-y-4">
                <div>
                  <p className="font-bold text-purple-700 mb-2">Círculo abierto (○)</p>
                  <p className="text-gray-700">Para {'>'} o {'<'} (no incluye el número)</p>
                </div>
                
                <div>
                  <p className="font-bold text-purple-700 mb-2">Círculo cerrado (●)</p>
                  <p className="text-gray-700">Para ≥ o ≤ (incluye el número)</p>
                </div>
                
                <div>
                  <p className="font-bold text-purple-700 mb-2">Flecha →</p>
                  <p className="text-gray-700">Muestra hacia dónde van los números válidos</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-blue-800 mb-3">Ejemplo Visual</h3>
              <p className="text-lg text-gray-700 mb-3">Para x {'>'} 3:</p>
              <div className="bg-white p-4 rounded-xl">
                <p className="text-center font-mono text-xl">
                  ←──○──→<br/>
                  <span className="text-sm">   3   (abierto porque no incluye 3)</span>
                </p>
                <p className="text-center text-gray-600 mt-2">
                  La flecha va hacia la derecha (números mayores)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Tips */}
        <section className="bg-linear-to-r from-orange-400 to-yellow-500 rounded-3xl shadow-xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <span>💡</span> Tips para Recordar
          </h2>
          <ul className="space-y-4 text-lg">
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Las inecuaciones tienen MUCHAS soluciones</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Voltea el símbolo si multiplicas/divides por negativo</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Dibuja la solución en una recta para visualizarla</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Verifica tu respuesta probando varios números</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>¡Practica mucho y te volverás un experto!</span>
            </li>
          </ul>
        </section>

        {/* Call to Action - Quiz */}
        <section className="bg-linear-to-r from-orange-500 via-amber-500 to-yellow-500 rounded-3xl shadow-2xl p-12 text-center text-white">
          <div className="mb-6">
            <span className="text-7xl">⚖️</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">¿Listo para Equilibrar?</h2>
          <p className="text-xl mb-8">Pon a prueba tus conocimientos sobre inecuaciones</p>
          <Link
            to="/quiz/inecuaciones"
            className="inline-block px-10 py-5 bg-white text-orange-600 rounded-2xl font-bold text-2xl hover:scale-110 transition-transform shadow-xl hover:shadow-2xl"
          >
            🚀 ¡Tomar el Quiz!
          </Link>
          <p className="mt-4 text-sm opacity-90">¡Complétalo perfecto y gana tu insignia! 🏅</p>
        </section>
      </div>
    </div>
  );
};

export default Inequalities;
