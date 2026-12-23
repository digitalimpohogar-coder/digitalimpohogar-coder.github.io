import type { LucideIcon } from 'lucide-react'
import {
  Handshake,
  Heart,
  HeartHandshake,
  Lightbulb,
  Megaphone,
  Mountain,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react'

/* ─── Navegación ───────────────────────────────────────────────── */

export const NAV_LINKS = [
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'socios', label: 'Socios' },
  { id: 'marcas', label: 'Marcas' },
  { id: 'puntos-de-venta', label: 'Puntos de venta' },
  { id: 'costa-rica', label: 'Costa Rica' },
  { id: 'aliados', label: 'Aliados' },
] as const

/* ─── Nosotros ─────────────────────────────────────────────────── */

export const YEARS_OF_EXPERIENCE = 17

export const ABOUT = {
  intro:
    'Somos una empresa dedicada a la representación, importación y distribución de diferentes marcas en Costa Rica, acompañado con más de 17 años de experiencia. Tiempo en el cual nos hemos enfocado siempre en darle a nuestros clientes productos de calidad e innovadores.',
  family:
    'Siempre hemos buscado que nuestros colaboradores se sientan parte de una gran familia, dado a que son nuestros activos más valiosos.',
  mission:
    'Potenciar el crecimiento de las marcas de nuestros socios comerciales a nivel nacional, creando y desarrollando estrategias que involucren diferentes áreas (mercadeo, publicidad, almacenamiento, distribución, entre otros) de acuerdo a las necesidades de cada marca.',
  vision:
    'Ofrecer siempre las mejores y más innovadoras soluciones para nuestros clientes, consolidándonos en el mercado nacional como un socio estratégico y ser la empresa líder en la importación, distribución y comercialización de los productos de nuestros socios, desarrollando cada marca de manera enfocada y eficaz.',
}

export interface Feature {
  icon: LucideIcon
  title: string
  text: string
}

export const STRENGTHS: Feature[] = [
  {
    icon: Lightbulb,
    title: 'Innovación y creatividad',
    text: 'Siempre en busca de la innovación y de la creatividad para mejorar nuestros servicios.',
  },
  {
    icon: Handshake,
    title: 'Excelente relación',
    text: 'Mantenemos una excelente relación con cada uno de nuestros socios, siempre buscando fortalecer nuestras relaciones con ellos.',
  },
  {
    icon: Megaphone,
    title: 'Marketing en conjunto',
    text: 'Trabajamos en conjunto con nuestros clientes para crear oportunidades de mercado que permitan mejorar las ventas.',
  },
  {
    icon: Trophy,
    title: 'Liderazgo',
    text: 'Somos líderes en lo que hacemos: muchos años de experiencia nos permiten darle a nuestros socios un servicio de la máxima calidad.',
  },
]

export const VALUES: { icon: LucideIcon; label: string }[] = [
  { icon: Trophy, label: 'Competitividad' },
  { icon: Heart, label: 'Pasión' },
  { icon: HeartHandshake, label: 'Responsabilidad social' },
  { icon: Users, label: 'Trabajo en equipo' },
  { icon: Handshake, label: 'Lealtad' },
  { icon: ShieldCheck, label: 'Honestidad' },
  { icon: Mountain, label: 'Perseverancia' },
]

export const FACILITIES = [
  {
    src: '/src/img/Bodega.jpg',
    alt: 'Control de inventario en bodega',
    title: 'Bodega',
    text: 'Almacenamiento ordenado y control de inventario para que cada producto esté listo a tiempo.',
  },
  {
    src: '/src/img/Distribucion.jpg',
    alt: 'Carga de mercadería para distribución',
    title: 'Distribución',
    text: 'Cargamos y despachamos la mercadería de nuestros socios a todo el país.',
  },
  {
    src: '/src/img/atencion.jpg',
    alt: 'Atención a clientes',
    title: 'Atención al cliente',
    text: 'Acompañamos a cada cliente con un servicio cercano y personalizado.',
  },
  {
    src: '/src/img/distribucion2.jpg',
    alt: 'Equipo en el centro de distribución',
    title: 'Centro de distribución',
    text: 'Un equipo comprometido que mueve cada marca con cuidado y eficiencia.',
  },
  {
    src: '/src/img/equipo administrativo.jpg',
    alt: 'Equipo administrativo',
    title: 'Equipo administrativo',
    text: 'Planificación, mercadeo y estrategia para hacer crecer cada marca.',
  },
]

