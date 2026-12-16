import { m } from 'motion/react'
import type { ReactNode } from 'react'
import { variantesAparecer, vistaUnaVez } from '../../animaciones/configuracion'

interface PropiedadesRevelar {
  children: ReactNode
  className?: string
  /** Retraso en segundos. */
  retraso?: number
}

/** Envoltorio genérico que aparece suavemente al entrar en pantalla. */
export function Revelar({ children, className, retraso = 0 }: PropiedadesRevelar) {
  return (
    <m.div
      className={className}
      initial="oculto"
      whileInView="visible"
      viewport={vistaUnaVez}
      variants={variantesAparecer}
      custom={retraso}
    >
      {children}
    </m.div>
  )
}
