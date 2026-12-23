import { Maximize2, Minimize2 } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { MAP_HEIGHT, MAP_WIDTH, PROVINCES, type ProvinceId } from '../../data/costaRicaMap'
import { useElementWidth } from '../../hooks/useElementWidth'
import { PROVINCE_NAMES, totalsByProvince, type Store } from '../../data/stores'
import { buildMarkers, GAM_BOUNDS, isInGam, type MapMarker } from './markers'

interface SalesMapProps {
  store: Store | null
  hovered: string | null
  onHover: (key: string | null) => void
}

const ASPECT = MAP_HEIGHT / MAP_WIDTH
const TRANSITION = { duration: 0.9, ease: [0.65, 0, 0.35, 1] as const }
/** Tamaño de los pines en px de pantalla por unidad de dibujo (constante en cualquier pantalla y zoom) */
const PIN_SIZE = 0.6

export function SalesMap({ store, hovered, onHover }: SalesMapProps) {
  const storeKey = store?.id ?? 'all'
  const [zoomedFor, setZoomedFor] = useState<string | null>(null)
  const [hoveredProvince, setHoveredProvince] = useState<ProvinceId | null>(null)
  const [containerRef, containerWidth] = useElementWidth<HTMLDivElement>()

  const markers = useMemo(() => buildMarkers(store), [store])
  const totals = useMemo(() => totalsByProvince(store ? [store] : undefined), [store])

  const canZoom = markers.filter(isInGam).length >= 3
  const zoomed = canZoom && zoomedFor === storeKey
  const view = zoomed
    ? { x: GAM_BOUNDS.x, y: GAM_BOUNDS.y, w: GAM_BOUNDS.w, h: GAM_BOUNDS.w * ASPECT }
    : { x: 0, y: 0, w: MAP_WIDTH, h: MAP_HEIGHT }
  const scale = containerWidth ? (view.w / containerWidth) * PIN_SIZE : 1

  const tooltip = describeHover(markers, hovered, hoveredProvince, totals)
  const toPercent = (x: number, y: number) => ({
    left: `${((x - view.x) / view.w) * 100}%`,
    top: `${((y - view.y) / view.h) * 100}%`,
  })

  return (
    <div ref={containerRef} className="relative">
      <motion.svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        animate={{ viewBox: `${view.x} ${view.y} ${view.w} ${view.h}` }}
        transition={TRANSITION}
        className="block h-auto w-full overflow-visible"
        role="img"
        aria-label={`Mapa de Costa Rica con los puntos de venta${store ? ` de ${store.name}` : ''}`}
        onMouseLeave={() => setHoveredProvince(null)}
      >
        {PROVINCES.map((p) => {
          const active = totals[p.id] > 0
          const highlight = hoveredProvince === p.id || markers.some((m) => m.key === hovered && m.province === p.id)
          return (
            <g key={p.id}>
              <motion.path
                d={p.dots}
                fill="none"
                strokeLinecap="round"
                initial={false}
                animate={{
                  stroke: highlight ? '#0C98D5' : '#FFFFFF',
                  strokeOpacity: active ? 0.95 : 0.18,
                  strokeWidth: zoomed ? 2.2 : 5.5,
                }}
                transition={TRANSITION}
              />
              <path
                d={p.outline}
                fill="transparent"
                stroke="#FFFFFF"
                strokeOpacity={zoomed ? 0.35 : 0}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
                onMouseEnter={() => setHoveredProvince(p.id)}
              />
            </g>
          )
        })}

        <AnimatePresence>
          {markers.map((m, i) => (
            <Marker
              key={m.key}
              marker={m}
              index={i}
              scale={scale}
              aggregate={!store}
              active={hovered === m.key}
              onHover={onHover}
            />
          ))}
        </AnimatePresence>
      </motion.svg>

      <AnimatePresence>
        {tooltip && (
          <motion.div
            key={tooltip.key}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+3rem)] rounded-xl bg-blanco px-4 py-2.5 text-center whitespace-nowrap shadow-xl"
            style={toPercent(tooltip.x, tooltip.y)}
          >
            <p className="text-sm font-black text-azul">{tooltip.title}</p>
            <p className="text-xs text-negro/70">{tooltip.text}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {canZoom && (
        <button
          type="button"
          onClick={() => setZoomedFor(zoomed ? null : storeKey)}
          className="absolute top-0 right-0 inline-flex items-center gap-2 rounded-full bg-blanco/15 px-4 py-2 text-xs font-semibold text-blanco backdrop-blur transition hover:bg-blanco hover:text-azul"
        >
          {zoomed ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
          {zoomed ? 'Ver todo el país' : 'Ampliar Gran Área Metropolitana'}
        </button>
      )}
    </div>
  )
}

interface MarkerProps {
  marker: MapMarker
  index: number
  scale: number
  aggregate: boolean
  active: boolean
  onHover: (key: string | null) => void
}

/** Pin animado. Se dibuja en tamaño fijo aunque el mapa haga zoom */
function Marker({ marker, index, scale, aggregate, active, onHover }: MarkerProps) {
  const showCount = aggregate || marker.count > 1
  const r = aggregate ? 16 + Math.sqrt(marker.count) * 2.6 : 15

  return (
    <g
      style={{
        transform: `translate(${marker.x}px, ${marker.y}px) scale(${scale})`,
        transition: `transform ${TRANSITION.duration}s cubic-bezier(0.65, 0, 0.35, 1)`,
      }}
      onMouseEnter={() => onHover(marker.key)}
      onMouseLeave={() => onHover(null)}
      className="cursor-pointer"
    >
      <motion.g
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0, scale: active ? 1.25 : 1 }}
        exit={{ opacity: 0, scale: 0.4, transition: { duration: 0.2 } }}
        transition={{ type: 'spring', stiffness: 320, damping: 18, delay: index * 0.045 }}
      >
        {aggregate ? (
          <>
            <circle r={r + 8} fill="#0C98D5" opacity={0.25}>
              <animate attributeName="r" values={`${r};${r + 14};${r}`} dur="3s" repeatCount="indefinite" />
            </circle>
            <circle r={r} fill="#0C98D5" stroke="#FFFFFF" strokeWidth={3} />
            <text textAnchor="middle" dy="0.35em" className="fill-blanco text-[15px] font-black">
              {marker.count}
            </text>
          </>
        ) : (
          <>
            <ellipse rx={6} ry={2.5} fill="#0F0F0E" opacity={0.3} />
            <path
              d={`M0 0C-5 -9 -${r} -${r + 4} -${r} -${r * 2}A${r} ${r} 0 1 1 ${r} -${r * 2}C${r} -${r + 4} 5 -9 0 0Z`}
              fill="#FF8A65"
              stroke="#FFFFFF"
              strokeWidth={2}
            />
            <circle cy={-r * 2} r={showCount ? r - 4 : 5} fill="#FFFFFF" />
            {showCount && (
              <text y={-r * 2} textAnchor="middle" dy="0.36em" className="fill-azul text-[13px] font-black">
                {marker.count}
              </text>
            )}
          </>
        )}
      </motion.g>
    </g>
  )
}

function describeHover(
  markers: MapMarker[],
  hovered: string | null,
  province: ProvinceId | null,
  totals: Record<ProvinceId, number>,
) {
  const marker = markers.find((m) => m.key === hovered)
  if (marker) {
    const plural = marker.count === 1 ? 'punto de venta' : 'puntos de venta'
    const where = marker.label === PROVINCE_NAMES[marker.province] ? '' : ` · ${PROVINCE_NAMES[marker.province]}`
    return { key: marker.key, x: marker.x, y: marker.y, title: marker.label, text: `${marker.count} ${plural}${where}` }
  }
  if (province) {
    const shape = markers.find((m) => m.province === province)
    if (!shape) return null
    const n = totals[province]
    return {
      key: province,
      x: shape.x,
      y: shape.y,
      title: PROVINCE_NAMES[province],
      text: `${n} ${n === 1 ? 'punto de venta' : 'puntos de venta'}`,
    }
  }
  return null
}
