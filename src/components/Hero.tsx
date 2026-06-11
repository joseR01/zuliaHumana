/** Hero section con fondo azul degradado, texto blanco y botón amarillo. */
import heroBg from '../assets/hero1.png';

interface HeroProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function Hero({
  title = 'Zulia Humana',
  subtitle = 'Construyendo juntos un futuro mejor para nuestra región. ' +
    'Conoce nuestros planes y propuestas para transformar el Zulia.',
  ctaText = 'Conoce nuestros planes',
  ctaHref = '#planes',
}: HeroProps) {
  return (
    <section
      id="inicio"
      className={
        'relative pt-20 md:pt-24 pb-16 md:pb-24 ' +
        'bg-gradient-to-br from-zulia-blue via-zulia-blue to-zulia-blue-dark ' +
        'text-zulia-white overflow-hidden'
      }
    >
      {/* Imagen de fondo con parallax sutil */}
      <img
        src={heroBg}
        alt=""
        className={
          'absolute inset-0 w-full h-full object-cover translate-y-[80px] ' +
          'will-change-transform'
        }
      />
      {/* Overlay degradado */}
      <div className="absolute inset-0 bg-gradient-to-r from-zulia-blue-dark via-zulia-blue/80 to-zulia-blue/60" />

      {/* Elemento decorativo de fondo */}
      <div className="absolute inset-0 opacity-10">
        <div
          className={
            'absolute top-0 left-0 w-96 h-96 bg-zulia-yellow ' +
            'rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2'
          }
        />
        <div
          className={
            'absolute bottom-0 right-0 w-80 h-80 bg-zulia-yellow ' +
            'rounded-full blur-3xl translate-x-1/3 translate-y-1/3'
          }
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <h1
          className={
            'text-4xl md:text-5xl lg:text-6xl font-bold ' +
            'mb-6 leading-tight tracking-tight ' +
            'animate-slide-up'
          }
        >
          {title}
        </h1>
        <p
          className={
            'text-lg md:text-xl text-zulia-gray-light ' +
            'max-w-2xl mb-8 leading-relaxed ' +
            'animate-slide-up animation-delay-200'
          }
        >
          {subtitle}
        </p>
        <a
          href={ctaHref}
          className={
            'inline-block bg-zulia-yellow text-black font-semibold ' +
            'text-sm md:text-base px-8 py-3 rounded-lg ' +
            'hover:bg-zulia-yellow-hover transition-all duration-300 ' +
            'shadow-lg hover:shadow-xl hover:scale-105 ' +
            'animate-slide-up animation-delay-400'
          }
        >
          {ctaText}
        </a>
      </div>
    </section>
  );
}
