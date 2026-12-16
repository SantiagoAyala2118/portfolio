import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { useDesplazamiento } from '../../../nucleo/desplazamiento'

/**
 * Tras cada cambio de ruta: lleva al ancla indicada o al inicio de la página.
 * Ocurre bajo la cortina, por eso es instantáneo.
 */
export function RestauradorDesplazamiento() {
  const { pathname, hash } = useLocation()
  const { irA } = useDesplazamiento()

  useEffect(() => {
    const cuadro = requestAnimationFrame(() => irA(hash || 0, { inmediato: true }))
    return () => cancelAnimationFrame(cuadro)
  }, [pathname, hash, irA])

  return null
}
