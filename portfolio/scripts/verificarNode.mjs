/**
 * Corta el build con un mensaje claro si la versión de Node es más vieja
 * que la mínima declarada en package.json ("engines.node").
 *
 * Sin este chequeo, un servidor de build con Node viejo falla con errores
 * crípticos de dependencias (react-router exige Node >= 22.22).
 */
import { readFileSync } from 'node:fs'

const paquete = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const requisito = paquete.engines?.node ?? ''
const minima = requisito.match(/(\d+)\.(\d+)\.(\d+)/)?.slice(1).map(Number)
const actual = process.versions.node.split('.').map(Number)

const esMenor = (a, b) => {
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] < b[i]
  return false
}

if (minima && esMenor(actual, minima)) {
  console.error(
    `\n✖ Node ${process.versions.node} es demasiado viejo: este proyecto necesita Node ${requisito}.\n` +
      '  Usá la versión indicada en .nvmrc (por ejemplo: "nvm install && nvm use").\n',
  )
  process.exit(1)
}

console.log(`✔ Node ${process.versions.node} cumple con ${requisito}`)
