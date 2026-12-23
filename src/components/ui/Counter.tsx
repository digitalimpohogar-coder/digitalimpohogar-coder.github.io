import { animate, useInView } from 'motion/react'
import { useEffect, useRef } from 'react'

interface CounterProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

const format = (n: number, decimals: number) =>
  n.toLocaleString('es-CR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** Número que cuenta desde 0 cuando entra en pantalla */
export function Counter({ value, decimals = 0, prefix = '', suffix = '', duration = 1.8, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  useEffect(() => {
    const node = ref.current
    if (!node || !inView) return
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (node.textContent = `${prefix}${format(v, decimals)}${suffix}`),
    })
    return () => controls.stop()
  }, [inView, value, decimals, prefix, suffix, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {format(0, decimals)}
      {suffix}
    </span>
  )
}
