import type { ComponentProps } from 'react'

/** Contenedor estándar de sección: ancho máximo y espaciado consistente */
export function Section({ className = '', children, ...props }: ComponentProps<'section'>) {
  return (
    <section className={`relative px-5 py-20 sm:px-8 lg:py-28 ${className}`} {...props}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  )
}