/* ─── Socios comerciales ───────────────────────────────────────── */

export interface Logo {
  name: string
  file: string
}

const logo = (name: string, file: string): Logo => ({ name, file: `/logos/${file}.webp` })

export const PERFUME_BRANDS: Logo[] = [
  logo('Jessica Simpson', 'jessica-simpson'),
  logo('Paris Hilton', 'paris-hilton'),
  logo('Halloween', 'halloween'),
  logo('Zakat', 'zakat'),
  logo('Afnan Perfumes', 'afnan'),
  logo('Britney Spears', 'britney-spears'),
  logo('Moschino', 'moschino'),
  logo('Kenneth Cole', 'kenneth-cole'),
  logo('Al Haramain', 'al-haramain'),
  logo('CL Classo', 'cl-classo'),
  logo('Tous', 'tous'),
  logo('Zimaya', 'zimaya'),
  logo('Bharara', 'bharara'),
  logo('Bait Al Bakhoor', 'bait-al-bakhoor'),
  logo('Orientica', 'orientica'),
  logo('Game of Spades', 'game-of-spades'),
  logo('Elizabeth Arden 5th Avenue', 'elizabeth-arden'),
]

export const CO_DISTRIBUTED: Logo[] = [
  logo('Givenchy', 'givenchy'),
  logo('Calvin Klein', 'calvin-klein'),
  logo("Victoria's Secret", 'victorias-secret'),
  logo('Lacoste', 'lacoste'),
  logo('Antonio Banderas', 'antonio-banderas'),
  logo('Dolce & Gabbana', 'dolce-gabbana'),
  logo('Guess', 'guess'),
  logo('Hugo Boss', 'hugo-boss'),
  logo('Versace', 'versace'),
  logo('Jennifer Lopez', 'jennifer-lopez'),
  logo('Tommy Hilfiger', 'tommy-hilfiger'),
]

/**
 * Fotos de perfumes que aparecen al pasar el cursor sobre una marca (página de socios).
 * Guarde las fotos en public/perfumes/ y agregue la marca aquí con el mismo nombre que tiene arriba.
 */
export const PERFUME_PHOTOS: Record<string, string[]> = {
  // Ejemplo:
  // Givenchy: ['/perfumes/givenchy-1.webp', '/perfumes/givenchy-2.webp', '/perfumes/givenchy-3.webp'],
}

export const CATEGORIES: { name: string; brands: Logo[] }[] = [
  {
    name: 'Cuidado personal',
    brands: [
      logo('Nevada', 'nevada'),
      logo('Skala', 'skala'),
      logo('Tree Hut', 'tree-hut'),
      logo('Kara Beauty', 'kara-beauty'),
      logo('Nazca Cosméticos', 'nazca'),
      logo('Nevada Kids', 'nevada-kids'),
      logo('XtraCare', 'xtracare'),
      logo ('kieró', 'src/img/kieroLogo.avif'),
      logo('EQQUALBERRY', 'src/img/Marcas/eqqual.jpg'),
    ],
  },
  {
    name: 'Tecnología',
    brands: [logo('Maxell', 'maxell'), logo('Argom Tech', 'argom')],
  },
]

export const PERFUMERY =
  'Somos expertos en perfumería, ofreciendo por más de 15 años una amplia variedad de perfumes de diferentes marcas, abarcando todo tipo de aromas y notas, y llegando a todas las zonas del país.'

/* ─── Marcas destacadas ────────────────────────────────────────── */

export interface Brand {
  id: string
  name: string
  logo: string
  category: string
  description: string
  highlight?: string
  images: string[]
  events?: string[]
  /** Color de acento propio de la marca (solo para el fondo de la tarjeta) */
  tint: string
}

