/** Sección de propuestas con cards dinámicas: imagen, título, descripción mínima y "leer más". */
import { PropuestaSkeletonGrid } from './Skeleton';

import lagoImg from '../assets/proyecto_lago.png';
import transporteImg from '../assets/proyecto_transporte_publico.png';
import viviendaImg from '../assets/proyecto_vivienda.png';
import agroImg from '../assets/proyecto_agro.png';

interface Propuesta {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
}

const defaultPropuestas: Propuesta[] = [
  {
    id: 1,
    title: 'Plan de Recuperación del Lago de Maracaibo',
    description:
      'Estrategia integral para la descontaminación ' +
      'y recuperación ecológica del Lago de Maracaibo.',
    imageUrl: lagoImg,
    date: '10 Jun 2026',
  },
  {
    id: 2,
    title: 'Red de Transporte Público Eléctrico',
    description:
      'Implementación de una red de autobuses eléctricos ' +
      'para conectar las principales zonas del estado.',
    imageUrl: transporteImg,
    date: '08 Jun 2026',
  },
  {
    id: 3,
    title: 'Programa de Vivienda Digna',
    description:
      'Construcción de viviendas accesibles para familias zulianas en situación de vulnerabilidad.',
    imageUrl: viviendaImg,
    date: '05 Jun 2026',
  },
  {
    id: 4,
    title: 'Fortalecimiento del Agro Zuliano',
    description:
      'Créditos blandos y asistencia técnica para agricultores y ganaderos de la región.',
    imageUrl: agroImg,
    date: '01 Jun 2026',
  },
  {
    id: 5,
    title: 'Centros Culturales Comunitarios',
    description:
      'Creación de espacios culturales en cada municipio para fomentar las artes y tradiciones.',
    imageUrl: 'https://placehold.co/400x300/053F79/FFFFFF?text=Cultura',
    date: '28 May 2026',
  },
  {
    id: 6,
    title: 'Seguridad Ciudadana Integral',
    description:
      'Plan de modernización de cuerpos policiales con tecnología y capacitación.',
    imageUrl: 'https://placehold.co/400x300/053F79/FFFFFF?text=Seguridad',
    date: '25 May 2026',
  },
];

interface PropuestasProps {
  propuestas?: Propuesta[];
  loading?: boolean;
}

export default function Propuestas({
  propuestas = defaultPropuestas,
  loading = false,
}: PropuestasProps) {
  return (
    <section id="propuestas" className="py-16 md:py-24 bg-zulia-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-zulia-blue mb-4">
            Propuestas
          </h2>
          <p className="text-zulia-gray-dark max-w-xl mx-auto">
            Conoce las iniciativas que estamos impulsando para transformar el
            Zulia.
          </p>
        </div>

        {loading ? (
          <PropuestaSkeletonGrid count={6} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {propuestas.map((propuesta) => (
              <article
                key={propuesta.id}
                className={
                'bg-zulia-gray-light rounded-xl overflow-hidden shadow-md ' +
                'hover:shadow-xl transition-shadow duration-300 group flex flex-col'
              }
              >
                {/* Imagen */}
                <div className="overflow-hidden">
                  <img
                    src={propuesta.imageUrl}
                    alt={propuesta.title}
                    className={
                    'w-full h-48 object-cover ' +
                    'group-hover:scale-105 transition-transform duration-300'
                  }
                  />
                </div>

                {/* Contenido */}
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

                  {/* Footer "Leer más" */}
                  <a
                    href="#"
                    className={
                    'inline-block text-zulia-blue font-semibold text-sm ' +
                    'hover:text-zulia-yellow transition-colors duration-200 mt-auto'
                  }
                  >
                    Leer más →
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
