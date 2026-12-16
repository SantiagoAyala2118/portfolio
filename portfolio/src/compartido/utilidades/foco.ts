import type { KeyboardEvent as EventoTecladoReact } from 'react'

const selectorEnfocables =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'

/** Mantiene el foco del teclado dentro de `contenedor` (diálogos accesibles). */
export const atraparFoco = (evento: KeyboardEvent | EventoTecladoReact, contenedor: HTMLElement | null) => {
  if (evento.key !== 'Tab' || !contenedor) return
  const enfocables = Array.from(contenedor.querySelectorAll<HTMLElement>(selectorEnfocables))
  if (enfocables.length === 0) return
  const primero = enfocables[0]
  const ultimo = enfocables[enfocables.length - 1]
  const activo = document.activeElement

  if (evento.shiftKey && (activo === primero || activo === contenedor)) {
    evento.preventDefault()
    ultimo.focus()
  } else if (!evento.shiftKey && activo === ultimo) {
    evento.preventDefault()
    primero.focus()
  }
}
