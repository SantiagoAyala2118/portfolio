/**
 * Control de seguridad del build (se ejecuta solo después de `npm run build`).
 *
 * Si algo de esto falla, el build termina con error y NO se publica:
 * - La CSP existe, precede a todo recurso y conserva sus directivas clave.
 * - `_headers` conserva las cabeceras HTTP de seguridad.
 * - El HTML no carga nada de otro dominio ni tiene scripts en línea.
 * - Solo se publican tipos de archivo esperados (sin mapas de código ni .env).
 * - Ningún archivo contiene claves con formato conocido.
 *
 * Uso: node scripts/verificarSeguridad.mjs [carpeta]   (por defecto, dist)
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const carpetaBuild = resolve(raiz, process.argv[2] ?? 'dist')

const extensionesPermitidas = new Set(['.html', '.js', '.css', '.webp', '.woff2', '.svg', '.txt'])
const extensionesDeTexto = new Set(['.html', '.js', '.css', '.svg', '.txt'])

/** Cabeceras que lee Cloudflare: no tiene extensión y va en la raíz. */
const archivoCabeceras = '_headers'

const cabecerasObligatorias = [
  "Content-Security-Policy: frame-ancestors 'none'",
  'X-Frame-Options: DENY',
  'X-Content-Type-Options: nosniff',
  'Strict-Transport-Security: max-age=31536000',
]

const directivasObligatorias = [
  "default-src 'none'",
  "script-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
]

const patronesDeClave = {
  'clave de AWS': /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/,
  'clave privada': /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  'token de GitHub': /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{50,})/,
  'clave de Google': /\bAIza[0-9A-Za-z_-]{35}\b/,
  'clave secreta (sk-)': /\bsk-[A-Za-z0-9_-]{24,}/,
  'token de Slack': /\bxox[abprs]-[A-Za-z0-9-]{10,}/,
}

const listarArchivos = (carpeta) =>
  readdirSync(carpeta, { withFileTypes: true }).flatMap((entrada) => {
    const ruta = join(carpeta, entrada.name)
    return entrada.isDirectory() ? listarArchivos(ruta) : [ruta]
  })

const revisarPolitica = (html) => {
  const etiqueta = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)"/)
  if (!etiqueta) return ['index.html no tiene la política de seguridad (CSP)']

  const directivas = etiqueta[1].split(';').map((directiva) => directiva.trim())
  const faltantes = directivasObligatorias
    .filter((directiva) => !directivas.includes(directiva))
    .map((directiva) => `la CSP perdió la directiva ${directiva}`)

  const primerRecurso = html.search(/<(?:script|link|style)\b/)
  const llegaTarde = primerRecurso !== -1 && primerRecurso < etiqueta.index
  return llegaTarde ? [...faltantes, 'la CSP debe ir antes de cualquier script, link o style'] : faltantes
}

/** Las cabeceras deben estar en la regla `/*`, que alcanza a todo el sitio. */
const revisarCabeceras = () => {
  const ruta = join(carpetaBuild, archivoCabeceras)
  if (!existsSync(ruta)) return [`falta ${archivoCabeceras}, con las cabeceras de seguridad`]

  const lineas = readFileSync(ruta, 'utf8').split(/\r?\n/)
  const inicio = lineas.indexOf('/*') + 1
  const largo = lineas.slice(inicio).findIndex((linea) => /^\S/.test(linea))
  const regla = inicio === 0 ? [] : lineas.slice(inicio, largo === -1 ? undefined : inicio + largo)
  const definidas = regla.map((linea) => linea.trim())
  return cabecerasObligatorias
    .filter((cabecera) => !definidas.includes(cabecera))
    .map((cabecera) => `${archivoCabeceras} no tiene la cabecera exacta ${cabecera} (si la cambiaste a propósito, actualiza cabecerasObligatorias)`)
}

const revisarRecursos = (html) => {
  const etiquetas = html.match(/<(?:script|link|img|iframe)\b[^>]*>/g) ?? []
  const externas = etiquetas
    .filter((etiqueta) => /\b(?:src|href)="(?:[a-z]+:)?\/\//i.test(etiqueta))
    .map((etiqueta) => `index.html carga un recurso externo: ${etiqueta}`)
  const enLinea = etiquetas
    .filter((etiqueta) => etiqueta.startsWith('<script') && !/\bsrc=/.test(etiqueta))
    .map(() => 'index.html tiene un script en línea, que la CSP bloquearía')
  return [...externas, ...enLinea]
}

const revisarArchivo = (ruta) => {
  const nombre = relative(carpetaBuild, ruta)
  const extension = extname(ruta)
  const esCabeceras = nombre === archivoCabeceras
  if (!esCabeceras && !extensionesPermitidas.has(extension)) {
    return [`archivo inesperado en el build: ${nombre} (se permiten en extensionesPermitidas)`]
  }
  if (!esCabeceras && !extensionesDeTexto.has(extension)) return []

  const contenido = readFileSync(ruta, 'utf8')
  // Se informa el tipo y el archivo, nunca el valor encontrado.
  return Object.entries(patronesDeClave)
    .filter(([, patron]) => patron.test(contenido))
    .map(([tipo]) => `${nombre} contiene una posible ${tipo}`)
}

const html = readFileSync(join(carpetaBuild, 'index.html'), 'utf8')
const archivos = listarArchivos(carpetaBuild)
const errores = [
  ...revisarPolitica(html),
  ...revisarCabeceras(),
  ...revisarRecursos(html),
  ...archivos.flatMap(revisarArchivo),
]

if (errores.length > 0) {
  console.error('\n✖ El build no pasó el control de seguridad:')
  for (const error of errores) console.error(`  - ${error}`)
  process.exit(1)
}

console.log(`✔ Control de seguridad superado (${archivos.length} archivos revisados)`)
