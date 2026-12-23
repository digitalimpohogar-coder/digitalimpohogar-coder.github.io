import { Eye, Target } from 'lucide-react'
import { motion } from 'motion/react'
import { AccentDots } from '../components/ui/AccentDots'
import { BackgroundRings } from '../components/ui/BackgroundRings'
import { Counter } from '../components/ui/Counter'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { SectionTitle } from '../components/ui/SectionTitle'
import { Typewriter } from '../components/ui/Typewriter'
import { ABOUT, YEARS_OF_EXPERIENCE } from '../data/content'

/** Entra desde un lado (-1 izquierda, 1 derecha) y crece un poco al pasar el mouse */
const fromSide = (side: -1 | 1) => ({
  initial: { opacity: 0, x: side * 160 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-60px' },
  whileHover: { scale: 1.04 },
  transition: {
    duration: 0.9,
    ease: [0.22, 1, 0.36, 1] as const,
    scale: { type: 'spring' as const, stiffness: 300, damping: 20 },
  },
})

export function About() {
  return (
    <Section id="nosotros" className="bg-brand">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Nosotros" highlight="¿Quiénes" title="somos?" />
          <Typewriter text={ABOUT.intro} className="mt-8 text-lg leading-relaxed text-negro/80" />
          <Reveal delay={0.2}>
            <motion.blockquote
              className="mt-8 rounded-2xl bg-amarillo px-6 py-5 font-semibold text-negro shadow-xl shadow-amarillo/40"
              animate={{ y: [0, -12, 0], rotate: [-1, 1, -1] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              {ABOUT.family}
            </motion.blockquote>
          </Reveal>
        </div>

        <Reveal x={40} y={0} className="relative mx-auto w-full max-w-xl">
          <div className="overflow-hidden mx-auto w-fit rounded-[2.5rem] shadow-2xl shadow-azul/20">
            <img
              src="/src/img/imgNosotros.JPG"
              alt="Colaboradora organizando perfumes en tienda"
              className=" mx-auto block h-auto max-h-[75vh] w-auto max-w-full transition-transform duration-700 hover:scale-105"
            />
          </div>
          <motion.div
            className="absolute -bottom-8 -left-8 rounded-3xl bg-azul px-7 py-5 text-blanco shadow-xl"
            initial={{ scale: 0, rotate: -8 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
          >
            <Counter value={YEARS_OF_EXPERIENCE} prefix="+" className="block text-5xl font-black" />
            <span className="text-sm font-light">años de experiencia</span>
          </motion.div>
          <AccentDots className="absolute top-6 -right-4" />
        </Reveal>
      </div>

      <div className="mt-28 grid gap-6 lg:grid-cols-2">
        <motion.div
          className="relative overflow-hidden rounded-[2.5rem] bg-azul p-10 text-blanco sm:p-12"
          {...fromSide(-1)}
        >
          <BackgroundRings position="-top-1/3 -right-1/4 w-[520px]" />
          <Target className="relative size-10 text-celeste" strokeWidth={1.5} />
          <h3 className="relative mt-6 text-3xl uppercase">
            Nuestra <span className="text-celeste">misión</span>
          </h3>
          <p className="relative mt-5 text-lg leading-relaxed font-light">“{ABOUT.mission}”</p>
        </motion.div>

        <motion.div
          className="relative overflow-hidden rounded-[2.5rem] bg-blanco p-10 shadow-xl shadow-azul/5 sm:p-12"
          {...fromSide(1)}
        >
          <Eye className="size-10 text-celeste" strokeWidth={1.5} />
          <h3 className="mt-6 text-3xl text-azul uppercase">
            Nuestra <span className="text-celeste">visión</span>
          </h3>
          <p className="mt-5 text-lg leading-relaxed font-light text-negro/80">“{ABOUT.vision}”</p>
        </motion.div>
      </div>
    </Section>
  )
}
