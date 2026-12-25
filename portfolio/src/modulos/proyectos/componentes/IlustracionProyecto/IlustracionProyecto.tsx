import type { ReactNode } from 'react'
import { unirClases } from '../../../../compartido'
import type { CapturasProyecto, TipoIlustracion } from '../../dominio/tipos'
import estilos from './IlustracionProyecto.module.css'

const cantidadPaneles = 9
const cantidadIconos = 36

/** Contenido de un panel según el tipo (Estrategia: un renderizador por tipo). */
const contenidoPorTipo: Record<Exclude<TipoIlustracion, 'iconos'>, () => ReactNode> = {
  interfaz: () => (
    <>
      <i className={estilos.barraTitulo} />
      <i className={estilos.linea} />
      <i className={estilos.lineaCorta} />
      <i className={estilos.boton} />
    </>
  ),
  datos: () => (
    <>
      <i className={estilos.lineaCorta} />
      <span className={estilos.columnas}>
        {[40, 75, 55, 90, 65].map((alto) => (
          <i key={alto} style={{ height: `${alto}%` }} />
        ))}
      </span>
    </>
  ),
  gestion: () => (
    <>
      <i className={estilos.barraTitulo} />
      {['a', 'b', 'c'].map((clave) => (
        <span key={clave} className={estilos.tarea}>
          <i className={estilos.casilla} />
          <i className={estilos.linea} />
        </span>
      ))}
    </>
  ),
}

/**
 * Mosaico de cada formato: las pantallas se repiten hasta llenar el plano.
 * `corrimiento` desplaza cada fila para que una captura no quede debajo de
 * sí misma. Las columnas deben coincidir con las del CSS.
 */
const mosaicoPorFormato: Record<
  CapturasProyecto['formato'],
  { columnas: number; filas: number; corrimiento: number }
> = {
  movil: { columnas: 4, filas: 2, corrimiento: 2 },
  web: { columnas: 2, filas: 3, corrimiento: 0 },
}

const armarMosaico = ({ formato, imagenes }: CapturasProyecto) => {
  // Una sola pantalla web se muestra en grande, sin repetirla
  if (formato === 'web' && imagenes.length === 1) return imagenes
  const { columnas, filas, corrimiento } = mosaicoPorFormato[formato]
  return Array.from({ length: columnas * filas }, (_, posicion) => {
    const fila = Math.floor(posicion / columnas)
    return imagenes[(posicion + fila * corrimiento) % imagenes.length]
  })
}

interface PropiedadesIlustracionProyecto {
  tipo: TipoIlustracion
  /** Capturas reales: si existen, reemplazan a los paneles generados. */
  capturas?: CapturasProyecto
  className?: string
}

/**
 * Vista isométrica del proyecto: sus capturas o, si no hay, una interfaz
 * generada solo con CSS que toma el color de acento del tema activo.
 * Las dos comparten el mismo plano, así que la inclinación es idéntica.
 */
export function IlustracionProyecto({ tipo, capturas, className }: PropiedadesIlustracionProyecto) {
  if (capturas && capturas.imagenes.length > 0) {
    return (
      <span className={unirClases(estilos.ilustracion, estilos[capturas.formato], className)} aria-hidden="true">
        <span className={estilos.plano}>
          {armarMosaico(capturas).map((imagen, posicion) => (
            <img
              key={`${imagen}-${posicion}`}
              src={imagen}
              alt=""
              className={estilos.captura}
              loading="lazy"
              decoding="async"
            />
          ))}
        </span>
      </span>
    )
  }

  return (
    <span className={unirClases(estilos.ilustracion, estilos[tipo], className)} aria-hidden="true">
      <span className={estilos.plano}>
        {tipo === 'iconos'
          ? Array.from({ length: cantidadIconos }, (_, posicion) => <i key={posicion} className={estilos.icono} />)
          : Array.from({ length: cantidadPaneles }, (_, posicion) => (
              <span key={posicion} className={estilos.panel}>
                {contenidoPorTipo[tipo]()}
              </span>
            ))}
      </span>
    </span>
  )
}
