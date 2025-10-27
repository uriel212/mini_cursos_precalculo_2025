import CourseCard from '@components/CourseCard';
import { useProgress } from '@context/ProgressContext';

const Courses = () => {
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
    <div className="min-h-screen bg-linear-to-b from-blue-100 to-purple-100 py-12 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-purple-600 mb-4">
            📚 Todos los Minicursos
          </h1>
          <p className="text-2xl text-gray-700">
            Elige el tema que quieres aprender hoy
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {courses.map((course, index) => (
            <CourseCard key={index} {...course} completed={!!badges?.[course.courseKey]} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-8 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-purple-600 mb-4">
              🎯 ¿Por dónde empezar?
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Si eres nuevo en matemáticas, te recomendamos empezar con 
              <span className="font-bold text-blue-600"> Ecuaciones</span> y después 
              <span className="font-bold text-blue-600"> Funciones Lineales</span>
            </p>
            <div className="flex justify-center gap-4 text-5xl">
              <span>🚀</span>
              <span>📖</span>
              <span>✨</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
