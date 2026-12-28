/**
 * Plugin de Vite que deja el sitio listo para buscadores y redes.
 *
 * WhatsApp, LinkedIn y otros no ejecutan JavaScript: solo leen el HTML. Por
 * eso, al compilar, cada perfil recibe su propio archivo con su título, su
 * descripción y su vista previa. Cloudflare lo sirve en la ruta del perfil,
 * y React toma el control igual que en la portada.
 *
 * También genera sitemap.xml y robots.txt con la dirección oficial.
 * Un integrante nuevo se suma solo, a partir de presentaciones.ts.
 */
import type { Plugin } from 'vite'
import { datosEstudio } from '../src/compartido/configuracion/datosEstudio.ts'
import { crearMetadatos, type PaginaPublica } from '../src/compartido/metadatos/metadatos.ts'
import { presentaciones } from '../src/modulos/integrantes/datos/presentaciones.ts'
import { crearPaginaDeIntegrante } from '../src/modulos/integrantes/dominio/presentacion.ts'
import { rutas } from '../src/modulos/navegacion/rutas.ts'

const marcador = '<!-- metadatos -->'

const portada: PaginaPublica = { ruta: rutas.inicio() }
const perfiles = Object.values(presentaciones).map(crearPaginaDeIntegrante)

/** Está en public/. Debe ser JPG: varias redes no muestran WebP ni SVG. */
const vistaPrevia = {
  direccion: new URL('/vista-previa.jpg', datosEstudio.direccion).href,
  ancho: '1200',
  alto: '630',
}

const escapar = (texto: string) =>
  texto.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

const crearEtiquetas = (pagina: PaginaPublica) => {
  const { titulo, descripcion, direccion } = crearMetadatos(pagina)
  const abiertas = {
    'og:type': 'website',
    'og:site_name': datosEstudio.nombre,
    'og:locale': 'es_AR',
    'og:title': titulo,
    'og:description': descripcion,
    'og:url': direccion,
    'og:image': vistaPrevia.direccion,
    'og:image:width': vistaPrevia.ancho,
    'og:image:height': vistaPrevia.alto,
    'og:image:alt': `${datosEstudio.nombre}: ${datosEstudio.descripcionCorta}`,
  }
  return [
    `<title>${escapar(titulo)}</title>`,
    `<meta name="description" content="${escapar(descripcion)}" />`,
    `<link rel="canonical" href="${escapar(direccion)}" />`,
    ...Object.entries(abiertas).map(([clave, valor]) => `<meta property="${clave}" content="${escapar(valor)}" />`),
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join('\n    ')
}

const crearSitemap = () => {
  const direcciones = [portada, ...perfiles].map((pagina) => `  <url><loc>${escapar(crearMetadatos(pagina).direccion)}</loc></url>`)
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...direcciones,
    '</urlset>',
    '',
  ].join('\n')
}

const crearRobots = () =>
  ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('/sitemap.xml', datosEstudio.direccion).href}`, ''].join('\n')

export const generarPaginas = (): Plugin => ({
  name: 'generar-paginas',
  // Al final: necesita el index.html ya terminado por Vite.
  enforce: 'post',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => {
      if (!html.includes(marcador)) throw new Error(`index.html debe contener ${marcador} para agregar los metadatos`)
      return html.replace(marcador, () => crearEtiquetas(portada))
    },
  },
  generateBundle(_opciones, archivos) {
    const indice = archivos['index.html']
    const html = indice?.type === 'asset' ? String(indice.source) : ''
    const etiquetasPortada = crearEtiquetas(portada)
    if (!html.includes(etiquetasPortada)) throw new Error('No se encontraron los metadatos en el index.html compilado')

    for (const perfil of perfiles) {
      this.emitFile({
        type: 'asset',
        fileName: `${perfil.ruta.slice(1)}.html`,
        source: html.replace(etiquetasPortada, () => crearEtiquetas(perfil)),
      })
    }
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: crearSitemap() })
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: crearRobots() })
  },
})
