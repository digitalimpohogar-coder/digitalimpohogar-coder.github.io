import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { LogoTile } from '../components/ui/LogoTile'
import { Section } from '../components/ui/Section'
import { SectionTitle } from '../components/ui/SectionTitle'
import { FINANCIAL_PARTNERS } from '../data/content'

const VISIBLE = 3
const total = FINANCIAL_PARTNERS.length

export function Financial() {
  const [start, setStart] = useState(0)

  // Cada 3 segundos entra un banco nuevo por la derecha y sale uno por la izquierda
  useEffect(() => {
    const timer = setTimeout(() => setStart((s) => (s + 1) % total), 3000)
    return () => clearTimeout(timer)
  }, [start])

  const visible = Array.from({ length: VISIBLE }, (_, i) => FINANCIAL_PARTNERS[(start + i) % total])

  return (
    <Section id="aliados" className="bg-gris-blanco">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionTitle
            eyebrow="Respaldo"
            highlight="Aliados"
            title="financieros"
            subtitle="Entidades que respaldan nuestra operación y el crecimiento de nuestros socios."
          />
          <motion.img
            src="src/img/aliados.jpg"
            alt="Apretón de manos entre socios"
            loading="lazy"
            className="mt-10 hidden h-48 w-full rounded-[2rem] object-cover lg:block"
            initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
          />
        </div>

        <div>
          <div className="flex gap-4 [perspective:1000px]">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((bank, i) => (
                <motion.div
                  key={bank.name}
                  layout
                  className={`min-w-0 flex-1 ${i === VISIBLE - 1 ? 'hidden sm:block' : ''}`}
                  initial={{ opacity: 0, x: 120, rotateY: -45, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -120, rotateY: 45, scale: 0.8 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <LogoTile logo={bank} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-6 flex justify-center gap-1.5">
            {FINANCIAL_PARTNERS.map((bank, i) => (
              <span
                key={bank.name}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === start ? 'w-7 bg-celeste' : 'w-1.5 bg-azul/20'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