export const BRANDS: Brand[] = [
  {
    id: 'kara-beauty',
    name: 'Kara Beauty',
    logo: 'src/img/Logos/KARA BEAUTY.svg',
    category: 'Maquillaje',
    description:
      'En Kara Beauty no nos gusta lo aburrido. Nos centramos en pigmentos, fórmulas que cuidan tu piel y maquillaje que te permite expresar cada versión de ti.',
    highlight:
      '100% vegano, sin crueldad animal y siempre asequible: porque la buena onda no debería costar una fortuna.',
    images: ['src/img/Marcas/Kara.png', 'src/img/Marcas/Kara2.png', 'src/img/Marcas/Kara3.png',],
    events: ['src/img/Nayeli Episodio_11.png', 'src/img/Monique Episodio_04.png', 'src/img/Melany Episodio_02.png', 'src/img/Kristy Episodio_07.png', 'src/img/Reidy Episodio_10.png'],
    tint: '#f6e7ea',
  },
  {
    id: 'tree-hut',
    name: 'Tree Hut',
    logo: 'src/img/Logos/TREE HUT.svg',
    category: 'Cuidado de la piel',
    description:
      'En Tree Hut creemos que todos merecen un momento del día para sentirse bien, aunque solo sea en la ducha. Una marca familiar que ofrece productos para el cuidado de la piel y el cuerpo, hechos en EE. UU., que transforman tu rutina de higiene en un ritual de autocuidado.',
    images: ['src/img/Marcas/TH_168_p62_479x790.jpg'  , 'src/img/Marcas/TH_123_p55_1000x1400.jpg' , 'src/img/Marcas/TH_111_p52_1716x1716.jpg', 'src/img/Marcas/TH_025_p10_2201x2476.jpg'],
    events: ['src/img/Marcas/TreeHut1.jpg'  , 'src/img/Marcas/Tree Hut copia 21-100.jpg', 'src/img/Marcas/TreeHut3.jpg' , 'src/img/Marcas/TreeHut4.jpg', 'src/img/Marcas/Tree Hut copia 73-100.jpg'],
    tint: '#fde7d2',
  },
  {
    id: 'nevada',
    name: 'Nevada',
    logo: 'src/img/Logos/NEVADA.svg',
    category: 'Cuidado personal',
    description:
      'NEVADA® es una marca con gran variedad de productos de cuidado personal, que le permitirán a tu negocio ofrecer variedad de productos para todos los gustos.',
    images: ['src/img/Marcas/Nevada1.jpg', 'src/img/Marcas/Nevada2.jpg' , 'src/img/Marcas/Nevada3.jpg'],
    tint: '#fbe3e8',
  },
  {
    id: 'skala',
    name: 'Skala',
    logo: 'src/img/Logos/SKALA.svg',
    category: 'Cuidado del cabello',
    description:
      'SKALA® es una marca para cuidar el cabello. La belleza vive y resiste en el amor, en el cuidado, en la naturaleza y en los pequeños detalles. Democratizar lo que es bello fue su mayor desafío; hoy es su diferencial y uno de sus mayores legados.',
    images: ['src/img/Marcas/Skala1.png', 'src/img/Marcas/Skala2.png', 'src/img/Marcas/Skala4.png' ],
    tint: '#f7e9f1',
  },
  {
    id: 'maxell',
    name: 'Maxell',
    logo: 'src/img/Logos/MAXELL.svg',
    category: 'Tecnología',
    description:
      'Maxell es una compañía japonesa fabricante de baterías desde 1962, que siempre ha buscado la mayor calidad en sus productos, la innovación y que sus productos sean más eficientes y amigables con el medio ambiente.',
    images: ['src/img/Marcas/Maxell.png', 'src/img/Marcas/Maxell2.png', 'src/img/Marcas/Maxell3.png'],
    events: ['src/img/eventoM.JPG', 'src/img/11IMPOHOGAR_MEGACON.png', 'src/img/EventoM3.JPG', 'src/img/Evento4M.JPG', 'src/img/0K2A3120.JPG'],
    tint: '#f3e6e6',
  },
  {
    id: 'argom',
    name: 'Argom Tech',
    logo: '/logos/argom.webp',
    category: 'Tecnología',
    description:
      'Argom Tech es una marca de tecnología con presencia en más de 40 países, que ofrece constante innovación en sus productos al mejor precio.',
    images: ['src/img/Marcas/ARGOM.png', 'src/img/Marcas/ARGOM2.png' , 'src/img/Marcas/ARGOM3.png'],
    tint: '#ece4f3',
  },
    {
    id: 'kiero',
    name: 'Kieró',
    logo: 'src/img/Logos/kieró.svg',
    category: 'Cuidado de la piel',
    description:
      'Kieró es una marca de cuidado de la piel con productos pensados para una rutina sencilla y efectiva: hidratación, protección y una piel con brillo natural todos los días.',
    images: ['src/img/Marcas/Kiero.jpg', 'src/img/Marcas/Kiero2.jpg', 'src/img/Marcas/Kiero3.jpg'],
    tint: '#eef3f8',
  },
  {
    id: 'eqqualberry',
    name: 'EQQUALBERRY',
    logo: 'src/img/Logos/EQQUALBERRY.svg',
    category: 'Cuidado de la piel',
    description:
      'EQQUALBERRY es una marca coreana de cuidado de la piel, vegana y libre de crueldad animal, inspirada en el poder de las frutas para lograr una piel sana, hidratada y luminosa.',
    images: ['src/img/Marcas/eqqual.jpg', 'src/img/Marcas/eqqual2.jpg', 'src/img/Marcas/eqqual3.jpg'],
    tint: '#f6e4ec',
  },
]

