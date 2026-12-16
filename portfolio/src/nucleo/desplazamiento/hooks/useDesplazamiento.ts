import { useContext, useEffect } from 'react'
import { ContextoDesplazamiento } from '../contexto/ContextoDesplazamiento'

export const useDesplazamiento = () => {
  const contexto = useContext(ContextoDesplazamiento)
  if (!contexto) throw new Error('useDesplazamiento debe usarse dentro de <ProveedorDesplazamiento>')
  return contexto
}

/** Bloquea el scroll mientras `activo` sea verdadero (modales, menús). */
export const useBloqueoDesplazamiento = (activo: boolean) => {
  const { detener, reanudar } = useDesplazamiento()
  useEffect(() => {
    if (!activo) return
    detener()
    return reanudar
  }, [activo, detener, reanudar])
}
