import { ArrowRight, ChevronLeft, RotateCcw } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useDeck } from './DeckContext'

const RADIUS = 34
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/** Botón de la esquina: avanza, retrocede y muestra el progreso */
export function DeckButton() {
  const { slides, index, next, prev, go } = useDeck()
  const isFirst = index === 0
  const isLast = index === slides.length - 1
  const label = isLast ? 'Volver al inicio' : `Siguiente: ${slides[index + 1].title}`

  return (
    <div className="fixed right-4 bottom-4 z-50 flex items-center gap-3 sm:right-8 sm:bottom-8">
      <AnimatePresence>
        {!isFirst && (
          <motion.button
            type="button"
            onClick={prev}
            aria-label="Diapositiva anterior"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.9 }}
            className="grid size-12 place-items-center rounded-full bg-blanco/90 text-azul shadow-lg ring-1 ring-gris backdrop-blur"
          >
            <ChevronLeft className="size-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={isLast ? () => go(0) : next}
        aria-label={label}
        whileHover="hover"
        whileTap={{ scale: 0.92 }}
        className="relative grid size-[76px] place-items-center"
      >
        <motion.span
          variants={{ hover: { opacity: 1, x: 0 } }}
          initial={{ opacity: 0, x: 10 }}
          className="pointer-events-none absolute right-full mr-3 hidden rounded-full bg-azul px-4 py-2 text-xs font-semibold whitespace-nowrap text-blanco shadow-lg sm:block"
        >
          {label}
        </motion.span>

        <svg viewBox="0 0 76 76" className="absolute inset-0 -rotate-90">
          <circle cx="38" cy="38" r={RADIUS} fill="none" stroke="#CAD5DF" strokeOpacity={0.6} strokeWidth="3" />
          <motion.circle
            cx="38"
            cy="38"
            r={RADIUS}
            fill="none"
            stroke="#FF8A65"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            animate={{ strokeDashoffset: CIRCUMFERENCE * (1 - (index + 1) / slides.length) }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </svg>

        {isFirst && <span className="absolute inset-2 animate-ping rounded-full bg-celeste/40" />}

        <motion.span
          variants={{ hover: { scale: 1.06 } }}
          className="relative grid size-14 place-items-center rounded-full bg-celeste text-blanco shadow-xl shadow-celeste/40"
        >
          {isLast ? (
            <RotateCcw className="size-6" />
          ) : (
            <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
              <ArrowRight className="size-6" />
            </motion.span>
          )}
        </motion.span>

        <span className="absolute -top-6 rounded-full bg-blanco/90 px-2.5 py-0.5 text-[11px] font-semibold tracking-widest whitespace-nowrap text-azul tabular-nums shadow-sm">
          {String(index + 1).padStart(2, '0')} / {slides.length}
        </span>
      </motion.button>
    </div>
  )
}
