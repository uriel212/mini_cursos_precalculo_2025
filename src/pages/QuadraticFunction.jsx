import { Link } from 'react-router-dom';
import FunctionGraph from '@components/FunctionGraph';

const QuadraticFunction = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-purple-100 to-fuchsia-100 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-purple-600 mb-4">🎪 Función Cuadrática</h1>
          <p className="text-2xl text-gray-700">Parábolas: sonrisas y montañas</p>
        </div>

        {/* Video explicativo */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-purple-600 mb-6 flex items-center gap-3">
            <span>🎥</span> Video Explicativo
          </h2>
          <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
            <iframe 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: '15px' }}
              src="https://www.youtube.com/embed/EifZrPGca4M" 
              title="Función Cuadrática - Video Explicativo" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerPolicy="strict-origin-when-cross-origin" 
              allowFullScreen
            />
          </div>
          <p className="text-gray-600 mt-4 text-center">
            📚 Mira el video completo para entender mejor las funciones cuadráticas
          </p>
        </section>

        {/* ¿Qué es? */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-purple-600 mb-6 flex items-center gap-3"><span>🤔</span> ¿Qué es una función cuadrática?</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Tiene forma <span className="font-mono font-bold bg-purple-100 px-2 py-1 rounded">y = ax² + bx + c</span>.
            Su gráfica es una parábola (una U o una U invertida).
          </p>

          {/* Gráfica de ejemplo */}
          <div className="mt-6">
            <h3 className="text-xl font-bold text-purple-600 mb-4">📊 Ejemplo visual: f(x) = x² - 4x + 3</h3>
            <FunctionGraph 
              func={(x) => x*x - 4*x + 3}
              title="y = x² - 4x + 3"
              color="#9333ea"
              xMin={-2}
              xMax={6}
              yMin={-2}
              yMax={8}
            />
            <p className="text-gray-600 mt-3 text-center">
              ✨ Esta parábola abre hacia arriba (a=1 es positivo) y tiene su punto más bajo en el vértice.
            </p>
          </div>
        </section>

        {/* Ejemplos con diferentes parábolas */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-pink-600 mb-6 flex items-center gap-3">
            <span>🎨</span> Diferentes Parábolas
          </h2>
          
          <div className="space-y-6">
            {/* Parábola hacia arriba */}
            <div>
              <h3 className="text-xl font-bold text-green-600 mb-3">😊 Abre hacia arriba: f(x) = x²</h3>
              <FunctionGraph 
                func={(x) => x * x}
                title="y = x² (parábola básica)"
                color="#10b981"
                xMin={-5}
                xMax={5}
                yMin={-1}
                yMax={10}
              />
              <p className="text-gray-600 mt-2">Cuando a &gt; 0, la parábola sonríe ☺️</p>
            </div>

            {/* Parábola hacia abajo */}
            <div className="mt-6">
              <h3 className="text-xl font-bold text-red-600 mb-3">☹️ Abre hacia abajo: f(x) = -x² + 4</h3>
              <FunctionGraph 
                func={(x) => -x*x + 4}
                title="y = -x² + 4 (parábola invertida)"
                color="#ef4444"
                xMin={-4}
                xMax={4}
                yMin={-8}
                yMax={5}
              />
              <p className="text-gray-600 mt-2">Cuando a &lt; 0, la parábola está triste ☹️</p>
            </div>

            {/* Parábola desplazada */}
            <div className="mt-6">
              <h3 className="text-xl font-bold text-blue-600 mb-3">🎯 Con vértice en (2, -1): f(x) = (x-2)² - 1</h3>
              <FunctionGraph 
                func={(x) => (x - 2) * (x - 2) - 1}
                title="y = (x-2)² - 1"
                color="#3b82f6"
                xMin={-2}
                xMax={6}
                yMin={-3}
                yMax={8}
              />
              <p className="text-gray-600 mt-2">El vértice se movió al punto (2, -1) 📍</p>
            </div>

            {/* Parábola más ancha */}
            <div className="mt-6">
              <h3 className="text-xl font-bold text-orange-600 mb-3">📏 Más ancha: f(x) = 0.5x²</h3>
              <FunctionGraph 
                func={(x) => 0.5 * x * x}
                title="y = 0.5x² (más abierta)"
                color="#f97316"
                xMin={-5}
                xMax={5}
                yMin={-1}
                yMax={8}
              />
              <p className="text-gray-600 mt-2">Cuando |a| es pequeño, la parábola es más ancha 🎪</p>
            </div>
          </div>
        </section>

        {/* Dominio y codominio */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-indigo-600 mb-6 flex items-center gap-3"><span>🌍</span> Dominio y Codominio</h2>
          <p className="text-lg text-gray-700 mb-4">En ℝ, el dominio suele ser todos los números reales. El codominio puede ser ℝ, pero el <strong>rango</strong> (valores que realmente toma y) depende del vértice y la apertura.</p>
          <div className="bg-indigo-50 p-4 rounded-2xl">
            <p className="text-gray-700">Si <span className="font-mono">a &gt; 0</span>, la parábola abre hacia arriba y el rango es <span className="font-mono">[y_v, ∞)</span>. Si <span className="font-mono">a &lt; 0</span>, abre hacia abajo y el rango es <span className="font-mono">(-∞, y_v]</span>.</p>
          </div>
        </section>

        {/* Tabla de valores */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-green-600 mb-6 flex items-center gap-3"><span>➡️</span> Tabla de valores</h2>
          <p className="text-lg text-gray-700 mb-3">Usa x = -2, -1, 0, 1, 2 para construir puntos y ver la forma.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-green-50">
                  <th className="p-3">x</th>
                  <th className="p-3">y = x² - 4x + 3</th>
                </tr>
              </thead>
              <tbody>
                {[ -2,-1,0,1,2 ].map((x) => (
                  <tr key={x} className="border-t">
                    <td className="p-3">{x}</td>
                    <td className="p-3">{x*x - 4*x + 3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Tipos inyectiva/sobreyectiva/biyectiva */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-purple-600 mb-6 flex items-center gap-3"><span>🧩</span> ¿Inyectiva? ¿Sobreyectiva? ¿Biyectiva?</h2>
          <p className="text-lg text-gray-700">En ℝ→ℝ, una cuadrática <em>no</em> es inyectiva (tiene dos x para el mismo y) ni biyectiva. Puede ser sobreyectiva si limitamos el codominio a su rango.</p>
        </section>

        {/* ¿Cómo graficar? */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-pink-600 mb-6 flex items-center gap-3"><span>🖊️</span> ¿Cómo graficar una parábola?</h2>
          <ol className="list-decimal pl-6 space-y-2 text-lg text-gray-700">
            <li>Elige la función, por ejemplo <span className="font-mono">y = x² - 4x + 3</span>.</li>
            <li>Encuentra el vértice: <span className="font-mono">x_v = -b/(2a)</span>. Aquí, <span className="font-mono">x_v = 2</span>.</li>
            <li>Calcula <span className="font-mono">y_v</span> y dibuja el vértice.</li>
            <li>Haz una tabla de valores alrededor del vértice y marca los puntos.</li>
            <li>Dibuja la parábola suave pasando por los puntos.</li>
          </ol>
        </section>

  {/* Call to Action - Quiz */}
  <section className="bg-linear-to-r from-fuchsia-500 via-purple-500 to-pink-500 rounded-3xl shadow-2xl p-12 text-center text-white mb-8">
    <div className="mb-6">
      <span className="text-7xl">🎪</span>
    </div>
    <h2 className="text-4xl font-bold mb-4">¡Hora de Brillar!</h2>
    <p className="text-xl mb-8">Demuestra tu dominio de las funciones cuadráticas</p>
    <Link
      to="/quiz/funcion-cuadratica"
      className="inline-block px-10 py-5 bg-white text-purple-600 rounded-2xl font-bold text-2xl hover:scale-110 transition-transform shadow-xl hover:shadow-2xl"
    >
      🚀 ¡Tomar el Quiz!
    </Link>
    <p className="mt-4 text-sm opacity-90">¡Consigue tu insignia con respuestas perfectas! 🏅</p>
  </section>
      </div>
    </div>
  );
};

export default QuadraticFunction;
