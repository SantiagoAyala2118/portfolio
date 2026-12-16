import { m } from 'motion/react'
import { formatearIndice, IconoCandado, IconoFlechaDiagonal, variantesAparecer } from '../../../../compartido'
import type { Proyecto } from '../../dominio/tipos'
import estilos from './TarjetaProyecto.module.css'

interface PropiedadesTarjetaProyecto {
  proyecto: Proyecto
  posicion: number
  alSeleccionar: (proyecto: Proyecto) => void
}

/** Botón de proyecto (componente de presentación: no decide qué pasa al hacer clic). */
export function TarjetaProyecto({ proyecto, posicion, alSeleccionar }: PropiedadesTarjetaProyecto) {
  return (
    <m.li variants={variantesAparecer}>
      <button
        type="button"
        className={estilos.tarjeta}
        onClick={() => alSeleccionar(proyecto)}
        aria-haspopup={proyecto.habilitado ? undefined : 'dialog'}
      >
        <span className={estilos.cabecera}>
          <span className="etiqueta-meta">P.{formatearIndice(posicion)}</span>
          {!proyecto.habilitado && (
            <span className={estilos.estado}>
              <IconoCandado width={13} height={13} /> Próximamente
            </span>
          )}
        </span>
        <span className={estilos.titulo}>{proyecto.titulo}</span>
        <span className={estilos.pie}>
          <span>{proyecto.categoria}</span>
          <span className={estilos.anio}>{proyecto.anio}</span>
          <span className={estilos.flecha} aria-hidden="true">
            <IconoFlechaDiagonal />
          </span>
        </span>
      </button>
    </m.li>
  )
}
