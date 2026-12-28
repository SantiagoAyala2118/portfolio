import { useEffect } from 'react'
import { crearMetadatos, crearTitulo, type PaginaPublica } from '../metadatos/metadatos'

/**
 * Mantiene el título, la descripción y la dirección oficial al navegar sin
 * recargar. Sin página no hace nada: se ocupa otro componente.
 */
export const useMetadatosDocumento = (pagina?: PaginaPublica) => {
  const { ruta, titulo, descripcion } = pagina ?? {}

  useEffect(() => {
    if (!ruta) return
    const metadatos = crearMetadatos({ ruta, titulo, descripcion })
    document.title = metadatos.titulo
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadatos.descripcion)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', metadatos.direccion)
  }, [ruta, titulo, descripcion])
}

/** Para páginas que no deben aparecer en buscadores, como el error 404. */
export const useDocumentoSinIndexar = (titulo: string) => {
  useEffect(() => {
    document.title = crearTitulo(titulo)
    const etiqueta = document.createElement('meta')
    etiqueta.name = 'robots'
    etiqueta.content = 'noindex'
    document.head.append(etiqueta)
    return () => etiqueta.remove()
  }, [titulo])
}
