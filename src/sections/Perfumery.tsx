import { t } from '../i18n'
import { motion } from 'motion/react'
import { SectionTitle } from '../components/ui/SectionTitle'
import { Typewriter } from '../components/ui/Typewriter'
import { Waves } from '../components/ui/Waves'
import { PERFUMERY } from '../data/content'

const ease = [0.22, 1, 0.36, 1] as const

export function Perfumery() {
  return (
    <div className="flex min-h-full flex-col">
      {/* Banner: la foto hace un acercamiento lento y el título sube letra por letra */}
      <div className="relative h-[50vh] min-h-80 overflow-hidden bg-negro">
        <motion.img
          src="src/img/perfumes-horizontal-16x9.png"
          alt="Campaña de perfume Good Girl de Carolina Herrera"
          className="absolute inset-0 size-full object-cover"
          initial={{ scale: 1.25, opacity: 0 }}
          animate={{ scale: [1.25, 1, 1.08], opacity: 1 }}
          transition={{ scale: { duration: 14, ease: 'easeOut', times: [0, 0.3, 1] }, opacity: { duration: 1 } }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-azul via-azul/30 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl items-end px-5 pb-10 sm:px-8">
          <div>
            <motion.p
              className="text-xs font-semibold tracking-[0.35em] text-celeste uppercase"
              initial={{ opacity: 0, letterSpacing: '0.8em' }}
              animate={{ opacity: 1, letterSpacing: '0.35em' }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              Categoría
            </motion.p>
            <h2 className="mt-3 flex overflow-hidden text-5xl text-blanco uppercase sm:text-7xl">
              {t('Perfumería').split('').map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.05, ease }}
                >
                  {letter}
                </motion.span>
              ))}
            </h2>
          </div>
        </div>
      </div>

      <section className="relative flex-1 overflow-hidden bg-blanco px-5 pt-16 pb-[max(15vw,130px)] sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          {/* Entra desde la izquierda y se acerca al frente */}
          <motion.div
            initial={{ opacity: 0, x: -160, scale: 0.85 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease }}
          >
            <SectionTitle highlight="Líderes" title="en perfumería" />
            <Typewriter text={PERFUMERY} speed={25} className="mt-8 text-xl leading-relaxed font-light text-negro/80" />
          </motion.div>

          {/* Entra desde la derecha y se acerca al frente */}
          <motion.div
            className="mx-auto w-full max-w-sm"
            initial={{ opacity: 0, x: 160, scale: 0.85 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.55, ease }}
          >
            <div className="overflow-hidden rounded-[3rem] rounded-tl-[8rem] shadow-2xl shadow-azul/20">
              <img
                src="src/img/IMG_3187.JPG"
                alt="Modelo aplicando perfume"
                className="aspect-[4/5] max-h-[52vh] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </motion.div>
        </div>

        <Waves tone="light" />
      </section>
    </div>
  )
}
