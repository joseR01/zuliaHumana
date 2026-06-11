import lagoImg from '../assets/proyecto_lago.png';
import transporteImg from '../assets/proyecto_transporte_publico.png';
import viviendaImg from '../assets/proyecto_vivienda.png';
import agroImg from '../assets/proyecto_agro.png';

export interface Propuesta {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
}

export const defaultPropuestas: Propuesta[] = [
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
