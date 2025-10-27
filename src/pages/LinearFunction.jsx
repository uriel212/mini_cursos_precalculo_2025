import { Link } from 'react-router-dom';
import FunctionGraph from '@components/FunctionGraph';

const LinearFunction = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-blue-100 to-sky-100 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-blue-600 mb-4">📏 Función Lineal</h1>
          <p className="text-2xl text-gray-700">Descubre las líneas rectas del mundo de las funciones</p>
        </div>

        {/* Video explicativo */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-6 flex items-center gap-3">
            <span>🎥</span> Video Explicativo
          </h2>
          <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
            <iframe 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: '15px' }}
              src="https://www.youtube.com/embed/jNLE5lBXxr4" 
              title="Función Lineal - Video Explicativo" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerPolicy="strict-origin-when-cross-origin" 
              allowFullScreen
            />
          </div>
          <p className="text-gray-600 mt-4 text-center">
            📚 Mira el video completo para entender las funciones lineales
          </p>
        </section>

        {/* ¿Qué es? */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-6 flex items-center gap-3"><span>🤔</span> ¿Qué es una función lineal?</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Una función lineal dibuja una línea recta. Su forma es <span className="font-mono font-bold bg-blue-100 px-2 py-1 rounded">y = mx + b</span>,
            donde <strong>m</strong> es la pendiente (qué tanto sube o baja) y <strong>b</strong> es el punto donde toca el eje Y.
          </p>

          {/* Gráfica de ejemplo */}
          <div className="mt-6">
            <h3 className="text-xl font-bold text-blue-600 mb-4">📊 Ejemplo visual: f(x) = 2x + 1</h3>
            <FunctionGraph 
              func={(x) => 2 * x + 1}
              title="y = 2x + 1"
              color="#3b82f6"
              xMin={-5}
              xMax={5}
              yMin={-5}
              yMax={12}
            />
            <p className="text-gray-600 mt-3 text-center">
              ✨ Observa cómo la línea es completamente recta. La pendiente m=2 hace que suba rápido.
            </p>
          </div>
        </section>

        {/* Ejemplos con gráficas */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-purple-600 mb-6 flex items-center gap-3">
            <span>📈</span> Diferentes pendientes
          </h2>
          
          <div className="space-y-6">
            {/* Pendiente positiva */}
            <div>
              <h3 className="text-xl font-bold text-green-600 mb-3">🔼 Pendiente Positiva: f(x) = x + 2</h3>
              <FunctionGraph 
                func={(x) => x + 2}
                title="y = x + 2 (sube hacia la derecha)"
                color="#10b981"
                xMin={-5}
                xMax={5}
                yMin={-5}
                yMax={8}
              />
            </div>

            {/* Pendiente negativa */}
            <div className="mt-6">
              <h3 className="text-xl font-bold text-red-600 mb-3">🔽 Pendiente Negativa: f(x) = -x + 3</h3>
              <FunctionGraph 
                func={(x) => -x + 3}
                title="y = -x + 3 (baja hacia la derecha)"
                color="#ef4444"
                xMin={-5}
                xMax={5}
                yMin={-5}
                yMax={8}
              />
            </div>

            {/* Pendiente cero */}
            <div className="mt-6">
              <h3 className="text-xl font-bold text-gray-600 mb-3">➡️ Pendiente Cero: f(x) = 3</h3>
              <FunctionGraph 
                func={(x) => 3}
                title="y = 3 (línea horizontal)"
                color="#6b7280"
                xMin={-5}
                xMax={5}
                yMin={-2}
                yMax={6}
              />
            </div>
          </div>
        </section>

        {/* Dominio y codominio */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-indigo-600 mb-6 flex items-center gap-3"><span>🌍</span> Dominio y Codominio</h2>
          <p className="text-lg text-gray-700 mb-4">
            El <strong>dominio</strong> es el conjunto de valores que puede tomar x (las entradas).
            El <strong>codominio</strong> es el conjunto de posibles resultados y (las salidas).
          </p>
          <div className="bg-indigo-50 p-4 rounded-2xl">
            <p className="text-gray-700"><span className="font-mono font-bold">f: A → B</span> significa que la función f toma valores de A (dominio) y da resultados en B (codominio).</p>
          </div>
        </section>

        {/* Notación de flecha y tabla de valores */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-green-600 mb-6 flex items-center gap-3"><span>➡️</span> Notación de flecha y tabla</h2>
          <p className="text-lg text-gray-700 mb-4">Podemos escribir <span className="font-mono font-bold">f(x) = 2x + 1</span> así: <span className="font-mono bg-green-100 px-2 py-1 rounded">x ↦ 2x + 1</span></p>
          <p className="text-lg text-gray-700 mb-3">Usa una <strong>tablita de valores</strong> para dibujar puntos. Te sugiero números pequeños: -2, -1, 0, 1, 2.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-green-50">
                  <th className="p-3">x</th>
                  <th className="p-3">y = 2x + 1</th>
                </tr>
              </thead>
              <tbody>
                {[ -2,-1,0,1,2 ].map((x) => (
                  <tr key={x} className="border-t">
                    <td className="p-3">{x}</td>
                    <td className="p-3">{2*x + 1}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Clases de funciones */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-purple-600 mb-6 flex items-center gap-3"><span>🧩</span> Tipos: Inyectiva, Sobreyectiva, Biyectiva</h2>
          <ul className="space-y-3 text-lg text-gray-700">
            <li><strong>Inyectiva</strong>: no hay dos x diferentes con el mismo y.</li>
            <li><strong>Sobreyectiva</strong>: todos los valores del codominio aparecen como resultado.</li>
            <li><strong>Biyectiva</strong>: es inyectiva y sobreyectiva a la vez (tiene inversa).</li>
          </ul>
          <p className="text-gray-700 mt-3">Una función lineal <span className="font-mono">y = mx + b</span> con <span className="font-mono">m ≠ 0</span> es biyectiva si dominio=ℝ y codominio=ℝ.</p>
        </section>

        {/* ¿Cómo graficar? */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-pink-600 mb-6 flex items-center gap-3"><span>🖊️</span> ¿Cómo graficar una línea?</h2>
          <ol className="list-decimal pl-6 space-y-2 text-lg text-gray-700">
            <li>Elige una función, por ejemplo <span className="font-mono">y = 2x + 1</span>.</li>
            <li>Haz una tabla con x = -2, -1, 0, 1, 2 y calcula y.</li>
            <li>Dibuja los puntos y traza una línea recta que los una.</li>
          </ol>
        </section>

  {/* Call to Action - Quiz */}
  <section className="bg-linear-to-r from-blue-500 via-cyan-500 to-teal-500 rounded-3xl shadow-2xl p-12 text-center text-white mb-8">
    <div className="mb-6">
      <span className="text-7xl">📏</span>
    </div>
    <h2 className="text-4xl font-bold mb-4">¿Listo para el Reto?</h2>
    <p className="text-xl mb-8">Demuestra que dominas las funciones lineales</p>
    <Link
      to="/quiz/funcion-lineal"
      className="inline-block px-10 py-5 bg-white text-blue-600 rounded-2xl font-bold text-2xl hover:scale-110 transition-transform shadow-xl hover:shadow-2xl"
    >
      🚀 ¡Tomar el Quiz!
    </Link>
    <p className="mt-4 text-sm opacity-90">¡Responde todo correctamente y gana tu insignia! 🏅</p>
  </section>
      </div>
    </div>
  );
};

export default LinearFunction;
