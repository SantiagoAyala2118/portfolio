import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { useNavegacionConTransicion } from '../hooks/useTransicion'

interface PropiedadesEnlaceTransicion extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  ruta: string
}

const esClicSimple = (evento: MouseEvent<HTMLAnchorElement>) =>
  evento.button === 0 && !evento.metaKey && !evento.ctrlKey && !evento.shiftKey && !evento.altKey

/**
 * Enlace real (`<a href>`) que, ante un clic simple, navega con cortina en la
 * MISMA pestaña. Ctrl/Cmd + clic sigue abriendo una pestaña nueva, como
 * espera cualquier usuario.
 */
export function EnlaceTransicion({ ruta, onClick, children, ...resto }: PropiedadesEnlaceTransicion) {
  const { navegarA } = useNavegacionConTransicion()

  const alHacerClic = (evento: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(evento)
    if (evento.defaultPrevented || !esClicSimple(evento)) return
    evento.preventDefault()
    navegarA(ruta)
  }

  return (
    <a href={ruta} onClick={alHacerClic} {...resto}>
      {children}
    </a>
  )
}
