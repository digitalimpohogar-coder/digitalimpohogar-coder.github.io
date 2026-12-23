import type { ProvinceId } from './costaRicaMap'

/**
 * Puntos de venta por cadena de tiendas.
 *
 * Cada ubicación es un marcador en el mapa:
 *  - Si la presentación solo indica la cantidad por provincia, se usa `atProvince()`
 *    y el marcador se coloca en el centro de la provincia con el número de tiendas.
 *  - Si indica el centro comercial o la localidad, se usa `at()` con coordenadas
 *    aproximadas (lat, lng). Puede ajustarlas con Google Maps: clic derecho → copiar coordenadas.
 */

export interface StoreLocation {
  name: string
  province: ProvinceId
  lat: number
  lng: number
  count: number
}

export interface Store {
  id: string
  name: string
  image: string
  locations: StoreLocation[]
}

export const PROVINCE_NAMES: Record<ProvinceId, string> = {
  'san-jose': 'San José',
  alajuela: 'Alajuela',
  heredia: 'Heredia',
  cartago: 'Cartago',
  guanacaste: 'Guanacaste',
  puntarenas: 'Puntarenas',
  limon: 'Limón',
}

/** Punto central (visual) de cada provincia para los marcadores con totales */
export const PROVINCE_CENTER: Record<ProvinceId, [number, number]> = {
  guanacaste: [10.48, -85.42],
  alajuela: [10.42, -84.55],
  heredia: [10.4, -84.03],
  'san-jose': [9.6, -84.0],
  cartago: [9.76, -83.62],
  limon: [10.0, -83.3],
  puntarenas: [8.98, -83.38],
}

const atProvince = (province: ProvinceId, count: number): StoreLocation => {
  const [lat, lng] = PROVINCE_CENTER[province]
  return { name: PROVINCE_NAMES[province], province, lat, lng, count }
}

const at = (name: string, province: ProvinceId, lat: number, lng: number, count = 1): StoreLocation => ({
  name,
  province,
  lat,
  lng,
  count,
})

/* Lugares que se repiten entre cadenas */
const CITY_MALL = (name = 'City Mall') => at(name, 'alajuela', 10.0035, -84.2093)
const MULTIPLAZA_ESCAZU = () => at('Multiplaza Escazú', 'san-jose', 9.9446, -84.15)
const MULTIPLAZA_ESTE = (name = 'Multiplaza Curridabat') => at(name, 'san-jose', 9.923, -84.049)
const PASEO_METROPOLI = () => at('Paseo Metrópoli', 'cartago', 9.8726, -83.94)

