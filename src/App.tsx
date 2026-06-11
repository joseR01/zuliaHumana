/** Layout principal de la página Zulia Humana: Header, Hero, Planes, Propuestas, Footer. */
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import {
  Header,
  Hero,
  Planes,
  Propuestas,
  Footer,
} from './components';
import PropuestaDetalle from './components/PropuestaDetalle';

function App() {
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Simular carga de datos de propuestas
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-zulia-white font-sans">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Hero />
              <Planes />
              <Propuestas loading={isLoading} />
              <Footer />
            </>
          }
        />
        <Route path="/propuesta/:id" element={<PropuestaDetalle />} />
      </Routes>
    </div>
  );
}

export default App;
