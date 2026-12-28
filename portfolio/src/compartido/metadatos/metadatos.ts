import { datosEstudio } from '../configuracion/datosEstudio.ts'

/** Página que los buscadores pueden mostrar. */
export interface PaginaPublica {
  ruta: string
  /** Sin título es la portada, que se presenta con el nombre del equipo. */
  titulo?: string
  descripcion?: string
}

export interface Metadatos {
  titulo: string
  descripcion: string
  direccion: string
}

/** Título de la pestaña: "Sección — Nombre del estudio". */
export const crearTitulo = (titulo?: string) =>
  titulo ? `${titulo} — ${datosEstudio.nombre}` : `${datosEstudio.nombre} — ${datosEstudio.descripcionCorta}`

/**
 * Metadatos de una página. Los comparten el build, que los escribe en el
 * HTML, y la app, que los actualiza al navegar: así nunca difieren.
 */
export const crearMetadatos = ({ ruta, titulo, descripcion }: PaginaPublica): Metadatos => ({
  titulo: crearTitulo(titulo),
  descripcion: descripcion ?? datosEstudio.descripcion,
  direccion: new URL(ruta, datosEstudio.direccion).href,
})
