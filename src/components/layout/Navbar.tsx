import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { NAV_LINKS } from '../../data/content'
import { useDeck } from '../../deck/DeckContext'
import { Logo } from '../ui/Logo'

export function Navbar() {
  const { slide, index, slides, scrolled } = useDeck()
  const [open, setOpen] = useState(false)
  const active = slide.nav

  const solid = !slide.dark || scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'bg-blanco/90 shadow-[0_8px_30px_-12px_rgba(26,68,136,0.25)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" aria-label="Ir al inicio" onClick={() => setOpen(false)}>
          <Logo variant={solid ? 'color' : 'white'} className="h-9 w-auto sm:h-10" />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  solid ? 'text-azul hover:text-celeste' : 'text-blanco/90 hover:text-blanco'
                }`}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className={`absolute inset-0 -z-10 rounded-full ${solid ? 'bg-celeste/12' : 'bg-blanco/15'}`}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className={`rounded-full p-2 lg:hidden ${solid ? 'text-azul' : 'text-blanco'}`}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-gris/60 px-5 lg:hidden"
          >
            {NAV_LINKS.map(({ id, label }, i) => (
              <motion.li
                key={id}
                initial={{ x: -16, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.05 * i }}
              >
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block py-3.5 text-base font-semibold ${active === id ? 'text-celeste' : 'text-azul'}`}
                >
                  {label}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <motion.div
        className="h-0.5 origin-left bg-celeste"
        animate={{ scaleX: (index + 1) / slides.length }}
        transition={{ duration: 0.6 }}
      />
    </header>
  )
}
