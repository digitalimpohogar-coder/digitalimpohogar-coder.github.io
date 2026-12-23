import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { FACILITIES } from '../data/content'
import { useElementWidth } from '../hooks/useElementWidth'

const total = FACILITIES.length
const ease = [0.22, 1, 0.36, 1] as const

/** Distancia de cada foto a la foto activa (-2 … 2), dando la vuelta al final */
const offsetOf = (i: number, active: number) =>
  ((i - active + total + Math.floor(total / 2)) % total) - Math.floor(total / 2)

export function Facilities() {
  const [ref, width] = useElementWidth<HTMLDivElement>()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const cardWidth = Math.min(360, width * 0.72)

  const go = (step: number) => setActive((a) => (a + step + total) % total)

  // Avanza solo cada 5 segundos (se pausa con el mouse encima)
  useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => setActive((a) => (a + 1) % total), 5000)
    return () => clearTimeout(timer)
  }, [active, paused])

  return (
    <Section className="bg-brand overflow-hidden">
      <Reveal className="mx-auto max-w-3xl text-center">
        {/* Empieza en celeste y se "enciende" al azul fuerte al llegar a la diapositiva */}
        <motion.h2
          className="text-3xl leading-[1.05] uppercase sm:text-4xl lg:text-5xl"
          initial={{ color: 'var(--color-celeste)' }}
          animate={{ color: 'var(--color-azul)' }}
          transition={{ duration: 1.4, delay: 0.7, ease: 'easeInOut' }}
        >
          <span className="relative inline-block">
            Nuestras
            <motion.span
              aria-hidden
              className="absolute -bottom-1.5 left-0 h-1 w-full origin-left rounded-full bg-naranja"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.9, ease: 'easeOut' }}
            />
          </span>{' '}
          instalaciones
        </motion.h2>
        <p className="mt-5 text-base font-light text-negro/70 sm:text-lg">
          Almacenamiento, logística y distribución con un equipo comprometido con cada marca.
        </p>
      </Reveal>

      <div
        ref={ref}
        className="relative mt-12 h-[440px] [perspective:1400px] sm:h-[470px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div aria-hidden className="absolute inset-x-1/4 top-1/4 bottom-0 rounded-full bg-celeste/25 blur-3xl" />

        {FACILITIES.map((photo, i) => {
          const offset = offsetOf(i, active)
          const distance = Math.abs(offset)
          const isActive = offset === 0
          return (
            <motion.figure
              key={photo.src}
              className="absolute top-0 left-1/2 h-[420px] cursor-pointer overflow-hidden rounded-[2rem] shadow-2xl shadow-azul/30 ring-1 ring-blanco/40 sm:h-[450px]"
              style={{ width: cardWidth, marginLeft: -cardWidth / 2, zIndex: 10 - distance }}
              initial={false}
              animate={{
                x: offset * cardWidth * 0.62,
                rotateY: offset * -24,
                scale: 1 - distance * 0.13,
                opacity: distance > 1 ? 0.6 : 1,
              }}
              transition={{ duration: 0.7, ease }}
              onClick={() => setActive(i)}
            >
              <img src={photo.src} alt={photo.alt} className="size-full object-cover" draggable={false} />
              {/* Degradado azulado */}
              <div className="absolute inset-0 bg-gradient-to-t from-azul via-azul/30 to-celeste/10" />
              <motion.div
                className="absolute inset-0 bg-azul/40"
                animate={{ opacity: isActive ? 0 : 1 }}
                transition={{ duration: 0.5 }}
              />

              <span className="absolute top-4 right-4 rounded-full bg-blanco/20 px-3 py-1 text-xs font-semibold text-blanco backdrop-blur">
                {i + 1}/{total}
              </span>

              <motion.figcaption
                className="absolute inset-x-0 bottom-0 p-6 text-blanco"
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                transition={{ duration: 0.5, delay: isActive ? 0.25 : 0 }}
              >
                <h3 className="text-xl uppercase">{photo.title}</h3>
                <span className="mt-2 block h-1 w-10 rounded-full bg-naranja" />
                <p className="mt-3 text-sm leading-relaxed font-light text-blanco/90">{photo.text}</p>
              </motion.figcaption>
            </motion.figure>
          )
        })}
      </div>

      <div className="mx-auto mt-6 flex w-fit items-center gap-4 rounded-full bg-blanco/80 px-3 py-2 shadow-lg shadow-azul/10 backdrop-blur">
        <button
          type="button"
          aria-label="Foto anterior"
          onClick={() => go(-1)}
          className="grid size-9 place-items-center rounded-full text-azul transition hover:bg-celeste hover:text-blanco"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div role="tablist" className="flex items-center gap-2">
          {FACILITIES.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={photo.title}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all duration-500 ${i === active ? 'w-8 bg-celeste' : 'w-2 bg-azul/25 hover:bg-azul/50'}`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Foto siguiente"
          onClick={() => go(1)}
          className="grid size-9 place-items-center rounded-full text-azul transition hover:bg-celeste hover:text-blanco"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </Section>
  )
}
