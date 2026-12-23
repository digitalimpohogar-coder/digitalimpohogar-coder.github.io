import type { Logo } from '../../data/content'

/** Tarjeta blanca para un logo de marca, con efecto al pasar el cursor */
export function LogoTile({ logo, className = '' }: { logo: Logo; className?: string }) {
  return (
    <div
      className={`group grid h-28 place-items-center rounded-2xl bg-blanco px-6 shadow-sm ring-1 ring-gris/50 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-azul/10 hover:ring-celeste/40 ${className}`}
    >
      <img
        src={logo.file}
        alt={logo.name}
        loading="lazy"
        className="max-h-16 max-w-full object-contain transition duration-300 group-hover:scale-105"
      />
    </div>
  )
}
