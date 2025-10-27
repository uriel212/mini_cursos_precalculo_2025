import CourseCard from '@components/CourseCard';
import { useProgress } from '@context/ProgressContext';

const Home = () => {
  const { badges } = useProgress();
  const courses = [
    {
      title: 'Ecuaciones Lineales',
      description: 'Resuelve ecuaciones con x a la primera potencia',
      icon: '✏️',
      color: 'bg-linear-to-br from-blue-400 to-cyan-600',
      path: '/curso/ecuaciones-lineales',
      courseKey: 'ecuaciones-lineales'
    },
    {
      title: 'Ecuaciones Cuadráticas',
      description: 'Ecuaciones con x² - ¡Más desafiantes!',
      icon: '🎯',
      color: 'bg-linear-to-br from-pink-400 to-purple-600',
      path: '/curso/ecuaciones-cuadraticas',
      courseKey: 'ecuaciones-cuadraticas'
    },
    {
      title: 'Inecuaciones',
      description: 'Descubre rangos de soluciones increíbles',
      icon: '⚖️',
      color: 'bg-linear-to-br from-orange-400 to-orange-600',
      path: '/curso/inecuaciones',
      courseKey: 'inecuaciones'
    },
    {
      title: 'Función Lineal',
      description: 'Líneas rectas y su pendiente',
      icon: '📏',
      color: 'bg-linear-to-br from-blue-400 to-blue-600',
      path: '/curso/funcion-lineal',
      courseKey: 'funcion-lineal'
    },
    {
      title: 'Función Cuadrática',
      description: 'Parábolas: sonrisas y montañas',
      icon: '🎪',
      color: 'bg-linear-to-br from-fuchsia-400 to-purple-600',
      path: '/curso/funcion-cuadratica',
      courseKey: 'funcion-cuadratica'
    },
    {
      title: 'Función Inversa',
      description: 'Deshacer lo que hace una función',
      icon: '🔄',
      color: 'bg-linear-to-br from-teal-400 to-cyan-600',
      path: '/curso/funcion-inversa',
      courseKey: 'funcion-inversa'
    },
    {
      title: 'Funciones Racionales',
      description: 'Aprende a dividir funciones de manera divertida',
      icon: '➗',
      color: 'bg-linear-to-br from-green-400 to-green-600',
      path: '/curso/funciones-racionales',
      courseKey: 'funciones-racionales'
    },
    {
      title: 'Ceros de una Función',
      description: 'Dónde f(x) = 0',
      icon: '🧩',
      color: 'bg-linear-to-br from-amber-400 to-yellow-600',
      path: '/curso/raices-cero',
      courseKey: 'raices-cero'
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-yellow-100 to-pink-100">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-6xl font-bold text-purple-600 mb-6">
            ¡Bienvenido a Mates Divertidas! 🎉
          </h1>
          <p className="text-2xl text-gray-700 mb-8">
            Aprende matemáticas jugando y divirtiéndote
          </p>
          <div className="flex justify-center gap-4 text-6xl mb-8">
            <span className="animate-bounce">🚀</span>
            <span className="animate-bounce delay-100">⭐</span>
            <span className="animate-bounce delay-200">🎨</span>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-purple-600 mb-12">
            Nuestros Minicursos 📚
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {courses.map((course, index) => (
              <CourseCard key={index} {...course} completed={!!badges?.[course.courseKey]} />
            ))}
          </div>
        </div>
      </section>

      {/* Fun Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-purple-600 mb-6">
              ¿Por qué aprender con nosotros? 🤔
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div>
                <div className="text-5xl mb-4">🎮</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Divertido</h3>
                <p className="text-gray-600">Aprende jugando y pasándola bien</p>
              </div>
              <div>
                <div className="text-5xl mb-4">🎯</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Fácil</h3>
                <p className="text-gray-600">Explicaciones simples y claras</p>
              </div>
              <div>
                <div className="text-5xl mb-4">🏆</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Efectivo</h3>
                <p className="text-gray-600">Aprende de verdad paso a paso</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
