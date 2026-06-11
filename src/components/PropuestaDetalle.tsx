/** Vista detallada de una propuesta: imagen, título, descripción y fecha. */
import { useParams, Link } from 'react-router-dom';
import { defaultPropuestas } from '../data/propuestas';

export default function PropuestaDetalle() {
  const { id } = useParams<{ id: string }>();
  const propuesta = defaultPropuestas.find(
    (p) => p.id === Number(id),
  );

  if (!propuesta) {
    return (
      <div className="min-h-screen bg-zulia-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-zulia-blue mb-4">
            Propuesta no encontrada
          </h1>
          <Link
            to="/"
            className="text-zulia-yellow hover:text-zulia-blue transition-colors"
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zulia-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Botón volver */}
        <Link
          to="/"
          className="inline-flex items-center text-zulia-blue hover:text-zulia-yellow transition-colors mb-8 animate-fade-in"
        >
          ← Volver a propuestas
        </Link>

        {/* Imagen grande */}
        <div className="rounded-xl overflow-hidden shadow-lg mb-8 animate-scale-in">
          <img
            src={propuesta.imageUrl}
            alt={propuesta.title}
            className="w-full h-64 md:h-96 object-cover"
          />
        </div>

        {/* Contenido */}
        <article className="prose prose-lg max-w-none">
          <span className="text-sm text-zulia-gray-dark animate-fade-in animation-delay-200">{propuesta.date}</span>
          <h1 className="text-3xl md:text-4xl font-bold text-zulia-blue mt-2 mb-6 animate-slide-up animation-delay-300">
            {propuesta.title}
          </h1>
          <p className="text-lg text-black leading-relaxed mb-8 animate-slide-up animation-delay-400">
            {propuesta.description}
          </p>

          {/* Descripción detallada (simulada) */}
          <div className="bg-zulia-gray-light rounded-lg p-6 mt-8 animate-slide-up animation-delay-500">
            <h2 className="text-xl font-semibold text-zulia-blue mb-4">
              Detalles de la propuesta
            </h2>
            <p className="text-black leading-relaxed">
              Esta propuesta busca beneficiar a miles de familias zulianas
              a través de un plan integral que incluye inversión en
              infraestructura, capacitación y seguimiento continuo. El
              proyecto se desarrollará en fases para garantizar su
              sostenibilidad e impacto a largo plazo en la comunidad.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