export const STORES: Store[] = [
  {
    id: 'ekono',
    name: 'Ekono',
    image: 'src/img/tienda-ekono.webp',
    locations: [
      atProvince('san-jose', 16),
      atProvince('alajuela', 8),
      atProvince('cartago', 5),
      atProvince('guanacaste', 4),
      atProvince('puntarenas', 3),
      atProvince('limon', 3),
      atProvince('heredia', 2),
    ],
  },
  {
    id: 'mundo-magico',
    name: 'Mundo Mágico',
    image: 'src/img/tienda-mundo-magico.webp',
    locations: [
      atProvince('san-jose', 7),
      atProvince('alajuela', 7),
      atProvince('guanacaste', 4),
      atProvince('limon', 4),
      atProvince('cartago', 3),
      atProvince('puntarenas', 3),
      atProvince('heredia', 2),
    ],
  },
  {
    id: 'el-rey',
    name: 'El Rey',
    image: 'src/img/tienda-el-rey.webp',
    locations: [
      atProvince('alajuela', 6),
      atProvince('san-jose', 4),
      atProvince('puntarenas', 3),
      atProvince('guanacaste', 3),
      atProvince('heredia', 2),
      atProvince('cartago', 1),
      atProvince('limon', 1),
    ],
  },
  {
    id: 'perfumania',
    name: 'Perfumania',
    image: 'src/img/tienda-perfumania.webp',
    locations: [
      atProvince('san-jose', 7),
      atProvince('alajuela', 3),
      atProvince('cartago', 1),
      atProvince('guanacaste', 1),
      atProvince('puntarenas', 1),
      atProvince('limon', 1),
      // "Frontera: 2 tiendas" — ubicado en Paso Canoas (confirmar)
      at('Zona fronteriza (Paso Canoas)', 'puntarenas', 8.532, -82.838, 2),
    ],
  },
  {
    id: 'decavisa',
    name: 'Decavisa',
    image: 'src/img/tienda-decavisa.webp',
    locations: [
      atProvince('guanacaste', 4),
      atProvince('san-jose', 3),
      atProvince('alajuela', 3),
      atProvince('limon', 2),
      atProvince('puntarenas', 1),
    ],
  },
  {
    id: 'aliss',
    name: 'Aliss',
    image: 'src/img/tienda-aliss.webp',
    locations: [
      at('Curridabat', 'san-jose', 9.912, -84.035),
      at('Real Cariari', 'heredia', 9.976, -84.156),
      at('Escazú', 'san-jose', 9.919, -84.14),
      at('Guápiles', 'limon', 10.215, -83.784),
      PASEO_METROPOLI(),
      CITY_MALL(),
      at('Terramall', 'cartago', 9.905, -84.007),
      at('Tres Ríos', 'cartago', 9.907, -83.987),
      at('San Ramón', 'alajuela', 10.087, -84.47),
      at('Avenida Central', 'san-jose', 9.933, -84.079),
      at('Desamparados', 'san-jose', 9.899, -84.063),
      at('Paseo de las Flores', 'heredia', 9.985, -84.13),
    ],
  },
  {
    id: 'universal',
    name: 'Universal',
    image: 'src/img/tienda-universal.webp',
    locations: [
      CITY_MALL(),
      at('Liberia', 'guanacaste', 10.6346, -85.4377),
      MULTIPLAZA_ESCAZU(),
      PASEO_METROPOLI(),
      at('Escazú Village', 'san-jose', 9.9275, -84.141),
      at('Lincoln Plaza', 'san-jose', 9.9598, -84.052),
      at('Oxígeno', 'heredia', 9.9935, -84.1355),
      at('Plaza Bratsi', 'heredia', 9.9925, -84.124),
      at('Expreso', 'san-jose', 9.935, -84.083),
      at('Mall Multicentro', 'san-jose', 9.899, -84.07),
      MULTIPLAZA_ESTE(),
    ],
  },
  {
    id: 'punto-favorito',
    name: 'Punto Favorito',
    image: 'src/img/tienda-punto-favorito.webp',
    locations: [
      atProvince('san-jose', 6),
      at('Desamparados', 'san-jose', 9.899, -84.063),
      atProvince('alajuela', 1),
      atProvince('cartago', 1),
      atProvince('heredia', 1),
    ],
  },
  {
    id: 'moi',
    name: 'MOI',
    image: 'src/img/tienda-moi.webp',
    locations: [
      atProvince('san-jose', 5),
      atProvince('alajuela', 1),
      atProvince('cartago', 1),
      atProvince('heredia', 1),
    ],
  },
  {
    id: 'siman',
    name: 'Siman',
    image: 'src/img/tienda-siman.webp',
    locations: [
      MULTIPLAZA_ESTE('Multiplaza del Este, Curridabat'),
      CITY_MALL('Alajuela City Mall'),
      MULTIPLAZA_ESCAZU(),
    ],
  },
  {
    id: 'otros',
    name: 'Shoppers, Chayfer y Jerusalem',
    image: 'src/img/tienda-shoppers.webp',
    locations: [
      at('Shoppers · Zapote', 'san-jose', 9.921, -84.059),
      at('Jerusalem · San José', 'san-jose', 9.9333, -84.0833),
      at('Chayfer · Heredia', 'heredia', 9.9986, -84.117),
    ],
  },
]

export const storeTotal = (store: Store) => store.locations.reduce((sum, l) => sum + l.count, 0)

export const TOTAL_SALES_POINTS = STORES.reduce((sum, s) => sum + storeTotal(s), 0)

/** Tiendas por provincia sumando todas las cadenas */
export function totalsByProvince(stores: Store[] = STORES) {
  const totals = Object.fromEntries(Object.keys(PROVINCE_NAMES).map((id) => [id, 0])) as Record<ProvinceId, number>
  for (const store of stores) for (const l of store.locations) totals[l.province] += l.count
  return totals
}
