import { Bird, MountainSnow, Sun, Trees } from 'lucide-react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { Counter } from '../components/ui/Counter'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { SectionTitle } from '../components/ui/SectionTitle'
import { COUNTRY_FACTS, GDP_GROWTH, GDP_PER_CAPITA, MACRO_KPIS } from '../data/content'

const FACT_ICONS = [Bird, Trees, MountainSnow, Sun]

export function CostaRica() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <>
      <div id="costa-rica" ref={ref} className="relative h-[50vh] min-h-80 overflow-hidden bg-azul">
        <motion.img
          src="src/img/cr.avif"
          onError={(e) => {
            e.currentTarget.src = 'src/img/cr.avif'
          }}
          alt="Playa de Costa Rica"
          style={{ y }}
          className="absolute -top-[6%] h-[112%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-azul/40 via-transparent to-azul/70" />
        <div className="relative flex h-full flex-col items-center justify-center px-5 text-center text-blanco">
          <Reveal>
            <p className="text-lg font-light tracking-[0.3em] uppercase sm:text-2xl">Información sobre</p>
            <h2 className="mt-2 text-6xl uppercase drop-shadow-lg sm:text-8xl">Costa Rica</h2>
            <FlagRibbon />
          </Reveal>
        </div>
      </div>

      <Section className="bg-blanco">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COUNTRY_FACTS.map((fact, i) => {
            const Icon = FACT_ICONS[i]
            return (
              <motion.div
                key={fact.title}
                initial={{ opacity: 0, y: 50, scale: 0.85 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 160, damping: 16, delay: i * 0.12 }}
              >
                <div className="group h-full rounded-3xl bg-gris-blanco p-7 transition duration-300 hover:-translate-y-2 hover:bg-azul hover:text-blanco hover:shadow-2xl hover:shadow-azul/20">
                  <motion.span
                    className="inline-block"
                    animate={{ y: [0, -6, 0], rotate: [0, -6, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                  >
                    <Icon className="size-10 text-azul transition-colors group-hover:text-celeste" strokeWidth={1.4} />
                  </motion.span>
                  <p className="mt-5 text-4xl font-black text-celeste">
                    <Counter value={fact.value} suffix={fact.suffix} prefix={fact.suffix ? '' : '+'} />
                  </p>
                  <p className="mt-1 font-semibold uppercase">{fact.title}</p>
                  <p className="text-sm font-light opacity-80">{fact.text}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </Section>

      <Section className="bg-brand">
        <SectionTitle highlight="Datos" title="macroeconómicos" eyebrow="Costa Rica en cifras" />

        <motion.div
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          {MACRO_KPIS.map((kpi, i) => (
            <motion.div
              key={kpi.label}
              className="relative overflow-hidden rounded-3xl bg-azul px-7 py-8 text-blanco shadow-xl shadow-azul/20"
              variants={{
                hidden: { opacity: 0, y: 40, rotateX: 50 },
                show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
              }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              {/* Brillo que cruza la tarjeta */}
              <motion.span
                aria-hidden
                className="absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-blanco/10"
                animate={{ x: ['0%', '600%'] }}
                transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 3, delay: i * 0.4, ease: 'easeInOut' }}
              />
              <Counter
                value={kpi.value}
                decimals={kpi.decimals}
                prefix={kpi.prefix}
                suffix={kpi.suffix}
                className="block text-3xl font-black sm:text-4xl"
              />
              <p className="mt-1 text-sm font-semibold text-celeste uppercase">{kpi.label}</p>
              <p className="text-xs font-light text-blanco/70">{kpi.note}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <ChartCard
            side={-1}
            title="Tasa de crecimiento económico anual (%)"
            source="Datos del Banco Central de Costa Rica"
          >
            <BarChart data={GDP_GROWTH} format={(v) => v.toLocaleString('es-CR')} />
          </ChartCard>
          <ChartCard side={1} title="PIB por habitante (USD)" source="Datos del Banco Mundial">
            <BarChart
              data={GDP_PER_CAPITA}
              baseline={10000}
              format={(v) => `$${Math.round(v).toLocaleString('es-CR')}`}
            />
          </ChartCard>
        </div>
      </Section>
    </>
  )
}

function FlagRibbon() {
  return (
    <motion.div
      aria-hidden
      className="mx-auto mt-5 flex h-6 w-64 flex-col overflow-hidden rounded-full shadow-lg sm:w-96"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {['bg-[#002B7F]', 'bg-blanco', 'bg-[#CE1126] grow-[2]', 'bg-blanco', 'bg-[#002B7F]'].map((c, i) => (
        <span key={i} className={`grow ${c}`} />
      ))}
    </motion.div>
  )
}

function ChartCard({
  title,
  source,
  side,
  children,
}: {
  title: string
  source: string
  side: -1 | 1
  children: ReactNode
}) {
  return (
    <Reveal
      x={side * 80}
      y={0}
      whileHover={{ y: -6 }}
      className="rounded-[2rem] bg-blanco p-6 shadow-lg shadow-azul/5 transition-shadow hover:shadow-2xl hover:shadow-azul/15 sm:p-8"
    >
      <h3 className="text-sm tracking-wider text-azul uppercase">{title}</h3>
      <div className="mt-6">{children}</div>
      <p className="mt-4 text-[11px] font-light tracking-wider text-negro/50 uppercase">{source}</p>
    </Reveal>
  )
}

interface BarChartProps {
  data: { year: number; value: number }[]
  format: (v: number) => string
  /** Valor desde donde arrancan las barras (para resaltar la variación) */
  baseline?: number
}

/** Gráfico de barras animado, sin librerías externas */
function BarChart({ data, format, baseline = 0 }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value))
  const min = Math.min(baseline, ...data.map((d) => d.value))
  const range = max - min
  const base = Math.max(min, 0)
  /** Posición (en % desde arriba) de la línea base */
  const zeroTop = ((max - base) / range) * 100

  return (
    <div className="flex h-56 items-stretch gap-1.5 sm:gap-2.5">
      {data.map((d, i) => {
        const negative = d.value < 0
        const height = (Math.abs(d.value - base) / range) * 100
        return (
          <div key={d.year} className="group relative flex flex-1 flex-col">
            <div className="relative flex-1">
              <motion.div
                className={`absolute inset-x-0 rounded-md ${negative ? 'bg-amarillo/70' : 'bg-celeste group-hover:bg-azul'} transition-colors`}
                style={negative ? { top: `${zeroTop}%`, originY: 0 } : { bottom: `${100 - zeroTop}%`, originY: 1 }}
                initial={{ height: 0 }}
                whileInView={{ height: `${height}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.06, ease: 'easeOut' }}
              />
              <span
                className="absolute inset-x-0 text-center text-[10px] font-semibold text-negro/70 opacity-0 transition-opacity group-hover:opacity-100 sm:opacity-100"
                style={{ bottom: `calc(${100 - zeroTop + (negative ? 0 : height)}% + 4px)` }}
              >
                {format(d.value)}
              </span>
            </div>
            <span className="mt-2 text-center text-[10px] text-negro/50 sm:text-xs">{String(d.year).slice(2)}’</span>
          </div>
        )
      })}
    </div>
  )
}
