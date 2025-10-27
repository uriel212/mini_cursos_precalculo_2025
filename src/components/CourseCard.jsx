import { Link } from 'react-router-dom';

const CourseCard = ({ title, description, icon, color, path, completed = false }) => {
  return (
    <Link to={path}>
      <div className={`${color} relative rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300 cursor-pointer h-full`}>
        {completed && (
          <div className="absolute top-3 right-3 bg-white/90 text-green-700 text-sm font-bold px-3 py-1 rounded-full border border-green-200 shadow">
            ✅ Completado
          </div>
        )}
        <div className="text-6xl mb-4 text-center">{icon}</div>
        <h3 className="text-2xl font-bold text-white mb-3 text-center">{title}</h3>
        <p className="text-white text-center text-lg">{description}</p>
      </div>
    </Link>
  );
};

export default CourseCard;
