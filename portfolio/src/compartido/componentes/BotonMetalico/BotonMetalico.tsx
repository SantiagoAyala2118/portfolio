import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { unirClases } from '../../utilidades/clases'
import estilos from './BotonMetalico.module.css'

type Variante = 'solido' | 'contorno'

interface PropiedadesComunes {
  children: ReactNode
  variante?: Variante
  icono?: ReactNode
  className?: string
}

type PropiedadesComoBoton = PropiedadesComunes &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof PropiedadesComunes> & { href?: undefined }

type PropiedadesComoEnlace = PropiedadesComunes &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof PropiedadesComunes> & { href: string }

export type PropiedadesBotonMetalico = PropiedadesComoBoton | PropiedadesComoEnlace

const esEnlace = (propiedades: PropiedadesBotonMetalico): propiedades is PropiedadesComoEnlace =>
  typeof propiedades.href === 'string'

/**
 * Botón con acabado metálico. Se renderiza como `<a>` si recibe `href`
 * y como `<button>` en caso contrario (misma apariencia, semántica correcta).
 */
export function BotonMetalico(propiedades: PropiedadesBotonMetalico) {
  const { children, variante = 'solido', icono, className, ...resto } = propiedades
  const clases = unirClases(estilos.boton, estilos[variante], className)
  const contenido = (
    <>
      <span className={estilos.brillo} aria-hidden="true" />
      <span className={estilos.texto}>{children}</span>
      {icono && <span className={estilos.icono}>{icono}</span>}
    </>
  )

  if (esEnlace(propiedades)) {
    return (
      <a className={clases} {...(resto as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {contenido}
      </a>
    )
  }

  return (
    <button type="button" className={clases} {...(resto as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {contenido}
    </button>
  )
}
