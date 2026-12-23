import { project } from '../../data/costaRicaMap'
import { PROVINCE_CENTER, PROVINCE_NAMES, totalsByProvince, type Store } from '../../data/stores'
import type { ProvinceId } from '../../data/costaRicaMap'

export interface MapMarker {
  key: string
  label: string
  province: ProvinceId
  count: number
  x: number
  y: number
}

/** Marcadores de una cadena, o el total por provincia si no hay cadena seleccionada */
export function buildMarkers(store: Store | null): MapMarker[] {
  if (store) {
    return store.locations.map((l, i) => {
      const [x, y] = project(l.lat, l.lng)
      return { key: `${store.id}-${i}`, label: l.name, province: l.province, count: l.count, x, y }
    })
  }

  const totals = totalsByProvince()
  return (Object.keys(totals) as ProvinceId[]).map((id) => {
    const [x, y] = project(...PROVINCE_CENTER[id])
    return { key: `total-${id}`, label: PROVINCE_NAMES[id], province: id, count: totals[id], x, y }
  })
}

/* Gran Área Metropolitana: zona donde se concentran los centros comerciales */
const [GAM_X, GAM_Y] = project(9.965, -84.075)
const GAM_SIZE = 210

export const GAM_BOUNDS = {
  x: GAM_X - GAM_SIZE / 2,
  y: GAM_Y - GAM_SIZE / 2.1,
  w: GAM_SIZE,
}

export const isInGam = (m: MapMarker) =>
  m.x > GAM_BOUNDS.x && m.x < GAM_BOUNDS.x + GAM_BOUNDS.w && m.y > GAM_BOUNDS.y && m.y < GAM_BOUNDS.y + GAM_BOUNDS.w
