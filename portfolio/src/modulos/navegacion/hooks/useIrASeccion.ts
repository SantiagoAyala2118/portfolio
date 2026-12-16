import { useCallback } from 'react'
import { useLocation } from 'react-router'
import { useDesplazamiento } from '../../../nucleo/desplazamiento'
import { rutas, seccionesInicio, type IdSeccionInicio } from '../rutas'
import { useNavegacionConTransicion } from './useTransicion'

/**
 * Lleva a una sección de la página de inicio desde cualquier página:
 * si ya estamos en inicio desplaza suavemente; si no, navega con cortina.
 */
export const useIrASeccion = () => {
  const { pathname } = useLocation()
  const { irA } = useDesplazamiento()
  const { navegarA } = useNavegacionConTransicion()

  return useCallback(
    (idSeccion: IdSeccionInicio) => {
      const { id } = seccionesInicio[idSeccion]
      if (pathname === rutas.inicio()) irA(`#${id}`)
      else navegarA(rutas.seccionInicio(id))
    },
    [pathname, irA, navegarA],
  )
}
