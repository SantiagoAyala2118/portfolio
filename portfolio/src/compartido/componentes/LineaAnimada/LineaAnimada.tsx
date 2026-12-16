import { m } from 'motion/react'
import { variantesLinea, vistaUnaVez } from '../../animaciones/configuracion'
import { unirClases } from '../../utilidades/clases'
import estilos from './LineaAnimada.module.css'

interface PropiedadesLineaAnimada {
  className?: string
  retraso?: number
  /** Usa el color de acento del tema en lugar del color de línea. */
  acentuada?: boolean
}

/** Divisor fino que se dibuja al entrar en pantalla (estilo grilla editorial). */
export function LineaAnimada({ className, retraso = 0, acentuada = false }: PropiedadesLineaAnimada) {
  return (
    <m.span
      aria-hidden="true"
      className={unirClases(estilos.linea, acentuada && estilos.acentuada, className)}
      initial="oculto"
      whileInView="visible"
      viewport={vistaUnaVez}
      variants={variantesLinea}
      custom={retraso}
    />
  )
}
