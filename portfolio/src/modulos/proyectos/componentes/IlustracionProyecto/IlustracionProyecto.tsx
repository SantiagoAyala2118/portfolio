import type { ReactNode } from 'react'
import { unirClases } from '../../../../compartido'
import type { TipoIlustracion } from '../../dominio/tipos'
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

interface PropiedadesIlustracionProyecto {
  tipo: TipoIlustracion
  /** Captura real: si existe, reemplaza a la ilustración generada. */
  imagen?: string
  className?: string
}

/**
 * Vista isométrica de una interfaz, generada solo con CSS (sin imágenes).
 * Toma el color de acento del tema activo, así que cambia con cada integrante.
 */
export function IlustracionProyecto({ tipo, imagen, className }: PropiedadesIlustracionProyecto) {
  if (imagen) {
    return (
      <span className={unirClases(estilos.ilustracion, className)}>
        <img src={imagen} alt="" className={estilos.imagen} loading="lazy" decoding="async" />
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
