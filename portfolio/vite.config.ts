import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { imagetools } from 'vite-imagetools'
import { generarPaginas } from './scripts/generarPaginas.ts'

/**
 * Ancho máximo (px) de las imágenes de cada carpeta de `src/`.
 * Se convierten a WebP en tiempo de compilación sin tocar los originales
 * (las fotos pesan ~1.8 MB en PNG), así el proceso es reproducible y los
 * archivos fuente quedan intactos. Nunca se agrandan.
 */
const anchoPorCarpeta = { integrantes: '1000', capturas: '1400' }

const optimizarImagen = (url: URL) => {
  const regla = Object.entries(anchoPorCarpeta).find(([carpeta]) => url.pathname.includes(`/${carpeta}/`))
  return new URLSearchParams(regla && { format: 'webp', w: regla[1], quality: '78' })
}

/**
 * Política de seguridad de contenido (CSP): todo está prohibido salvo lo que
 * se habilita acá, y siempre desde el propio sitio. Si se agrega un tipo de
 * recurso nuevo (video, iframe, formulario) hay que sumar su directiva.
 * - `style-src 'unsafe-inline'`: React y Motion animan con estilos en línea.
 * - `data:`: el grano de película es un SVG embebido y Vite puede embeber
 *   archivos chicos.
 */
const politicaSeguridad = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ')

const marcadorCharset = '<meta charset="UTF-8" />'

/**
 * Inyecta la CSP como <meta> en el index.html, SOLO al compilar: en
 * desarrollo Vite usa scripts en línea para la recarga en caliente.
 * Ir en el HTML (y no como cabecera HTTP) la hace funcionar en cualquier
 * hosting, incluso donde no se pueden configurar cabeceras. La excepción es
 * `frame-ancestors`, que solo vale como cabecera y está en public/_headers.
 * Va justo después del charset: una CSP en <meta> solo protege lo que
 * aparece DESPUÉS de ella, así que debe preceder a todos los scripts.
 */
const inyectarPoliticaSeguridad = (): Plugin => ({
  name: 'inyectar-politica-seguridad',
  apply: 'build',
  transformIndexHtml: (html) => {
    if (!html.includes(marcadorCharset)) {
      throw new Error(`index.html debe contener ${marcadorCharset} para inyectar la CSP`)
    }
    const etiqueta = `<meta http-equiv="Content-Security-Policy" content="${politicaSeguridad}" />`
    return html.replace(marcadorCharset, `${marcadorCharset}\n    ${etiqueta}`)
  },
})

export default defineConfig({
  plugins: [
    react(),
    imagetools({ defaultDirectives: optimizarImagen }),
    inyectarPoliticaSeguridad(),
    generarPaginas(),
  ],
})
