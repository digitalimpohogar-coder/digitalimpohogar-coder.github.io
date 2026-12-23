import { motion } from 'motion/react'

/** Los dos círculos naranja + amarillo que acompañan cada diapositiva */
export function AccentDots({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`flex gap-2 ${className}`}>
      {['bg-naranja', 'bg-amarillo'].map((color, i) => (
        <motion.span
          key={color}
          className={`block size-5 rounded-full sm:size-6 ${color}`}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          animate={{ y: [0, -6, 0] }}
          transition={{
            scale: { type: 'spring', stiffness: 260, damping: 14, delay: 0.2 + i * 0.12 },
            y: { duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 },
          }}
        />
      ))}
    </div>
  )
}
