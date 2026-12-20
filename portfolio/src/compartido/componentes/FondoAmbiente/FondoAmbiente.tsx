import estilos from './FondoAmbiente.module.css'

/**
 * Luz ambiente de todo el sitio: dos resplandores muy difusos con el color
 * de acento del tema activo. Es una capa fija y estática (sin animación),
 * así que la GPU la compone una sola vez.
 */
export function FondoAmbiente() {
  return <div className={estilos.fondo} aria-hidden="true" />
}
