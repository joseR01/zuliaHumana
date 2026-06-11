/** Layout principal de la página Zulia Humana: Header, Hero, Planes, Propuestas, Footer. */
import { useState, useEffect } from 'react';
import {
  Header,
  Hero,
  Planes,
  Propuestas,
  Footer,
} from './components';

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
      {/* Menú superior */}
      <Header />

      {/* Hero */}
      <Hero />

      {/* Planes - 3 cards */}
      <Planes />

      {/* Propuestas - Lista dinámica con skeleton */}
      <Propuestas loading={isLoading} />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
