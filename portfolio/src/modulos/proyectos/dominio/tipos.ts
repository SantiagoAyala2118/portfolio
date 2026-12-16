export interface Proyecto {
  id: string
  titulo: string
  categoria: string
  anio: number
  /** Mientras sea `false`, el botón muestra el aviso de "no disponible". */
  habilitado: boolean
}