/* ─── Costa Rica ───────────────────────────────────────────────── */

export const COUNTRY_FACTS = [
  { value: 5, suffix: '%', title: 'de la biodiversidad', text: 'mundial se encuentra en Costa Rica' },
  { value: 47, suffix: '%', title: 'de la superficie', text: 'del país está cubierta por bosques' },
  { value: 200, suffix: '', title: 'volcanes', text: 'aproximadamente, 5 de ellos activos' },
  { value: 600, suffix: '', title: 'playas', text: 'aproximadamente en sus dos costas' },
]

export const MACRO_KPIS = [
  { value: 5153957, decimals: 0, prefix: '', suffix: '', label: 'Población', note: 'Dato 2021' },
  { value: 64.28, decimals: 2, prefix: '$', suffix: '', label: 'PIB 2021', note: 'en miles de millones' },
  { value: 1.7, decimals: 1, prefix: '', suffix: '%', label: 'Inflación', note: '2021' },
  { value: 7.6, decimals: 1, prefix: '', suffix: '%', label: 'Crecimiento', note: 'del PIB en 2021' },
]

/** Tasa de crecimiento económico anual (%). Fuente: Banco Central de Costa Rica. */
export const GDP_GROWTH = [
  { year: 2013, value: 2.5 },
  { year: 2014, value: 3.5 },
  { year: 2015, value: 3.7 },
  { year: 2016, value: 4.2 },
  { year: 2017, value: 4.2 },
  { year: 2018, value: 2.6 },
  { year: 2019, value: 2.4 },
  { year: 2020, value: -4.3 },
  { year: 2021, value: 7.6 },
]

/** PIB por habitante (USD). Fuente: Banco Mundial. */
export const GDP_PER_CAPITA = [
  { year: 2013, value: 10975.7 },
  { year: 2014, value: 11240.71 },
  { year: 2015, value: 11529.95 },
  { year: 2016, value: 11893.32 },
  { year: 2017, value: 12267.16 },
  { year: 2018, value: 12470.96 },
  { year: 2019, value: 12662.42 },
  { year: 2020, value: 12058 },
  { year: 2021, value: 12894.3 },
]

/* ─── Aliados financieros ──────────────────────────────────────── */

export const FINANCIAL_PARTNERS: Logo[] = [
  logo('Banco Nacional', 'banco-nacional'),
  logo('Banco Popular', 'banco-popular'),
  logo('Banco Promerica', 'promerica'),
  logo('BAC Credomatic', 'bac'),
  logo('Bank of America', 'bank-of-america'),
  logo('Terrabank', 'terrabank'),
  logo('St. Georges Bank', 'st-georges'),
]

export const BRANDS_COUNT =
  PERFUME_BRANDS.length + CO_DISTRIBUTED.length + CATEGORIES.reduce((n, c) => n + c.brands.length, 0)
