import { Link } from 'react-router-dom';

const FunctionZeros = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-amber-100 to-yellow-100 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-amber-600 mb-4">🧩 Ceros (Raíces) de una Función</h1>
          <p className="text-2xl text-gray-700">Dónde la función vale cero</p>
        </div>

        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-amber-600 mb-6 flex items-center gap-3"><span>🤔</span> ¿Qué es un cero?</h2>
          <p className="text-lg text-gray-700">Un <strong>cero</strong> (o raíz) es un número <span className="font-mono">x</span> tal que <span className="font-mono">f(x) = 0</span>.</p>
        </section>

        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-indigo-600 mb-6 flex items-center gap-3"><span>🔍</span> ¿Cómo encontrarlos?</h2>
          <ul className="list-disc pl-6 space-y-2 text-lg text-gray-700">
            <li>En una función lineal <span className="font-mono">y = mx + b</span>, resuelve <span className="font-mono">mx + b = 0</span>.</li>
            <li>En una función cuadrática, resuelve <span className="font-mono">ax² + bx + c = 0</span> por factorización o fórmula general.</li>
          </ul>
        </section>

        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-green-600 mb-6 flex items-center gap-3"><span>📊</span> Gráfica</h2>
          <p className="text-lg text-gray-700">Los ceros son los puntos donde la gráfica toca el eje X (intersecciones con X).</p>
        </section>

  {/* Call to Action - Quiz */}
  <section className="bg-linear-to-r from-amber-500 via-orange-500 to-yellow-500 rounded-3xl shadow-2xl p-12 text-center text-white mb-8">
    <div className="mb-6">
      <span className="text-7xl">🧩</span>
    </div>
    <h2 className="text-4xl font-bold mb-4">¡Encuentra los Ceros!</h2>
    <p className="text-xl mb-8">Demuestra que sabes encontrar las raíces de cualquier función</p>
    <Link
      to="/quiz/raices-cero"
      className="inline-block px-10 py-5 bg-white text-amber-600 rounded-2xl font-bold text-2xl hover:scale-110 transition-transform shadow-xl hover:shadow-2xl"
    >
      🚀 ¡Tomar el Quiz!
    </Link>
    <p className="mt-4 text-sm opacity-90">¡Responde perfectamente y gana tu insignia! 🏅</p>
  </section>
      </div>
    </div>
  );
};

export default FunctionZeros;
