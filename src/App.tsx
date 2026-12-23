import { MotionConfig } from 'motion/react'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { Deck } from './deck/Deck'
import { DeckButton } from './deck/DeckButton'
import type { Slide } from './deck/DeckContext'
import { About } from './sections/About'
import { Brands } from './sections/Brands'
import { CostaRica } from './sections/CostaRica'
import { Facilities } from './sections/Facilities'
import { Financial } from './sections/Financial'
import { Hero } from './sections/Hero'
import { Partners } from './sections/Partners'
import { Perfumery } from './sections/Perfumery'
import { SalesPoints } from './sections/SalesPoints'
import { Strengths } from './sections/Strengths'

/** Orden de las diapositivas. Para mover o quitar una, edite esta lista. */
const SLIDES: Slide[] = [
  { id: 'inicio', title: 'Inicio', dark: true, Component: Hero },
  { id: 'nosotros', title: 'Nosotros', nav: 'nosotros', Component: About },
  { id: 'fortalezas', title: 'Fortalezas y valores', nav: 'nosotros', Component: Strengths },
  { id: 'instalaciones', title: 'Instalaciones', nav: 'nosotros', Component: Facilities },
  { id: 'socios', title: 'Socios comerciales', nav: 'socios', Component: Partners },
  { id: 'perfumeria', title: 'Perfumería', nav: 'socios', dark: true, Component: Perfumery },
  { id: 'marcas', title: 'Nuestras marcas', nav: 'marcas', Component: Brands },
  { id: 'puntos-de-venta', title: 'Puntos de venta', nav: 'puntos-de-venta', dark: true, Component: SalesPoints },
  { id: 'costa-rica', title: 'Costa Rica', nav: 'costa-rica', dark: true, Component: CostaRica },
  { id: 'aliados', title: 'Aliados financieros', nav: 'aliados', Component: Financial },
  { id: 'gracias', title: 'Gracias', dark: true, Component: Closing },
]

/** El pie de página como última diapositiva, centrado en pantalla */
function Closing() {
  return (
    <div className="grid min-h-full content-center bg-azul">
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Deck slides={SLIDES}>
        <Navbar />
        <DeckButton />
      </Deck>
    </MotionConfig>
  )
}