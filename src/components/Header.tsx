/** Header principal con logo a la izquierda y botones de navegación a la derecha. */
import { useState, useEffect } from 'react';
import logoPrincipal from '../assets/logo-principal.png';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('#inicio');

  const toggleMenu = (): void => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = (): void => {
      const sections = ['#inicio', '#planes', '#propuestas', '#footer'];
      const scrollPos = window.scrollY + 100;
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 50;

      if (isAtBottom) {
        setActiveSection('#footer');
        return;
      }

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.querySelector(sections[i]) as HTMLElement | null;
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          return;
        }
      }
      setActiveSection('#inicio');
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Planes', href: '#planes' },
    { label: 'Propuestas', href: '#propuestas' },
    { label: 'Contacto', href: '#footer' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md animate-slide-down">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo - Izquierda */}
          <div className="flex items-center">
            <a href="#inicio" className="flex items-center gap-2">
              <img
                src={logoPrincipal}
                alt="Zulia Humana"
                className="h-14 md:h-16 w-auto"
              />
            </a>
          </div>

          {/* Botones de navegación - Derecha */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition-colors duration-200 pb-1 ${
                  activeSection === link.href
                    ? 'text-zulia-blue'
                    : 'text-zulia-blue/70 hover:text-zulia-blue'
                }`}
              >
                {link.label}
                {activeSection === link.href && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-zulia-yellow rounded-full" />
                )}
              </a>
            ))}
          </nav>

          {/* Botón hamburguesa - Mobile */}
          <button
            type="button"
            onClick={toggleMenu}
            className="md:hidden text-zulia-blue p-2 hover:text-zulia-yellow transition-colors"
            aria-label="Abrir menú"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Menú móvil */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-zulia-blue/10 animate-slide-down">
            <div className="flex flex-col gap-2 pt-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`relative text-sm font-medium px-3 py-2 rounded transition-colors duration-200 ${
                    activeSection === link.href
                      ? 'text-zulia-blue bg-zulia-yellow/10'
                      : 'text-zulia-blue/70 hover:bg-zulia-blue/5'
                  }`}
                >
                  {link.label}
                  {activeSection === link.href && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-zulia-yellow rounded-full" />
                  )}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
