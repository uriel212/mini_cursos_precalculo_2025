import { Link } from 'react-router-dom';

const LinearEquations = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-blue-100 to-cyan-100 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-blue-600 mb-4">
            📏 Ecuaciones Lineales
          </h1>
          <p className="text-2xl text-gray-700">
            ¡Resolvamos ecuaciones con líneas rectas!
          </p>
        </div>

        {/* Video explicativo */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-6 flex items-center gap-3">
            <span>🎥</span> Video Explicativo
          </h2>
          <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
            <iframe 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: '15px' }}
              src="https://www.youtube.com/embed/QB73jcpoiWM" 
              title="Ecuaciones Lineales - Video Explicativo" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerPolicy="strict-origin-when-cross-origin" 
              allowFullScreen
            />
          </div>
          <p className="text-gray-600 mt-4 text-center">
            📚 Mira el video completo para dominar las ecuaciones lineales
          </p>
        </section>

        {/* Qué es una ecuación */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-6 flex items-center gap-3">
            <span>🎯</span> ¿Qué es una Ecuación?
          </h2>
          
          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-2xl">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Una ecuación es como un acertijo matemático. Es una igualdad que tiene 
                una incógnita (normalmente x) que tenemos que descubrir.
              </p>
              <div className="bg-white p-4 rounded-xl border-4 border-blue-300 text-center">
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
          <h2 className="text-3xl font-bold text-cyan-600 mb-6 flex items-center gap-3">
            <span>📐</span> Características
          </h2>
          
          <div className="space-y-6">
            <div className="bg-cyan-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-cyan-800 mb-3">¿Qué son?</h3>
              <p className="text-lg text-gray-700 mb-4">
                Son ecuaciones donde x no tiene exponentes (no hay x², x³, etc.). 
                Solo hay x a la primera potencia. Por eso se llaman "lineales" - ¡se relacionan con líneas rectas!
              </p>
              <div className="bg-white p-4 rounded-xl">
                <p className="font-mono font-bold text-2xl text-center mb-2">ax + b = c</p>
                <p className="text-gray-600 text-center">Forma general</p>
              </div>
            </div>

            <div className="bg-teal-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-teal-800 mb-3">Ejemplos 📝</h3>
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-xl">3x - 7 = 14</p>
                </div>
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-xl">5x + 12 = 2</p>
                </div>
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-xl">-2x + 9 = 3x - 6</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cómo resolver */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-green-600 mb-6 flex items-center gap-3">
            <span>🔍</span> ¿Cómo Resolverlas?
          </h2>
          
          <div className="space-y-6">
            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-green-800 mb-4">Pasos Básicos</h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-green-700 mb-2">Paso 1: Simplificar ambos lados</p>
                  <p className="text-gray-700">Combina términos semejantes en cada lado</p>
                </div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-green-700 mb-2">Paso 2: Agrupar términos con x</p>
                  <p className="text-gray-700">Pasa todas las x a un lado</p>
                </div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-green-700 mb-2">Paso 3: Agrupar números</p>
                  <p className="text-gray-700">Pasa todos los números al otro lado</p>
                </div>

                <div className="bg-white p-4 rounded-xl">
                  <p className="font-bold text-green-700 mb-2">Paso 4: Despejar x</p>
                  <p className="text-gray-700">Divide o multiplica para dejar x sola</p>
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

            <div className="bg-purple-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-purple-800 mb-3">Ejemplo con x en ambos lados 🔄</h3>
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-lg mb-1">5x - 3 = 2x + 9</p>
                  <p className="text-sm text-gray-500">Ecuación original</p>
                </div>
                
                <div className="text-center text-2xl">⬇️</div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-lg mb-1">5x - 2x = 9 + 3</p>
                  <p className="text-sm text-gray-500">Agrupamos x a la izquierda y números a la derecha</p>
                </div>
                
                <div className="text-center text-2xl">⬇️</div>
                
                <div className="bg-white p-4 rounded-xl">
                  <p className="font-mono text-lg mb-1">3x = 12</p>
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
                <p className="text-gray-700">Cuando pasas algo al otro lado, cambia de signo: + se vuelve -, × se vuelve ÷</p>
              </div>
            </div>
            
            <div className="bg-red-50 p-4 rounded-xl flex items-start gap-3">
              <span className="text-2xl">3️⃣</span>
              <div>
                <p className="font-bold text-red-700 mb-1">Verifica tu respuesta</p>
                <p className="text-gray-700">Siempre sustituye x en la ecuación original para comprobar</p>
              </div>
            </div>

            <div className="bg-red-50 p-4 rounded-xl flex items-start gap-3">
              <span className="text-2xl">4️⃣</span>
              <div>
                <p className="font-bold text-red-700 mb-1">Una ecuación lineal = una solución</p>
                <p className="text-gray-700">Las ecuaciones lineales tienen exactamente una respuesta (a menos que sean especiales)</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tips */}
        <section className="bg-linear-to-r from-blue-400 to-cyan-500 rounded-3xl shadow-xl p-12 text-white mb-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <span>💡</span> Tips para Recordar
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
              <span>Si tienes fracciones, multiplica toda la ecuación para eliminarlas</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🌟</span>
              <span>Dibuja una balanza si te ayuda a visualizar el equilibrio</span>
            </li>
          </ul>
        </section>

        {/* Call to Action - Quiz */}
        <section className="bg-linear-to-r from-purple-500 via-pink-500 to-red-500 rounded-3xl shadow-2xl p-12 text-center text-white">
          <div className="mb-6">
            <span className="text-7xl">🎯</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">¿Listo para el Desafío?</h2>
          <p className="text-xl mb-8">Pon a prueba todo lo que has aprendido sobre ecuaciones lineales</p>
          <Link
            to="/quiz/ecuaciones-lineales"
            className="inline-block px-10 py-5 bg-white text-purple-600 rounded-2xl font-bold text-2xl hover:scale-110 transition-transform shadow-xl hover:shadow-2xl"
          >
            🚀 ¡Tomar el Quiz!
          </Link>
          <p className="mt-4 text-sm opacity-90">Responde todas las preguntas y gana tu insignia 🏅</p>
        </section>
      </div>
    </div>
  );
};

export default LinearEquations;
