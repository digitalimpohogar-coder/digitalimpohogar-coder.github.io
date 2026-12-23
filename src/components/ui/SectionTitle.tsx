import { motion } from 'motion/react'
import { Reveal } from './Reveal'

interface SectionTitleProps {
  /** Parte del título subrayada en naranja (como en la presentación) */
  highlight: string
  title?: string
  eyebrow?: string
  subtitle?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
}

export function SectionTitle({
  highlight,
  title,
  eyebrow,
  subtitle,
  align = 'left',
  tone = 'dark',
}: SectionTitleProps) {
  const centered = align === 'center'
  const light = tone === 'light'

  return (
    <Reveal className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-celeste uppercase">{eyebrow}</p>}
      <h2
        className={`text-3xl leading-[1.05] uppercase sm:text-4xl lg:text-5xl ${light ? 'text-blanco' : 'text-azul'}`}
      >
        <span className="relative inline-block">
          {highlight}
          <motion.span
            aria-hidden
            className="absolute -bottom-1.5 left-0 h-1 w-full origin-left rounded-full bg-naranja"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          />
        </span>
        {title && <> {title}</>}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-base font-light sm:text-lg ${light ? 'text-blanco/80' : 'text-negro/70'}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
