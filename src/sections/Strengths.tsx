import { motion } from 'motion/react'
import { useState } from 'react'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { SectionTitle } from '../components/ui/SectionTitle'
import { STRENGTHS, VALUES } from '../data/content'
import { useElementWidth } from '../hooks/useElementWidth'

/** Lugar de cada carta en el abanico (Innovación queda al centro y adelante) */
const SLOTS = [-0.5, -1.5, 0.5, 1.5]
/** Leve desorden de las cartas cuando están apiladas */
const STACK_TILT = [0, -5, 4, -2]
const CARD_WIDTH = 220

export function Strengths() {
  return (
    <Section className="bg-gris-blanco">
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal
          x={-40}
          y={0}
          className="relative hidden overflow-hidden transition-[border-radius] duration-500 hover:rounded-[3rem] lg:block"
        >
          <img
            src="/src/img/imgFortalezas.jpg"
            alt="Diseñador trabajando en una tableta gráfica"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-azul/70 via-transparent" />
          <p className="absolute right-8 bottom-8 left-8 text-2xl font-black text-blanco uppercase">
            Innovación al servicio de cada marca
          </p>
        </Reveal>

        <div>
          <SectionTitle highlight="Nuestras" title="fortalezas" />
          <StrengthCards />
        </div>
      </div>

      <div className="relative mt-28 overflow-hidden rounded-[3rem] bg-blanco shadow-xl shadow-azul/5 lg:grid lg:grid-cols-[1.3fr_1fr]">
        {/* Degradado sutil azul ↔ naranja que se mueve lento */}
        <motion.div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(120deg, rgb(26 68 136 / 0.14), rgb(255 255 255 / 0) 35%, rgb(255 255 255 / 0) 65%, rgb(255 138 101 / 0.18))',
            backgroundSize: '200% 200%',
          }}
          animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="relative p-10 sm:p-14">
          <SectionTitle highlight="Nuestros" title="valores" />
          <motion.ul
            className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-8"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          >
            {VALUES.map(({ icon: Icon, label }, i) => (
              <motion.li
                key={label}
                variants={{ hidden: { opacity: 0, y: 24, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1 } }}
                className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.7rem)]"
              >
                {/* Cada valor flota a su propio ritmo */}
                <motion.div
                  className="group flex flex-col items-center text-center"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3.5 + (i % 3) * 0.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.35 }}
                >
                  <span className="grid size-16 place-items-center rounded-full border-2 border-azul/15 bg-blanco/80 text-azul shadow-lg shadow-azul/10 transition duration-300 group-hover:border-celeste group-hover:bg-celeste group-hover:text-blanco">
                    <Icon className="size-7" strokeWidth={1.5} />
                  </span>
                  <span className="mt-3 text-xs font-semibold tracking-wider text-celeste uppercase">{label}</span>
                </motion.div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
        <div className="relative hidden lg:block">
          <img
            src="/src/img/imgFortalezas2.jpg"
            alt="Colaboradora de ImpoHogar en su estación de trabajo"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    </Section>
  )
}

/** Cartas apiladas: al pasar el cursor (o tocar) se abren en abanico y la carta señalada pasa al frente */
function StrengthCards() {
  const [ref, width] = useElementWidth<HTMLDivElement>()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const gap = Math.min(150, Math.max(40, (width - CARD_WIDTH) / 3))

  return (
    <div
      ref={ref}
      className="relative mt-10 h-[430px]"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        setOpen(false)
        setActive(0)
      }}
      onClick={() => setOpen(true)}
    >
      {STRENGTHS.map(({ icon: Icon, title, text }, i) => {
        const slot = SLOTS[i]
        const isActive = open && active === i
        return (
          <motion.article
            key={title}
            className="absolute top-4 left-1/2 flex h-[330px] cursor-pointer flex-col rounded-[1.75rem] bg-gradient-to-br from-azul to-[#12336a] p-6 text-blanco shadow-2xl shadow-azul/30 ring-1 ring-blanco/10"
            style={{ width: CARD_WIDTH, marginLeft: -CARD_WIDTH / 2, zIndex: isActive ? 10 : 5 - i }}
            initial={{ opacity: 0, y: 80, rotate: 0 }}
            animate={
              open
                ? {
                    opacity: 1,
                    x: slot * gap,
                    y: Math.abs(slot) * 18 + (isActive ? -26 : 0),
                    rotate: slot * 7,
                    scale: isActive ? 1.06 : 1,
                  }
                : { opacity: 1, x: 0, y: 0, rotate: STACK_TILT[i], scale: i === 0 ? 1 : 0.97 }
            }
            transition={{ type: 'spring', stiffness: 220, damping: 22, delay: open ? 0 : 0.2 + i * 0.08 }}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <span className="grid size-14 place-items-center rounded-2xl bg-celeste text-blanco shadow-lg shadow-celeste/30">
              <Icon className="size-7" strokeWidth={1.6} />
            </span>
            <h3 className="mt-6 text-lg leading-tight uppercase">{title}</h3>
            <span className="mt-3 h-1 w-10 rounded-full bg-naranja" />
            <p className="mt-4 text-sm leading-relaxed font-light text-blanco/85">{text}</p>
          </motion.article>
        )
      })}

      <motion.p
        className="absolute inset-x-0 bottom-0 text-center text-xs font-semibold tracking-[0.2em] text-celeste uppercase"
        animate={{ opacity: open ? 0 : 1 }}
      >
        Pase el cursor o toque las cartas
      </motion.p>
    </div>
  )
}
