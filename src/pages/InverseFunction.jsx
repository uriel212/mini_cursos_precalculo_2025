import { Link } from 'react-router-dom';

const InverseFunction = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-teal-100 to-cyan-100 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-teal-600 mb-4">🔄 Función Inversa</h1>
          <p className="text-2xl text-gray-700">Deshacer lo que hace la función</p>
        </div>

        {/* Video explicativo */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-teal-600 mb-6 flex items-center gap-3">
            <span>🎥</span> Video Explicativo
          </h2>
          <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
            <iframe 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: '15px' }}
              src="https://www.youtube.com/embed/QsT2zdQUw4I" 
              title="Función Inversa - Video Explicativo" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerPolicy="strict-origin-when-cross-origin" 
              allowFullScreen
            />
          </div>
          <p className="text-gray-600 mt-4 text-center">
            📚 Mira el video completo para dominar las funciones inversas
          </p>
        </section>

        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-teal-600 mb-6 flex items-center gap-3"><span>🤔</span> ¿Qué es la inversa?</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Si <span className="font-mono">f</span> transforma x en y, la <strong>inversa</strong> <span className="font-mono">f⁻¹</span> transforma y de regreso a x.
            Solo existe si la función es <strong>biyectiva</strong> (inyectiva y sobreyectiva).
          </p>
        </section>

        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-indigo-600 mb-6 flex items-center gap-3"><span>🧮</span> ¿Cómo encontrarla?</h2>
          <ol className="list-decimal pl-6 space-y-2 text-lg text-gray-700">
            <li>Escribe y en lugar de f(x): <span className="font-mono">y = 2x + 3</span>.</li>
            <li>Intercambia x e y: <span className="font-mono">x = 2y + 3</span>.</li>
            <li>Despeja y: <span className="font-mono">y = (x - 3)/2</span>.</li>
            <li>Entonces <span className="font-mono">f⁻¹(x) = (x - 3)/2</span>.</li>
          </ol>
        </section>

        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-pink-600 mb-6 flex items-center gap-3"><span>📐</span> Gráfica y espejo</h2>
          <p className="text-lg text-gray-700">La gráfica de <span className="font-mono">f⁻¹</span> es el reflejo de la gráfica de <span className="font-mono">f</span> respecto a la recta <span className="font-mono">y = x</span>.</p>
        </section>

  {/* Call to Action - Quiz */}
  <section className="bg-linear-to-r from-teal-500 via-cyan-500 to-blue-500 rounded-3xl shadow-2xl p-12 text-center text-white mb-8">
    <div className="mb-6">
      <span className="text-7xl">🔄</span>
    </div>
    <h2 className="text-4xl font-bold mb-4">¡Invierte el Reto!</h2>
    <p className="text-xl mb-8">Pon a prueba tu comprensión de las funciones inversas</p>
    <Link
      to="/quiz/funcion-inversa"
      className="inline-block px-10 py-5 bg-white text-teal-600 rounded-2xl font-bold text-2xl hover:scale-110 transition-transform shadow-xl hover:shadow-2xl"
    >
      🚀 ¡Tomar el Quiz!
    </Link>
    <p className="mt-4 text-sm opacity-90">¡Complétalo perfectamente y gana tu insignia! 🏅</p>
  </section>
      </div>
    </div>
  );
};

export default InverseFunction;
