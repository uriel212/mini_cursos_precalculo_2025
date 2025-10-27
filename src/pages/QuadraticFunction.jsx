import { Link } from 'react-router-dom';

const QuadraticFunction = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-purple-100 to-fuchsia-100 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-purple-600 mb-4">🎪 Función Cuadrática</h1>
          <p className="text-2xl text-gray-700">Parábolas: sonrisas y montañas</p>
        </div>

        {/* ¿Qué es? */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-purple-600 mb-6 flex items-center gap-3"><span>🤔</span> ¿Qué es una función cuadrática?</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Tiene forma <span className="font-mono font-bold bg-purple-100 px-2 py-1 rounded">y = ax² + bx + c</span>.
            Su gráfica es una parábola (una U o una U invertida).
          </p>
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
