import { useProgress } from '@context/ProgressContext';
import { badges as allBadges } from '@data/badges';

const Profile = () => {
  const { badges, scores, reset } = useProgress();
  const earnedKeys = Object.keys(badges || {});

  return (
    <div className="min-h-screen bg-linear-to-b from-rose-50 to-purple-50 py-12 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-purple-600 mb-3">🏅 Tu Progreso</h1>
          <p className="text-gray-700">Mira las insignias que has ganado y tus puntajes</p>
        </div>

        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-purple-700 mb-4">Insignias ganadas</h2>
          {earnedKeys.length === 0 ? (
            <p className="text-gray-600">Aún no tienes insignias. ¡Completa los quizzes al 100% para conseguirlas!</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {earnedKeys.map((key) => (
                <div key={key} className="bg-linear-to-b from-purple-50 to-pink-50 border border-purple-100 p-6 rounded-2xl text-center shadow">
                  <div className="text-4xl mb-2">{allBadges[key]?.emoji ?? '🎖️'}</div>
                  <div className="font-semibold text-gray-800">{allBadges[key]?.title ?? key}</div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-purple-700 mb-4">Puntajes recientes</h2>
          {Object.keys(scores || {}).length === 0 ? (
            <p className="text-gray-600">Aún no hay puntajes registrados.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-purple-50">
                    <th className="p-3">Curso</th>
                    <th className="p-3">Puntuación</th>
                    <th className="p-3">Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(scores).map(([key, s]) => (
                    <tr key={key} className="border-t">
                      <td className="p-3">{allBadges[key]?.title ?? key}</td>
                      <td className="p-3">{s.correct} / {s.total}</td>
                      <td className="p-3">{new Date(s.timestamp).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="text-center">
          <button onClick={reset} className="px-5 py-3 rounded-2xl bg-gray-100 text-gray-800 hover:bg-gray-200 border border-gray-200">Reiniciar progreso</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
