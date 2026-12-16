import estilos from './GranoPelicula.module.css'

/**
 * Textura de grano muy sutil sobre todo el sitio (acabado "metal / film").
 * Es un SVG estático generado por el navegador: cero peticiones de red.
 */
export function GranoPelicula() {
  return <div className={estilos.grano} aria-hidden="true" />
}
