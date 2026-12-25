/**
 * Estilos de ilustración generada (en CSS) que se usan mientras un proyecto
 * no tiene captura real. Inspirados en vistas isométricas de interfaces.
 */
export type TipoIlustracion = 'interfaz' | 'datos' | 'iconos' | 'gestion'

/** Contenido del modal de detalle. */
export interface DetalleProyecto {
  problema: string
  solucion: string
  arquitectura: string
  tecnologias: string[]
}

export interface Proyecto {
  id: string
  titulo: string
  /** Una línea que aparece bajo el título en la tarjeta. */
  resumen: string
  etiquetas: string[]
  ilustracion: TipoIlustracion
  /** Captura real del proyecto. Si falta, se muestra la ilustración. */
  imagen?: string
  /** Enlace directo al repositorio en GitHub, si es público. */
  repositorio?: string
  /** Enlace al proyecto publicado, si está en línea. */
  sitio?: string
  detalle: DetalleProyecto
}
