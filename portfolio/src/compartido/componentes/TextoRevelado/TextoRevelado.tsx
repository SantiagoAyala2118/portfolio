import { m } from 'motion/react'
import {
  crearVariantesContenedor,
  escalonado,
  variantesPalabra,
  vistaUnaVez,
} from '../../animaciones/configuracion'
import { unirClases } from '../../utilidades/clases'
import { separarPalabras } from '../../utilidades/formato'
import estilos from './TextoRevelado.module.css'

const componentesPorEtiqueta = {
  h1: m.h1,
  h2: m.h2,
  h3: m.h3,
  p: m.p,
  span: m.span,
} as const

export type EtiquetaTexto = keyof typeof componentesPorEtiqueta

interface PropiedadesTextoRevelado {
  texto: string
  id?: string
  como?: EtiquetaTexto
  className?: string
  /** Retraso inicial en segundos. */
  retraso?: number
  /** `true`: se anima al montar. `false`: al entrar en pantalla. */
  alMontar?: boolean
  metalico?: boolean
}

/** Revela un texto palabra por palabra desde una máscara. */
export function TextoRevelado({
  texto,
  id,
  como = 'span',
  className,
  retraso = 0,
  alMontar = false,
  metalico = false,
}: PropiedadesTextoRevelado) {
  const Componente = componentesPorEtiqueta[como] as typeof m.span
  const disparo = alMontar ? { animate: 'visible' } : { whileInView: 'visible', viewport: vistaUnaVez }

  return (
    <Componente
      id={id}
      className={unirClases(estilos.texto, className)}
      initial="oculto"
      variants={crearVariantesContenedor(escalonado.palabras, retraso)}
      {...disparo}
    >
      {/* Copia legible para lectores de pantalla; las palabras animadas se ocultan */}
      <span className="solo-lectores">{texto}</span>
      {separarPalabras(texto).map((palabra, posicion) => (
        <span key={`${palabra}-${posicion}`} aria-hidden="true">
          <span className={estilos.mascara}>
            <m.span
              className={unirClases(estilos.palabra, metalico && 'texto-metalico')}
              variants={variantesPalabra}
            >
              {palabra}
            </m.span>
          </span>{' '}
        </span>
      ))}
    </Componente>
  )
}
