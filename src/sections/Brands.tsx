import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Section } from '../components/ui/Section'
import { SectionTitle } from '../components/ui/SectionTitle'
import { useElementWidth } from '../hooks/useElementWidth'
import { BRANDS } from '../data/content'

type Brand = (typeof BRANDS)[number]

const ease = [0.22, 1, 0.36, 1] as const

export function Brands() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const brand = BRANDS[index]

  const go = (next: number) => {
    setDirection(next > index ? 1 : -1)
    setIndex((next + BRANDS.length) % BRANDS.length)
  }

  return (
    <Section id="marcas" className="bg-brand">
      <SectionTitle
        eyebrow="Portafolio"
        highlight="Nuestras"
        title="marcas"
        subtitle="Cada vez en más puntos de venta. Conozca algunas de las marcas que impulsamos en el país."
      />

      {/* Selector de marcas: todas del mismo tamaño, la elegida en azul */}
      <div
        role="tablist"
        className="no-scrollbar -mx-5 mt-10 flex gap-3 overflow-x-auto px-5 py-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {BRANDS.map((b, i) => (
          <motion.button
            key={b.id}
            role="tab"
            aria-selected={i === index}
            aria-label={b.name}
            onClick={() => go(i)}
            whileHover={{ y: -4 }}
            animate={{ y: i === index ? -4 : 0 }}
            className={`grid h-16 w-36 shrink-0 place-items-center rounded-2xl px-4 transition-colors duration-300 ${
              i === index ? 'bg-azul shadow-lg shadow-azul/30' : 'bg-blanco opacity-70 shadow-sm hover:opacity-100'
            }`}
          >
            <img
              src={b.logo}
              alt=""
              className={`max-h-8 max-w-full object-contain transition duration-300 ${i === index ? 'brightness-0 invert' : ''}`}
            />
          </motion.button>
        ))}
      </div>

      {/* Tarjeta de la marca: siempre del mismo alto */}
      <div className="relative mt-6 overflow-hidden rounded-[2.5rem] bg-blanco shadow-2xl shadow-azul/10">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.article
            key={brand.id}
            custom={direction}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 80 }),
              center: { opacity: 1, x: 0 },
              exit: (d: number) => ({ opacity: 0, x: d * -80 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease }}
            className="grid lg:h-[470px] lg:grid-cols-[1fr_1.15fr]"
          >
            <BrandText brand={brand} />
            <BrandPhotos key={brand.id} brand={brand} />
          </motion.article>
        </AnimatePresence>

        <div className="absolute right-6 bottom-6 z-10 flex gap-2">
          {[
            { icon: ChevronLeft, step: -1, label: 'Marca anterior' },
            { icon: ChevronRight, step: 1, label: 'Marca siguiente' },
          ].map(({ icon: Icon, step, label }) => (
            <button
              key={label}
              onClick={() => go(index + step)}
              aria-label={label}
              className="grid size-11 place-items-center rounded-full bg-azul text-blanco shadow-lg transition hover:bg-celeste"
            >
              <Icon className="size-5" />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {brand.events && brand.events.length > 0 && <BrandEvents key={brand.id} brand={brand} />}
      </AnimatePresence>
    </Section>
  )
}

/** Texto de la marca: cada palabra entra por separado para dar más movimiento */
function BrandText({ brand }: { brand: Brand }) {
  return (
    <div className="flex flex-col justify-center p-8 sm:p-12 lg:min-h-0">
      <motion.span
        className="w-fit rounded-full bg-celeste/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-celeste uppercase"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.15 }}
      >
        {brand.category}
      </motion.span>
      <motion.img
        src={brand.logo}
        alt={brand.name}
        className="mt-6 h-12 w-auto max-w-[260px] object-contain object-left sm:h-14"
        initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.6, delay: 0.2, ease }}
      />
      <motion.p
        className="mt-6 text-lg leading-relaxed text-negro/80"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.025, delayChildren: 0.35 } } }}
      >
        {brand.description.split(' ').map((word, i) => (
          <motion.span
            key={i}
            className="inline-block whitespace-pre"
            variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
          >
            {word}{' '}
          </motion.span>
        ))}
      </motion.p>
      {brand.highlight && (
        <motion.p
          className="mt-5 border-l-4 border-naranja pl-4 font-semibold text-negro"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease }}
        >
          {brand.highlight}
        </motion.p>
      )}
    </div>
  )
}

/** Foto completa, sin recortes */
function FitImage({ src, alt }: { src: string; alt: string }) {
  return (
    <>
      <img src={src} alt={alt} className="absolute inset-0 size-full object-contain" />
    </>
  )
}

/** Carrusel de fotos: cambia solo cada `every` milisegundos */
function usePhotoCarousel(total: number, every = 3000) {
  const [photo, setPhoto] = useState(0)
  useEffect(() => {
    if (total < 2) return
    const timer = setTimeout(() => setPhoto((p) => (p + 1) % total), every)
    return () => clearTimeout(timer)
  }, [photo, total, every])
  return [photo, setPhoto] as const
}

