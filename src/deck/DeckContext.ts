import { createContext, useContext, type ComponentType } from 'react'

export interface Slide {
  /** Se usa en la URL (#id) y en los enlaces del menú */
  id: string
  /** Texto que aparece al pasar el mouse por el botón "siguiente" */
  title: string
  /** Enlace del menú que se resalta en esta diapositiva */
  nav?: string
  /** Fondo oscuro arriba: el menú se ve transparente con logo blanco */
  dark?: boolean
  Component: ComponentType
}

export interface DeckState {
  slides: Slide[]
  index: number
  slide: Slide
  /** true cuando se bajó dentro de la diapositiva actual */
  scrolled: boolean
  go: (target: string | number) => void
  next: () => void
  prev: () => void
}

export const DeckContext = createContext<DeckState | null>(null)

export function useDeck() {
  const deck = useContext(DeckContext)
  if (!deck) throw new Error('useDeck debe usarse dentro de <Deck>')
  return deck
}