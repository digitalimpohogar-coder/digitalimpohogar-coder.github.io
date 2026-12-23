import { motion } from 'motion/react'
import type { Lang } from '../../i18n'
import { BackgroundRings } from '../ui/BackgroundRings'
import { Logo } from '../ui/Logo'
import { Waves } from '../ui/Waves'

const ease = [0.22, 1, 0.36, 1] as const

const OPTIONS: { lang: Lang; code: string; label: string; hint: string }[] = [
  { lang: 'es', code: 'ES', label: 'Español', hint: 'Ver el sitio en español' },
  { lang: 'en', code: 'EN', label: 'English', hint: 'View the site in English' },
]

/** Pantalla azul de bienvenida: logo animado y elección de idioma */
export function Splash({ onChoose }: { onChoose: (lang: Lang) => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-azul px-6 text-blanco"
      exit={{ y: '-100%', transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1] } }}
    >
      <BackgroundRings position="top-1/2 -left-40 w-[min(85vh,700px)] -translate-y-1/2" />
      <div aria-hidden className="absolute -right-40 -bottom-40 size-[480px] rounded-full bg-celeste/25 blur-3xl" />

      {/* Logo: entra con un leve rebote y un brillo que lo cruza */}
      <motion.div
        className="relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.6, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease }}
      >
        <Logo variant="white" className="h-20 w-auto sm:h-28" />
        <motion.span
          aria-hidden
          className="absolute inset-y-0 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-blanco/50 to-transparent"
          initial={{ x: '-150%' }}
          animate={{ x: '400%' }}
          transition={{ duration: 1.4, delay: 1, repeat: Infinity, repeatDelay: 2.5 }}
        />
      </motion.div>

      <motion.p
        className="relative mt-6 text-center text-sm font-light tracking-[0.35em] text-blanco/80 uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        Elija su idioma · Choose your language
      </motion.p>

      <div className="relative mt-10 flex flex-col gap-4 sm:flex-row sm:gap-6">
        {OPTIONS.map((option, i) => (
          <motion.button
            key={option.lang}
            type="button"
            onClick={() => onChoose(option.lang)}
            className="group flex w-64 items-center gap-4 rounded-3xl bg-blanco/10 p-4 text-left ring-1 ring-blanco/25 backdrop-blur transition-colors hover:bg-blanco hover:text-azul"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1 + i * 0.15, ease }}
            whileHover={{ scale: 1.06, rotate: i === 0 ? -2 : 2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-celeste text-lg font-black text-blanco shadow-lg shadow-negro/20 transition-transform duration-300 group-hover:rotate-12">
              {option.code}
            </span>
            <span>
              <span className="block text-xl font-black">{option.label}</span>
              <span className="block text-xs font-light opacity-75">{option.hint}</span>
            </span>
          </motion.button>
        ))}
      </div>

      <Waves />
    </motion.div>
  )
}
