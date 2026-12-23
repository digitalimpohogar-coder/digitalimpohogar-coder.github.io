import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { DeckContext, type DeckState, type Slide } from './DeckContext'

interface DeckProps {
  slides: Slide[]
  /** Elementos fijos encima de las diapositivas (menú y botón) */
  children?: ReactNode
}

const startIndex = (slides: Slide[]) =>
  Math.max(
    0,
    slides.findIndex((s) => `#${s.id}` === window.location.hash),
  )

/** Muestra el sitio como presentación: una diapositiva a la vez */
export function Deck({ slides, children }: DeckProps) {
  const [[index, direction], setPosition] = useState(() => [startIndex(slides), 1])
  const [scrolled, setScrolled] = useState(false)
  const touch = useRef<{ x: number; y: number } | null>(null)

  const go = useCallback(
    (target: string | number) => {
      const next = typeof target === 'number' ? target : slides.findIndex((s) => s.id === target || s.nav === target)
      if (next < 0 || next >= slides.length) return
      setScrolled(false)
      setPosition(([current]) => [next, next >= current ? 1 : -1])
    },
    [slides],
  )

  const deck = useMemo<DeckState>(
    () => ({
      slides,
      index,
      slide: slides[index],
      scrolled,
      go,
      next: () => go(Math.min(index + 1, slides.length - 1)),
      prev: () => go(Math.max(index - 1, 0)),
    }),
    [slides, index, scrolled, go],
  )

  // La URL muestra la diapositiva actual (#id)
  useEffect(() => {
    window.history.replaceState(null, '', `#${slides[index].id}`)
  }, [slides, index])

  // Teclado y enlaces internos (<a href="#marcas">) cambian de diapositiva
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') deck.next()
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') deck.prev()
      else return
      e.preventDefault()
    }
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      e.preventDefault()
      go(link.hash.slice(1))
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [deck, go])

  // Deslizar con el dedo en el celular
  const onPointerDown = (e: PointerEvent) => {
    const inScroller = (e.target as HTMLElement).closest('.overflow-x-auto, [role="tablist"]')
    touch.current = e.pointerType === 'touch' && !inScroller ? { x: e.clientX, y: e.clientY } : null
  }
  const onPointerUp = (e: PointerEvent) => {
    if (!touch.current) return
    const dx = e.clientX - touch.current.x
    const dy = e.clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) deck.next()
      else deck.prev()
    }
  }

  const { Component, id, title } = slides[index]

  return (
    <DeckContext.Provider value={deck}>
      <main className="fixed inset-0 overflow-hidden bg-azul" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={id}
            custom={direction}
            variants={{
              enter: (d: number) => ({ x: `${d * 100}%` }),
              center: { x: 0, opacity: 1, scale: 1 },
              exit: (d: number) => ({ x: `${d * -25}%`, opacity: 0.4, scale: 0.96 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
            onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 40)}
            className="absolute inset-0 overflow-x-hidden overflow-y-auto bg-gris-blanco shadow-[-30px_0_60px_-20px_rgba(15,15,14,0.35)]"
            aria-label={`Diapositiva ${index + 1} de ${slides.length}: ${title}`}
          >
            <Component />
          </motion.div>
        </AnimatePresence>
      </main>
      {children}
    </DeckContext.Provider>
  )
}