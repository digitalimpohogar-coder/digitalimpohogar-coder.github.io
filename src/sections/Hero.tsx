import { ArrowRight, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import { BackgroundRings } from '../components/ui/BackgroundRings'
import { Counter } from '../components/ui/Counter'
import { Waves } from '../components/ui/Waves'
import { BRANDS_COUNT, YEARS_OF_EXPERIENCE } from '../data/content'
import { TOTAL_SALES_POINTS } from '../data/stores'

const STATS = [
  { value: YEARS_OF_EXPERIENCE, prefix: '+', label: 'años de experiencia' },
  { value: TOTAL_SALES_POINTS, prefix: '+', label: 'puntos de venta' },
  { value: BRANDS_COUNT, prefix: '', label: 'marcas' },
  { value: 7, prefix: '', label: 'provincias' },
]

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-full items-center overflow-hidden bg-azul pt-28 pb-[max(14vw,110px)] text-blanco lg:pt-24"
    >
      <BackgroundRings position="-top-[8%] -left-[32%] w-[68%] min-w-[560px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.p
            className="text-xs font-semibold tracking-[0.35em] text-celeste uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            Grupo ImpoHogar · Costa Rica
          </motion.p>

          <h1 className="mt-5 text-4xl leading-[1.02] uppercase sm:text-6xl lg:text-7xl">
            {['¡Aliados', 'de tu', 'crecimiento!'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${i === 2 ? 'text-celeste' : ''}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-xl text-lg font-light text-blanco/85 sm:text-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Representación, importación y distribución de las marcas de nuestros socios comerciales en todo el país.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6, ease }}
          >
            <a
              href="#marcas"
              className="group inline-flex items-center gap-2 rounded-full bg-celeste px-7 py-3.5 font-semibold shadow-lg shadow-celeste/30 transition hover:bg-blanco hover:text-azul"
            >
              Nuestras marcas
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#puntos-de-venta"
              className="inline-flex items-center gap-2 rounded-full border border-blanco/40 px-7 py-3.5 font-semibold transition hover:border-blanco hover:bg-blanco/10"
            >
              <MapPin className="size-4" />
              Puntos de venta
            </a>
          </motion.div>

          <dl className="mt-12 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="border-l-2 border-celeste/60 pl-4"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <Counter value={stat.value} prefix={stat.prefix} className="block text-3xl font-black" />
                  <span className="text-xs font-light text-blanco/75">{stat.label}</span>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <motion.div
            className="relative aspect-[4/5] max-h-[62vh] overflow-hidden rounded-[3rem] rounded-tl-[9rem] shadow-2xl shadow-negro/30"
            initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
          >
            <img
              src="/src/img/img1.JPG"
              alt="Colaboradoras de ImpoHogar con productos Skala"
              className="size-full object-cover"
            />
          </motion.div>

          <motion.div
            className="absolute -bottom-10 -left-6 w-2/5 animate-float overflow-hidden rounded-[2rem] border-4 border-blanco shadow-xl sm:-left-12"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease }}
          >
            <img
              src="/src/img/imgBodega.jpg"
              alt="Equipo cargando mercadería para distribución"
              className="aspect-square w-full object-cover"
            />
          </motion.div>
        </div>
      </div>

      <Waves />
    </section>
  )
}
