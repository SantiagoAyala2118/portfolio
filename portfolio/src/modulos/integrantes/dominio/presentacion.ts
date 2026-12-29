import type { PaginaPublica } from '../../../compartido/metadatos/metadatos.ts'
import { rutas } from '../../navegacion/rutas.ts'

/** Lo que identifica a un integrante, sin imágenes ni proyectos. */
export interface Presentacion {
  slug: string
  nombre: string
  apellido: string
  rol: string
  descripcion: string
}

export const crearPaginaDeIntegrante = ({ slug, nombre, apellido, rol, descripcion }: Presentacion): PaginaPublica => ({
  ruta: rutas.integrante(slug),
  titulo: `${nombre} ${apellido}`,
  descripcion: `${rol}. ${descripcion}`,
})
