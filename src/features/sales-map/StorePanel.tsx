import { AnimatePresence, motion } from 'motion/react'
import { Counter } from '../../components/ui/Counter'
import { PROVINCE_NAMES, storeTotal, TOTAL_SALES_POINTS, type Store } from '../../data/stores'
import { buildMarkers } from './markers'

interface StorePanelProps {
  store: Store | null
  hovered: string | null
  onHover: (key: string | null) => void
}

/** Detalle de la cadena seleccionada: foto, total y lista de ubicaciones */
export function StorePanel({ store, hovered, onHover }: StorePanelProps) {
  const markers = buildMarkers(store).sort((a, b) => b.count - a.count)
  const total = store ? storeTotal(store) : TOTAL_SALES_POINTS
  const max = Math.max(...markers.map((m) => m.count))

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={store?.id ?? 'all'}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.3 }}
        className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-blanco shadow-xl shadow-azul/10"
      >
        <div className="relative h-44 shrink-0 overflow-hidden">
          <img
            src={store?.image ?? 'src/img/0K2A3390.JPG'}
            alt={store ? `Tienda ${store.name}` : 'Punto de venta con productos ImpoHogar'}
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-azul via-azul/30 to-transparent" />
          <div className="absolute right-5 bottom-4 left-5 flex items-end justify-between gap-4 text-blanco">
            <h3 className="text-2xl leading-tight uppercase">{store?.name ?? 'Todas las cadenas'}</h3>
            <p className="text-right leading-none">
              <Counter value={total} duration={1} className="block text-4xl font-black" />
              <span className="text-xs font-light">puntos de venta</span>
            </p>
          </div>
        </div>

        <ul className="no-scrollbar max-h-80 flex-1 space-y-1 overflow-y-auto p-4">
          {markers.map((m, i) => (
            <motion.li
              key={m.key}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.03 }}
              onMouseEnter={() => onHover(m.key)}
              onMouseLeave={() => onHover(null)}
              className={`rounded-xl px-3 py-2.5 transition-colors ${hovered === m.key ? 'bg-celeste/10' : ''}`}
            >
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-semibold text-azul">
                  {m.label}
                  {m.label !== PROVINCE_NAMES[m.province] && (
                    <span className="ml-1.5 font-light text-negro/50">{PROVINCE_NAMES[m.province]}</span>
                  )}
                </span>
                <span className="font-black text-negro">{m.count}</span>
              </div>
              {max > 1 && (
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gris-blanco">
                  <motion.div
                    className="h-full rounded-full bg-celeste"
                    initial={{ width: 0 }}
                    animate={{ width: `${(m.count / max) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.03, ease: 'easeOut' }}
                  />
                </div>
              )}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </AnimatePresence>
  )
}
