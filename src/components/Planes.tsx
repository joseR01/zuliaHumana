/** Sección de planes con 3 cards, cada una con imagen y título. */
import ojoImg from '../assets/ojo.png';
import mapaImg from '../assets/mapa.png';
import valanzaImg from '../assets/valanza.png';

interface Plan {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

const defaultPlans: Plan[] = [
  {
    id: 1,
    title: 'Educación de Calidad',
    description:
      'Programas educativos integrales que fortalecen el acceso ' +
      'y la calidad de la enseñanza en todo el estado.',
    imageUrl: ojoImg,
  },
  {
    id: 2,
    title: 'Salud para Todos',
    description:
      'Mejora de la infraestructura hospitalaria y acceso ' +
      'universal a servicios médicos de calidad.',
    imageUrl: mapaImg,
  },
  {
    id: 3,
    title: 'Desarrollo Sostenible',
    description:
      'Proyectos productivos que impulsan la economía local respetando el medio ambiente.',
    imageUrl: valanzaImg,
  },
];

interface PlanesProps {
  plans?: Plan[];
}

export default function Planes({ plans = defaultPlans }: PlanesProps) {
  return (
    <section id="planes" className="py-16 md:py-24 bg-zulia-gray-light cursor-pointer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-zulia-blue mb-4 animate-slide-up">
            Nuestros Planes
          </h2>
          <p className="text-zulia-gray-dark max-w-xl mx-auto animate-slide-up animation-delay-100">
            Tres pilares fundamentales para el desarrollo del estado Zulia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <article
              key={plan.id}
              className={
                'bg-zulia-white rounded-xl overflow-hidden shadow-md ' +
                'hover:shadow-2xl transition-all duration-300 group ' +
                'animate-scale-in'
              }
              style={{ animationDelay: `${200 + index * 150}ms` }}
            >
              <div className="overflow-hidden">
                <img
                  src={plan.imageUrl}
                  alt={plan.title}
                  className={
                    'w-full h-48 object-cover ' +
                    'group-hover:scale-110 transition-transform duration-500 ease-out'
                  }
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-zulia-blue">
                  {plan.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
