import { t } from '../../i18n'
import { ArrowUp } from 'lucide-react'
import { motion } from 'motion/react'
import { AccentDots } from '../ui/AccentDots'
import { BackgroundRings } from '../ui/BackgroundRings'
import { Logo } from '../ui/Logo'

const YEAR = new Date().getFullYear()
const ease = [0.22, 1, 0.36, 1] as const

/** Redes sociales de Grupo ImpoHogar */
const SOCIALS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/grupoimpohogar/?hl=es',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/grupoimpohogar/?locale=es_LA',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
        <path d="M9.1 23.7v-8H6.6V12h2.5v-1.6c0-4.1 1.8-6 5.9-6 .4 0 1 0 1.5.1.4 0 .8.1 1.1.2V8h-1.4c-.7 0-1.3.1-1.7.3-.3.1-.5.4-.7.6-.3.4-.4 1-.4 1.8V12h3.9l-.4 2.1-.3 1.6h-3.2V24C19.4 23.2 24 18.2 24 12 24 5.4 18.6 0 12 0S0 5.4 0 12c0 5.6 3.9 10.4 9.1 11.7Z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@grupo.impohogar',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
        <path d="M12.5 0h3.9c.1 1.5.6 3.1 1.8 4.2 1.1 1.1 2.7 1.6 4.2 1.8V10c-1.4 0-2.9-.4-4.2-1-.6-.3-1.1-.6-1.6-.9v8.7c-.1 1.4-.5 2.8-1.3 3.9-1.3 1.9-3.6 3.2-5.9 3.2-1.4.1-2.9-.3-4.1-1-2-1.2-3.4-3.4-3.7-5.7v-1.5c.2-1.9 1.1-3.7 2.6-5 1.7-1.4 4-2.1 6.2-1.7v4.4c-1-.3-2.2-.2-3 .4-.6.4-1.1 1-1.4 1.7-.2.5-.1 1.1-.1 1.6.2 1.6 1.8 3 3.5 2.9 1.1 0 2.2-.7 2.8-1.6.2-.3.4-.7.4-1.1.1-1.8.1-3.6.1-5.4V0Z" />
      </svg>
    ),
  },
]

export function Footer() {
  return (
    <footer className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-azul text-blanco">
      {/* La forma de fondo queda completa dentro de la pantalla, sin cortes */}
      <BackgroundRings position="top-1/2 -left-40 w-[min(80vh,640px)] -translate-y-1/2" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-24 pb-10 sm:px-8">
        <h2 className="flex justify-center text-6xl uppercase sm:text-8xl lg:text-9xl" aria-label="Gracias">
          {t('Gracias').split('').map((letter, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="inline-block"
              initial={{ opacity: 0, y: -120, rotate: -25 }}
              animate={{ opacity: 1, y: [-120, 0, -10, 0], rotate: 0 }}
              transition={{ duration: 1.1, delay: 0.2 + i * 0.09, ease }}
            >
              {/* Después de caer, las letras hacen una ola suave sin parar */}
              <motion.span
                className="inline-block"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 1.6 + i * 0.12 }}
              >
                {letter}
              </motion.span>
            </motion.span>
          ))}
        </h2>
        <motion.span
          aria-hidden
          className="mx-auto mt-4 block h-1.5 w-40 origin-left rounded-full bg-naranja sm:w-64"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1, ease }}
        />
        <motion.p
          className="mt-6 text-center text-lg font-light text-blanco/80"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
        >
          ¡Aliados de tu crecimiento!
        </motion.p>
        <AccentDots className="mt-8 justify-center" />

        <div className="mt-16 flex flex-col items-center justify-between gap-8 border-t border-blanco/15 pt-10 md:flex-row">
          <Logo variant="white" className="h-10 w-auto" />

          <ul className="flex gap-4">
            {SOCIALS.map((social, i) => (
              <motion.li
                key={social.name}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 1.4 + i * 0.12 }}
              >
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="group flex items-center gap-2 rounded-full bg-blanco/10 px-4 py-2.5 text-sm font-semibold ring-1 ring-blanco/20 transition hover:-translate-y-1 hover:bg-blanco hover:text-azul"
                >
                  {social.icon}
                  <span className="hidden sm:inline">{social.name}</span>
                </a>
              </motion.li>
            ))}
          </ul>

          <a
            href="#inicio"
            aria-label="Volver al inicio"
            className="grid size-11 place-items-center rounded-full bg-celeste transition-transform hover:-translate-y-1"
          >
            <ArrowUp className="size-5" />
          </a>
        </div>
        <p className="mt-8 text-center text-xs font-light text-blanco/60">© {YEAR} Grupo ImpoHogar · Costa Rica</p>
      </div>
    </footer>
  )
}
