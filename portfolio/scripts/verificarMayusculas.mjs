/**
 * Verifica que cada import relativo de src/ coincida EXACTAMENTE (mayúsculas
 * incluidas) con el archivo en disco.
 *
 * Windows y macOS no distinguen mayúsculas; Linux (el servidor de build) sí.
 * Un "./Modal" que apunta a "modal.tsx" compila en tu PC y rompe al publicar.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const carpetaFuente = join(raiz, 'src')
const extensionesFuente = /\.(tsx?|css)$/
const patronImport = /(?:from\s+|import\s*\(?\s*)['"](\.{1,2}\/[^'"]+)['"]/g
const sufijos = ['', '.ts', '.tsx', '/index.ts', '/index.tsx']

const listarArchivos = (carpeta) =>
  readdirSync(carpeta, { withFileTypes: true }).flatMap((entrada) => {
    const ruta = join(carpeta, entrada.name)
    if (entrada.isDirectory()) return listarArchivos(ruta)
    return extensionesFuente.test(entrada.name) ? [ruta] : []
  })

/** Recorre la ruta segmento a segmento comparando nombres exactos. */
const existeConMayusculasExactas = (rutaAbsoluta) => {
  const segmentos = relative(raiz, rutaAbsoluta).split(sep)
  let actual = raiz
  for (const segmento of segmentos) {
    let entradas
    try {
      entradas = readdirSync(actual)
    } catch {
      return false
    }
    if (!entradas.includes(segmento)) return false
    actual = join(actual, segmento)
  }
  return statSync(actual).isFile()
}

const errores = []
for (const archivo of listarArchivos(carpetaFuente)) {
  const contenido = readFileSync(archivo, 'utf8')
  for (const [, especificador] of contenido.matchAll(patronImport)) {
    const base = resolve(dirname(archivo), especificador.split('?')[0])
    const resuelve = sufijos.some((sufijo) => existeConMayusculasExactas(base + sufijo))
    if (!resuelve) errores.push(`${relative(raiz, archivo)} → "${especificador}"`)
  }
}

if (errores.length > 0) {
  console.error('\n✖ Imports que no coinciden exactamente con un archivo (revisá mayúsculas):')
  for (const error of errores) console.error(`  - ${error}`)
  process.exit(1)
}

console.log('✔ Todos los imports relativos coinciden con los archivos en disco')
