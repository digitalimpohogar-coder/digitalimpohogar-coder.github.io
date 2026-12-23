import { Store as StoreIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { AccentDots } from '../components/ui/AccentDots'
import { BackgroundRings } from '../components/ui/BackgroundRings'
import { Counter } from '../components/ui/Counter'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { Typewriter } from '../components/ui/Typewriter'
import { SectionTitle } from '../components/ui/SectionTitle'
import type { Store } from '../data/stores'
import { SalesMap } from '../features/sales-map/SalesMap'
import { StorePanel } from '../features/sales-map/StorePanel'
import { StoreSelector } from '../features/sales-map/StoreSelector'

export function SalesPoints() {
  const [store, setStore] = useState<Store | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)

  const select = (next: Store | null) => {
    setHovered(null)
    setStore(next)
  }

  return (
    <>
      <Intro />

      <Section id="puntos-de-venta" className="bg-brand">
        <SectionTitle
          eyebrow="Puntos de venta"
          highlight="Llegamos"
          title="a todo el país"
          subtitle="Estamos presentes en las principales cadenas de tiendas por departamentos de Costa Rica. Seleccione una cadena para ver sus puntos de venta."
        />

        <Reveal delay={0.1} className="mt-10">
          <StoreSelector selected={store} onSelect={select} />
        </Reveal>

        <Reveal delay={0.15} className="mt-8 grid gap-6 lg:grid-cols-[1.45fr_1fr]">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-azul p-6 sm:p-10">
            <BackgroundRings className="-right-1/3 -bottom-1/2 -left-auto -top-auto w-[700px]" />
            <div className="relative">
              <SalesMap store={store} hovered={hovered} onHover={setHovered} />
            </div>
            <p className="relative mt-4 flex items-center gap-2 text-xs font-light text-blanco/70">
              <StoreIcon className="size-4 shrink-0 text-amarillo" />
              {store
                ? 'Los marcadores con número indican la cantidad de tiendas en esa zona.'
                : 'Total de puntos de venta por provincia, sumando todas las cadenas.'}
            </p>
          </div>

          <StorePanel store={store} hovered={hovered} onHover={setHovered} />
        </Reveal>
      </Section>

      <FormatShare />
    </>
  )
}

/** "Llegamos a todo el país gracias a nuestros socios comerciales" */
function Intro() {
  return (
    <section className="relative overflow-hidden bg-azul text-blanco">
      <BackgroundRings className="-top-1/2 -left-1/4" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-0">
        <Reveal>
          <p className="text-3xl leading-tight font-light uppercase sm:text-5xl">
            Llegamos a <b className="font-black">todo el país</b> gracias a nuestros{' '}
            <b className="relative font-black">
              socios comerciales
              <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-naranja" />
            </b>
          </p>
        </Reveal>
        <Reveal x={40} y={0} className="relative lg:h-[520px]">
          <img
            src="src/img/puntos-intro.webp"
            alt="Colaboradora mostrando un perfume Tous"
            className="h-full max-h-[520px] w-full rounded-[2.5rem] object-cover lg:rounded-none"
          />
          <AccentDots className="absolute right-6 bottom-6" />
        </Reveal>
      </div>
    </section>
  )
}

const SHARES = [
  {
    value: 52,
    color: '#FF8A65',
    text: 'de la perfumería de nuestros aliados comerciales corresponde a tiendas de gran formato.',
  },
  { value: 48, color: '#FFB74D', text: 'restante corresponde a tiendas de pequeño formato ubicadas en todo el país.' },
]

function FormatShare() {
  return (
    <Section className="bg-blanco">
      <div className="grid items-center gap-14 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-10">
          {SHARES.map((s, i) => (
            <Reveal key={s.value} delay={i * 0.15} className="flex items-center gap-6 sm:gap-8">
              <Ring value={s.value} color={s.color} />
              <Typewriter
                text={s.text}
                speed={30}
                className="flex-1 text-base font-light text-negro/80 uppercase sm:text-lg"
              />
            </Reveal>
          ))}
          <Reveal delay={0.3}>
            {/* Cuadro azul: flota suave y el fondo tiene un brillo celeste que se mueve */}
            <motion.p
              className="rounded-3xl p-7 text-sm leading-relaxed font-semibold text-blanco uppercase shadow-xl shadow-azul/30 sm:text-base"
              style={{
                backgroundImage:
                  'linear-gradient(120deg, #1a4488 0%, #1a4488 35%, #0c98d5 50%, #1a4488 65%, #1a4488 100%)',
                backgroundSize: '250% 100%',
              }}
              animate={{ y: [0, -8, 0], backgroundPosition: ['100% 0%', '0% 0%'] }}
              transition={{
                y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
                backgroundPosition: { duration: 5, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' },
              }}
            >
              Además distribuimos nuestros productos a locales o negocios de menor tamaño localizados en puntos
              estratégicos del territorio nacional, que permiten abarcar zonas donde generalmente las grandes tiendas
              por departamentos no llegan.
            </motion.p>
          </Reveal>
        </div>
        <Reveal x={40} y={0} className="mx-auto w-full max-w-sm">
          {/* Al pasar el cursor la foto se agranda */}
          <motion.img
            src="src/img/image.png"
            alt="Colaboradora mostrando un perfume Orientica"
            className="w-full rounded-[3rem] rounded-tl-[8rem] object-cover shadow-xl shadow-azul/10"
            whileHover={{ scale: 1.1, boxShadow: '0 30px 60px -15px rgb(26 68 136 / 0.45)' }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          />
        </Reveal>
      </div>
    </Section>
  )
}

/** Anillo de porcentaje que se dibuja al entrar en pantalla */
function Ring({ value, color }: { value: number; color: string }) {
  const r = 52
  const c = 2 * Math.PI * r
  return (
    <div className="relative size-32 shrink-0 sm:size-36">
      <svg viewBox="0 0 120 120" className="size-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#CAD5DF" strokeWidth="6" strokeDasharray="6 6" />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="#1A4488"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c * (1 - value / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
        <circle cx="60" cy="60" r="40" fill={color} />
      </svg>
      <Counter
        value={value}
        suffix="%"
        className="absolute inset-0 grid place-items-center text-3xl font-black text-blanco"
      />
    </div>
  )
}
