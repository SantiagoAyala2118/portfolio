import { useEffect, useRef } from 'react'

/**
 * Publica la posición del puntero dentro del elemento como variables CSS
 * (`--puntero-x`, `--puntero-y`). No provoca renders: escribe directo en
 * el estilo, como mucho una vez por cuadro.
 */
export const useDestelloPuntero = <T extends HTMLElement>() => {
  const referencia = useRef<T>(null)

  useEffect(() => {
    const elemento = referencia.current
    if (!elemento || !window.matchMedia('(pointer: fine)').matches) return
    let cuadroPendiente = 0

    const alMover = (evento: PointerEvent) => {
      if (cuadroPendiente) return
      cuadroPendiente = requestAnimationFrame(() => {
        cuadroPendiente = 0
        const rectangulo = elemento.getBoundingClientRect()
        elemento.style.setProperty('--puntero-x', `${evento.clientX - rectangulo.left}px`)
        elemento.style.setProperty('--puntero-y', `${evento.clientY - rectangulo.top}px`)
      })
    }

    elemento.addEventListener('pointermove', alMover)
    return () => {
      elemento.removeEventListener('pointermove', alMover)
      cancelAnimationFrame(cuadroPendiente)
    }
  }, [])

  return referencia
}
