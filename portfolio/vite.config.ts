import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { imagetools } from 'vite-imagetools'

/**
 * Las fotos de `src/integrantes` pesan ~1.8 MB cada una en PNG.
 * Se convierten a WebP en tiempo de compilación sin tocar los originales,
 * así el proceso es reproducible y los archivos fuente quedan intactos.
 */
const esFotoDeIntegrante = (url: URL) => url.pathname.includes('/integrantes/')

/**
 * Política de seguridad de contenido (CSP): el navegador solo ejecuta y
 * carga recursos del propio sitio.
 * - `style-src 'unsafe-inline'`: React y Motion animan con estilos en línea.
 * - `data:`: el grano de película es un SVG embebido y Vite puede embeber
 *   archivos chicos.
 */
const politicaSeguridad = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ')

const marcadorCharset = '<meta charset="UTF-8" />'

/**
 * Inyecta la CSP como <meta> en el index.html, SOLO al compilar: en
 * desarrollo Vite usa scripts en línea para la recarga en caliente.
 * Ir en el HTML (y no como cabecera HTTP) la hace funcionar en cualquier
 * hosting, incluso donde no se pueden configurar cabeceras.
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
    imagetools({
      defaultDirectives: (url) =>
        esFotoDeIntegrante(url)
          ? new URLSearchParams({ format: 'webp', w: '1000', quality: '78' })
          : new URLSearchParams(),
    }),
    inyectarPoliticaSeguridad(),
  ],
})
