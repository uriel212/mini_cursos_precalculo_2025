import { Link } from 'react-router-dom';
import { useProgress } from '@context/ProgressContext';

const Header = () => {
  const { badges } = useProgress();
  const badgeCount = Object.keys(badges || {}).length;
  return (
    <header className="bg-linear-to-r from-purple-500 via-pink-500 to-red-500 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-4xl">🎓</span>
            <h1 className="text-3xl font-bold">Mates Divertidas</h1>
          </Link>
          <nav className="hidden md:flex space-x-6 items-center">
            <Link 
              to="/" 
              className="hover:text-yellow-300 transition-colors font-semibold text-lg"
            >
              Inicio
            </Link>
            <Link 
              to="/cursos" 
              className="hover:text-yellow-300 transition-colors font-semibold text-lg"
            >
              Cursos
            </Link>
            <Link 
              to="/perfil" 
              className="relative hover:text-yellow-300 transition-colors font-semibold text-lg"
            >
              Perfil
              {badgeCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-yellow-300 text-purple-800 text-xs font-bold px-2 py-0.5 rounded-full">
                  {badgeCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