function Dots({ total, active, onSelect }: { total: number; active: number; onSelect?: (i: number) => void }) {
  if (total < 2) return null
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`${i + 1}`}
          onClick={() => onSelect?.(i)}
          className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-7 bg-naranja' : 'w-1.5 bg-blanco/70'}`}
        />
      ))}
    </div>
  )
}

/** Carrusel de fotos de la marca: cambia cada 3 segundos */
function BrandPhotos({ brand }: { brand: Brand }) {
  const [photo] = usePhotoCarousel(brand.images.length)

  return (
    <div className="relative h-72 overflow-hidden sm:h-96 lg:h-full" style={{ backgroundColor: brand.tint }}>
      <AnimatePresence initial={false}>
        <motion.div
          key={brand.images[photo]}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.08, x: 60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 1.04, x: -60 }}
          transition={{ duration: 0.9, ease }}
        >
          <FitImage src={brand.images[photo]} alt={`Productos ${brand.name}`} />
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-7 left-6">
        <Dots total={brand.images.length} active={photo} />
      </div>
    </div>
  )
}

/** Sección de eventos: carrusel 3D. Se pasa arrastrando con el mouse (o el dedo), con las flechas o tocando una foto */
function BrandEvents({ brand }: { brand: Brand }) {
  const photos = brand.events ?? []
  const total = photos.length
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [ref, width] = useElementWidth<HTMLDivElement>()
  /** Distancia entre una foto y la siguiente */
  const spacing = Math.min(280, width * 0.28)

  const go = (step: number) => setActive((a) => (a + step + total) % total)

  // Avanza solo cada 4 segundos, menos cuando el mouse está encima
  useEffect(() => {
    if (paused || total < 2) return
    const timer = setTimeout(() => setActive((a) => (a + 1) % total), 4000)
    return () => clearTimeout(timer)
  }, [active, paused, total])

  /** Distancia de cada foto a la del centro, dando la vuelta al final */
  const offsetOf = (i: number) => {
    let d = (i - active + total) % total
    if (d > total / 2) d -= total
    return d
  }

  return (
    <motion.section
      className="mt-8 overflow-hidden rounded-[2.5rem] p-6 text-blanco shadow-2xl shadow-azul/20 sm:p-8"
      style={{ background: 'radial-gradient(circle at 50% 55%, #1f5aa8 0%, #1a4488 45%, #0f2a55 100%)' }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.6, ease }}
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.3em] text-celeste uppercase">{brand.name}</p>
          <h3 className="mt-1 text-3xl uppercase">Eventos</h3>
        </div>
        <div className="flex gap-2">
          {[
            { icon: ChevronLeft, step: -1, label: 'Foto anterior' },
            { icon: ChevronRight, step: 1, label: 'Foto siguiente' },
          ].map(({ icon: Icon, step, label }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => go(step)}
              className="grid size-10 place-items-center rounded-full bg-blanco/15 ring-1 ring-blanco/25 transition hover:bg-blanco hover:text-azul"
            >
              <Icon className="size-5" />
            </button>
          ))}
        </div>
      </div>

      {/* Escenario 3D: se arrastra a los lados para pasar las fotos */}
      <div ref={ref} onPointerDown={(e) => e.stopPropagation()}>
        <motion.div
          className="relative mt-6 h-[300px] cursor-grab touch-pan-y select-none [perspective:1400px] active:cursor-grabbing sm:h-[380px]"
          onPanEnd={(_, info) => {
            if (info.offset.x < -40) go(1)
            else if (info.offset.x > 40) go(-1)
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {photos.map((src, i) => {
            const offset = offsetOf(i)
            const distance = Math.abs(offset)
            return (
              <motion.div
                key={src}
                className="absolute top-0 left-1/2 h-full w-max -translate-x-1/2 overflow-hidden rounded-[1.5rem] shadow-2xl shadow-negro/40"
                style={{ zIndex: 20 - distance }}
                initial={false}
                animate={{
                  x: offset * spacing,
                  z: -distance * 220,
                  rotateY: offset * -35,
                  opacity: distance > 3 ? 0 : 1,
                }}
                transition={{ duration: 0.7, ease }}
                onClick={() => setActive(i)}
              >
                {/* La foto entera, del tamaño justo: sin marco ni franjas a los lados */}
                <img
                  src={src}
                  alt={`Evento ${brand.name}`}
                  draggable={false}
                  className="block h-full w-auto max-w-[70vw] object-contain"
                />
                {/* Las fotos de los lados se ven más oscuras */}
                <motion.div
                  className="absolute inset-0 bg-negro"
                  animate={{ opacity: Math.min(distance * 0.25, 0.75) }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      <div className="mt-6 flex justify-center">
        <Dots total={total} active={active} onSelect={setActive} />
      </div>
    </motion.section>
  )
}
