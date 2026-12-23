import { motion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1] as const

interface WavesProps {
  /** dark: sobre fondo azul (ola clara abajo) · light: sobre fondo blanco (ola azul abajo) */
  tone?: 'dark' | 'light'
  className?: string
}

/** Olas de la Plantilla 01: entran barriendo desde la izquierda y luego se mueven como el mar */
export function Waves({ tone = 'dark', className = '' }: WavesProps) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`}>
      <svg viewBox="0 840 1920 240" preserveAspectRatio="xMidYMax slice" className="block h-[max(12.5vw,90px)] w-full">
        <defs>
          <linearGradient id="ola-clara" x1="-130" x2="2774" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f3f5f8" />
            <stop offset="1" stopColor="#d8e0e7" />
          </linearGradient>
        </defs>

        {/* Ola celeste */}
        <motion.g initial={{ x: -1900 }} animate={{ x: 0 }} transition={{ duration: 1.4, ease }}>
          <motion.path
            fill="var(--color-celeste)"
            animate={{ x: [0, -140, 0], y: [0, 14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
            d="M3384.9,732.4c-54.9-33.8-143.8-45.1-227.1-52.6-330.2-29.8-669.9-30.2-1000.4-1.2-62.6,5.5-135.3,16.6-156.2,48.1-19.3,29.1,18.4,61,66.6,78.6,48.1,17.6,106.2,25.9,156.8,41.5,163.3,50.3,207.1,182.4,86,258.9-121.1,76.6-375.5,77.6-498.8,2-104.1-63.8-121.4-167.4-262.9-206.4-133.3-36.7-296.9,8.3-401.4,65.3-104.5,57-187.8,128.7-322.4,164.2-123.5,32.5-270.8,28.5-405.1,11.6-134.3-16.9-262.6-45.6-397.5-61-134.9-15.4-283.4-16-402.8,20.6-119.3,36.6-194.9,118.7-139.5,185.3l-138.6,29.6c-53.7-5.8-104.2,24.3-99.7,53.1,4.5,28.8,49.8,52.2,100.8,62.7,51,10.6,107.3,10.8,162.1,10.9,1183.3,1.9,2366.7,3.8,3550,5.7,62.90.1,134-1.6,175.6-26.5,27-16.1,35-38.4,42-59.6,50.5-152.6,101.1-305.2,151.6-457.9,19.6-59.2,35-127.4-39.2-173.1Z"
          />
        </motion.g>

        {/* Ola de abajo (clara sobre azul, azul sobre blanco) */}
        <motion.g initial={{ x: -400 }} animate={{ x: 0 }} transition={{ duration: 1.4, delay: 0.15, ease }}>
          <motion.path
            fill={tone === 'dark' ? 'url(#ola-clara)' : 'var(--color-azul)'}
            animate={{ x: [0, 90, 0], y: [0, -10, 0] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
            d="M2328.2,855.4c0,59.6-33.2,122.3-98.8,152.4-83,38-189.2,13.5-274.9-20.7-85.7-34.2-171-78.5-267.2-78.6-162.5-0.1-283.2,124-442.1,150.9-139.5,23.6-278.3-31.1-416.9-57.7-186-35.7-387.5-19.5-560.4,45-172.9,64.5-316.1,177-398.2,312.7,840.5,39.8,1683.6,45.3,2524.8,16.5,60.4-2.1,121.6-4.4,179-19.2,57.4-14.8,111.5-43.8,137.7-86.5,17.1-27.9,21.2-59.4,25.1-90.3,10.7-84.8,21.3-169.7,32-254.5,7.6-60.1,14-124.7-24-177.3-39.6-54.8-120.9-84.4-200.8-90.4-58.2-4.3-293.3,29-293.3,29,0,0,77.8,89.1,77.8,168.6Z"
          />
        </motion.g>
      </svg>
    </div>
  )
}
