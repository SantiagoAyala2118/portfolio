import { m } from 'motion/react'
import { IconoCarpeta, variantesAparecer } from '../../../../compartido'
import type { Proyecto } from '../../dominio/tipos'
import { IlustracionProyecto } from '../IlustracionProyecto/IlustracionProyecto'
import estilos from './TarjetaProyecto.module.css'

interface PropiedadesTarjetaProyecto {
  proyecto: Proyecto
  alSeleccionar: (proyecto: Proyecto) => void
}

/**
 * Tarjeta de proyecto: vista previa arriba; carpeta, título, resumen y
 * etiquetas abajo. Es de presentación: no decide qué pasa al hacer clic.
 */
export function TarjetaProyecto({ proyecto, alSeleccionar }: PropiedadesTarjetaProyecto) {
  return (
    <m.li variants={variantesAparecer}>
      <button
        type="button"
        className={estilos.tarjeta}
        onClick={() => alSeleccionar(proyecto)}
        aria-haspopup="dialog"
      >
        <IlustracionProyecto tipo={proyecto.ilustracion} capturas={proyecto.capturas} className={estilos.vista} />
        <span className={estilos.cuerpo}>
          <span className={estilos.cabecera}>
            <IconoCarpeta width={17} height={17} className={estilos.carpeta} />
            <span className={estilos.titulo}>{proyecto.titulo}</span>
          </span>
          <span className={estilos.resumen}>{proyecto.resumen}</span>
          <span className={estilos.etiquetas}>
            {proyecto.etiquetas.map((etiqueta) => (
              <span key={etiqueta} className={estilos.etiqueta}>
                {etiqueta}
              </span>
            ))}
          </span>
        </span>
      </button>
    </m.li>
  )
}
