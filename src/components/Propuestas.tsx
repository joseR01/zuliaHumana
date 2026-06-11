/** Sección de propuestas con cards dinámicas: imagen, título, descripción mínima y "leer más". */
import { Link } from 'react-router-dom';
import { PropuestaSkeletonGrid } from './Skeleton';
import { type Propuesta, defaultPropuestas } from '../data/propuestas';

interface PropuestasProps {
  propuestas?: Propuesta[];
  loading?: boolean;
}

export default function Propuestas({
  propuestas = defaultPropuestas,
  loading = false,
}: PropuestasProps) {
  return (
    <section id="propuestas" className="py-16 md:py-24 bg-zulia-white cursor-pointer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-zulia-blue mb-4 animate-slide-up">
            Propuestas
          </h2>
          <p className="text-zulia-gray-dark max-w-xl mx-auto animate-slide-up animation-delay-100">
            Conoce las iniciativas que estamos impulsando para transformar el
            Zulia.
          </p>
        </div>

        {loading ? (
          <PropuestaSkeletonGrid count={6} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {propuestas.map((propuesta, index) => (
              <article
                key={propuesta.id}
                className={
                'bg-zulia-gray-light rounded-xl overflow-hidden shadow-md ' +
                'hover:shadow-2xl transition-all duration-300 group flex flex-col ' +
                'animate-scale-in'
              }
              style={{ animationDelay: `${200 + index * 100}ms` }}
              >
                <div className="overflow-hidden">
                  <img
                    src={propuesta.imageUrl}
                    alt={propuesta.title}
                    className={
                    'w-full h-48 object-cover ' +
                    'group-hover:scale-110 transition-transform duration-500 ease-out'
                  }
                  />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs text-black mb-2">
                    {propuesta.date}
                  </span>
                  <h3 className="text-lg font-bold text-zulia-blue mb-2 leading-snug">
                    {propuesta.title}
                  </h3>
                  <p className="text-sm text-black leading-relaxed mb-4 flex-1">
                    {propuesta.description}
                  </p>

                  <Link
                    to={`/propuesta/${propuesta.id}`}
                    className={
                    'inline-block text-zulia-blue font-semibold text-sm ' +
                    'hover:text-zulia-yellow transition-colors duration-200 mt-auto'
                  }
                  >
                    Leer más →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
