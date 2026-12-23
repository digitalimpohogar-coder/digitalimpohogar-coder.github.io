import { motion, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { t } from '../../i18n'

interface TypewriterProps {
  text: string
  /** Milisegundos por letra */
  speed?: number
  className?: string
}

/** Escribe el texto letra por letra, como una máquina de escribir, cuando aparece en pantalla */
export function Typewriter({ text: original, speed = 22, className = '' }: TypewriterProps) {
  const text = t(original)
  const ref = useRef<HTMLParagraphElement>(null)
  const inView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const timer = setInterval(() => setCount((c) => (c < text.length ? c + 1 : c)), speed)
    return () => clearInterval(timer)
  }, [inView, text, speed])

  const done = count >= text.length

  return (
    <p ref={ref} className={`relative ${className}`} aria-label={text}>
      {/* Texto invisible que reserva el espacio para que nada salte */}
      <span aria-hidden className="invisible">
        {text}
      </span>
      <span aria-hidden className="absolute inset-0">
        {text.slice(0, count)}
        <motion.span
          className="ml-0.5 inline-block h-[1.1em] w-0.5 translate-y-[0.2em] bg-celeste"
          animate={{ opacity: done ? [1, 0, 1] : 1 }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      </span>
    </p>
  )
}
