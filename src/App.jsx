import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from '@components/Header';
import Footer from '@components/Footer';
import Home from '@pages/Home';
import Courses from '@pages/Courses';
import LinearQuadratic from '@pages/LinearQuadratic'; // legacy combined page (no longer linked)
import LinearFunction from '@pages/LinearFunction';
import QuadraticFunction from '@pages/QuadraticFunction';
import InverseFunction from '@pages/InverseFunction';
import Equations from '@pages/Equations';
import LinearEquations from '@pages/LinearEquations';
import QuadraticEquations from '@pages/QuadraticEquations';
import Inequalities from '@pages/Inequalities';
import Profile from '@pages/Profile';

// Quiz pages
import QuizLinearEquations from '@pages/quizzes/QuizLinearEquations';
import QuizQuadraticEquations from '@pages/quizzes/QuizQuadraticEquations';
import QuizInequalities from '@pages/quizzes/QuizInequalities';
import QuizLinearFunction from '@pages/quizzes/QuizLinearFunction';
import QuizQuadraticFunction from '@pages/quizzes/QuizQuadraticFunction';
import QuizInverseFunction from '@pages/quizzes/QuizInverseFunction';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cursos" element={<Courses />} />
            <Route path="/curso/lineales-cuadraticas" element={<LinearQuadratic />} />
            <Route path="/curso/funcion-lineal" element={<LinearFunction />} />
            <Route path="/curso/funcion-cuadratica" element={<QuadraticFunction />} />
            <Route path="/curso/funcion-inversa" element={<InverseFunction />} />
            <Route path="/curso/ecuaciones" element={<Equations />} />
            <Route path="/curso/ecuaciones-lineales" element={<LinearEquations />} />
            <Route path="/curso/ecuaciones-cuadraticas" element={<QuadraticEquations />} />
            <Route path="/curso/inecuaciones" element={<Inequalities />} />
            <Route path="/perfil" element={<Profile />} />
            
            {/* Quiz routes */}
            <Route path="/quiz/ecuaciones-lineales" element={<QuizLinearEquations />} />
            <Route path="/quiz/ecuaciones-cuadraticas" element={<QuizQuadraticEquations />} />
            <Route path="/quiz/inecuaciones" element={<QuizInequalities />} />
            <Route path="/quiz/funcion-lineal" element={<QuizLinearFunction />} />
            <Route path="/quiz/funcion-cuadratica" element={<QuizQuadraticFunction />} />
            <Route path="/quiz/funcion-inversa" element={<QuizInverseFunction />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
