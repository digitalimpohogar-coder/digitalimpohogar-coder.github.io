import { motion } from 'motion/react'
import { STORES, storeTotal, TOTAL_SALES_POINTS, type Store } from '../../data/stores'

interface StoreSelectorProps {
  selected: Store | null
  onSelect: (store: Store | null) => void
}

const OPTIONS = [
  { id: 'all', name: 'Todas', total: TOTAL_SALES_POINTS, store: null },
  ...STORES.map((s) => ({
    id: s.id,
    name: s.id === 'otros' ? 'Otras cadenas' : s.name,
    total: storeTotal(s),
    store: s,
  })),
]

export function StoreSelector({ selected, onSelect }: StoreSelectorProps) {
  const current = selected?.id ?? 'all'

  return (
    <div
      role="tablist"
      aria-label="Cadenas de tiendas"
      className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {OPTIONS.map((o) => {
        const active = o.id === current
        return (
          <button
            key={o.id}
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(o.store)}
            className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
              active ? 'text-blanco' : 'bg-blanco text-azul ring-1 ring-gris hover:ring-celeste'
            }`}
          >
            {active && (
              <motion.span
                layoutId="store-chip"
                className="absolute inset-0 rounded-full bg-celeste shadow-lg shadow-celeste/30"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{o.name}</span>
            <span
              className={`relative rounded-full px-2 py-0.5 text-[11px] font-black ${
                active ? 'bg-blanco/25' : 'bg-gris-blanco text-negro/60'
              }`}
            >
              {o.total}
            </span>
          </button>
        )
      })}
    </div>
  )
}
