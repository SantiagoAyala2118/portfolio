/**
 * Estilos de ilustración generada (en CSS) que se usan mientras un proyecto
 * no tiene captura real. Inspirados en vistas isométricas de interfaces.
 */
export type TipoIlustracion = 'interfaz' | 'datos' | 'iconos' | 'gestion'

/** Capturas reales: ocupan el mismo plano inclinado que la ilustración. */
export interface CapturasProyecto {
  /** `movil`: pantallas verticales en mosaico. `web`: pantallas apaisadas, o una sola en grande. */
  formato: 'movil' | 'web'
  imagenes: string[]
}

export interface PuntoDetalle {
  titulo: string
  texto: string
}

/** Sección del modal: un párrafo y, si hace falta, una lista de puntos. */
export interface SeccionDetalle {
  texto: string
  puntos?: PuntoDetalle[]
}

/** Contenido del modal de detalle. */
export interface DetalleProyecto {
  problema: SeccionDetalle
  solucion: SeccionDetalle
  arquitectura: SeccionDetalle
  tecnologias: string[]
}

export interface Proyecto {
  id: string
  titulo: string
  /** Una línea que aparece bajo el título en la tarjeta. */
  resumen: string
  etiquetas: string[]
  ilustracion: TipoIlustracion
  /** Capturas del proyecto. Si faltan, se muestra la ilustración. */
  capturas?: CapturasProyecto
  /** Enlace directo al repositorio en GitHub, si es público. */
  repositorio?: string
  /** Muestra un aviso en lugar del enlace, para explicar por qué no está. */
  repositorioPrivado?: boolean
  /** Lo hizo el equipo completo: el modal no lo atribuye a una sola persona. */
  enEquipo?: boolean
  /** Enlace al proyecto publicado, si está en línea. */
  sitio?: string
  detalle: DetalleProyecto
}
