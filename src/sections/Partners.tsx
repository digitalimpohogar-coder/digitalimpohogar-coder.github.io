import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { LogoTile } from '../components/ui/LogoTile'
import { Typewriter } from '../components/ui/Typewriter'
import { Waves } from '../components/ui/Waves'
import { CATEGORIES, CO_DISTRIBUTED, PERFUME_BRANDS, type Logo } from '../data/content'

const TABS = [
  { id: 'representadas', label: 'Perfumería', caption: 'Marcas representadas por ImpoHogar' },
  { id: 'co-distribuidores', label: 'Co-distribuidores', caption: 'Marcas que co-distribuimos' },
  { id: 'categorias', label: 'Cuidado personal y más', caption: 'Marcas representadas por categoría' },
] as const

type TabId = (typeof TABS)[number]['id']

const ALL_LOGOS = [...PERFUME_BRANDS, ...CO_DISTRIBUTED, ...CATEGORIES.flatMap((c) => c.brands)]
const GROUP_SIZE = 8
const GROUPS = Array.from({ length: Math.ceil(ALL_LOGOS.length / GROUP_SIZE) }, (_, i) =>
  ALL_LOGOS.slice(i * GROUP_SIZE, (i + 1) * GROUP_SIZE),
)
const ease = [0.22, 1, 0.36, 1] as const

export function Partners() {
  const [tab, setTab] = useState<TabId>('representadas')
  const current = TABS.find((t) => t.id === tab)!

  return (
    <section id="socios" className="relative flex min-h-full flex-col">
      {/* ─── Parte de arriba: título y logos ─── */}
      <div className="bg-celeste/10 px-5 pt-28 pb-12 sm:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-celeste uppercase">Socios comerciales</p>
          <GradientTitle />
          <Typewriter
            text="Marcas internacionales que confían en nosotros para crecer en Costa Rica."
            speed={35}
            className="mx-auto mt-6 max-w-xl text-base text-azul sm:text-lg"
          />
          <LogoRotator />
        </div>
      </div>

      {/* ─── Parte de abajo: marcas por categoría ─── */}
      <div className="relative flex-1 overflow-hidden bg-azul px-5 pt-10 pb-[max(14vw,120px)] sm:px-8">
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="flex flex-col gap-6 border-b border-blanco/20 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.3em] text-celeste uppercase">Portafolio</p>
              <h3 className="mt-2 text-3xl text-blanco sm:text-4xl">Marcas por categoría</h3>
            </div>
            <div
              role="tablist"
              className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full bg-blanco p-1.5 shadow-lg"
            >
              {TABS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    tab === t.id ? 'text-blanco' : 'text-azul hover:text-celeste'
                  }`}
                >
                  {tab === t.id && (
                    <motion.span layoutId="partners-tab" className="absolute inset-0 rounded-full bg-azul" />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-5 text-xs font-light tracking-widest text-blanco/60 uppercase">{current.caption}</p>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="mt-6"
            >
              {tab === 'categorias' ? (
                <div className="space-y-8">
                  {CATEGORIES.map((category) => (
                    <div key={category.name}>
                      <h4 className="mb-3 text-sm tracking-widest text-amarillo uppercase">{category.name}</h4>
                      <LogoGrid logos={category.brands} />
                    </div>
                  ))}
                </div>
              ) : (
                <LogoGrid logos={tab === 'representadas' ? PERFUME_BRANDS : CO_DISTRIBUTED} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <Waves />
      </div>
    </section>
  )
}

/** Título que aparece de izquierda a derecha con un degradado azul → celeste que brilla */
function GradientTitle() {
  return (
    <h2 className="mt-4 text-4xl leading-[1.05] uppercase sm:text-5xl lg:text-6xl">
      <motion.span
        className="inline-block bg-clip-text text-transparent"
        style={{
          backgroundImage: 'linear-gradient(90deg, #1a4488, #0c98d5, #1a4488, #0c98d5)',
          backgroundSize: '300% 100%',
        }}
        initial={{ clipPath: 'inset(0 100% 0 0)', backgroundPosition: '100% 0%' }}
        animate={{ clipPath: 'inset(0 0% 0 0)', backgroundPosition: ['100% 0%', '0% 0%'] }}
        transition={{
          clipPath: { duration: 1.4, ease, delay: 0.2 },
          backgroundPosition: { duration: 4, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' },
        }}
      >
        Nuestros socios
        <br />
        comerciales
      </motion.span>
      <motion.span
        aria-hidden
        className="mx-auto mt-5 block h-1 w-20 origin-center rounded-full bg-naranja"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.7, delay: 1.2 }}
      />
    </h2>
  )
}

/** Muestra un grupo de logos ~5 segundos; luego se van uno a uno y llegan los siguientes */
function LogoRotator() {
  const [group, setGroup] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setGroup((g) => (g + 1) % GROUPS.length), 5000)
    return () => clearTimeout(timer)
  }, [group])

  return (
    <div className="mt-8 overflow-hidden rounded-3xl bg-blanco px-4 py-5 shadow-lg shadow-azul/10 ring-1 ring-blanco">
      <AnimatePresence mode="wait">
        <motion.ul
          key={group}
          className="grid grid-cols-4 items-center gap-x-4 gap-y-5 sm:grid-cols-8"
          initial="hidden"
          animate="show"
          exit="leave"
          variants={{
            show: { transition: { staggerChildren: 0.07 } },
            leave: { transition: { staggerChildren: 0.04 } },
          }}
        >
          {GROUPS[group].map((logo) => (
            <motion.li
              key={logo.name}
              className="grid h-12 place-items-center"
              variants={{
                hidden: { opacity: 0, y: 24, scale: 0.8, filter: 'blur(4px)' },
                show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.5, ease } },
                leave: { opacity: 0, y: -24, scale: 0.8, filter: 'blur(4px)', transition: { duration: 0.3 } },
              }}
            >
              <img src={logo.file} alt={logo.name} className="max-h-11 max-w-full object-contain" />
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </div>
  )
}

function LogoGrid({ logos }: { logos: Logo[] }) {
  return (
    <motion.div
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.04 } } }}
    >
      {logos.map((logo) => (
        <motion.div key={logo.name} variants={{ hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1 } }}>
          <LogoTile logo={logo} />
        </motion.div>
      ))}
    </motion.div>
  )
}
