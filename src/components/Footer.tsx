/** Footer con fondo azul degradado, texto blanco y botón amarillo. */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="bg-gradient-to-br from-zulia-blue via-zulia-blue to-zulia-blue-dark text-zulia-white pt-16 pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Columna 1: Información */}
          <div className="animate-fade-in">
            <h3 className="text-xl font-bold mb-4">Zulia Humana</h3>
            <p className="text-zulia-gray text-sm leading-relaxed">
              Comprometidos con el desarrollo integral del estado Zulia. Trabajamos
              por una región más próspera, justa y sostenible.
            </p>
          </div>

          {/* Columna 2: Enlaces */}
          <div className="animate-fade-in animation-delay-200">
            <h3 className="text-xl font-bold mb-4">Enlaces</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#inicio"
                  className="text-zulia-gray text-sm hover:text-zulia-yellow transition-colors duration-200"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#planes"
                  className="text-zulia-gray text-sm hover:text-zulia-yellow transition-colors duration-200"
                >
                  Planes
                </a>
              </li>
              <li>
                <a
                  href="#propuestas"
                  className="text-zulia-gray text-sm hover:text-zulia-yellow transition-colors duration-200"
                >
                  Propuestas
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div className="animate-fade-in animation-delay-400">
            <h3 className="text-xl font-bold mb-4">Contacto</h3>
            <ul className="space-y-2 text-zulia-gray text-sm">
              <li>
                <span className="text-zulia-yellow">Email:</span>{' '}
                info@zuliahumana.org
              </li>
              <li>
                <span className="text-zulia-yellow">Teléfono:</span>{' '}
                +58 261 123 4567
              </li>
              <li>
                <span className="text-zulia-yellow">Dirección:</span> Maracaibo,
                Zulia, Venezuela
              </li>
            </ul>
            <a
              href="#"
              className="inline-block mt-4 bg-zulia-yellow text-black font-semibold text-sm px-6 py-2 rounded-lg hover:bg-zulia-yellow-hover transition-colors duration-200"
            >
              Contáctanos
            </a>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-zulia-white/20 pt-6">
          <p className="text-center text-zulia-gray text-sm">
            © {currentYear} Zulia Humana. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
