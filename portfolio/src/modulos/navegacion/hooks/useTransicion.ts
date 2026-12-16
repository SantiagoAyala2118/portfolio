import { useContext } from 'react'
import { ContextoAccionesTransicion, ContextoEstadoCortina } from '../contexto/ContextoTransicion'

/** Para cualquier componente que necesite navegar con la cortina. */
export const useNavegacionConTransicion = () => {
  const contexto = useContext(ContextoAccionesTransicion)
  if (!contexto) throw new Error('useNavegacionConTransicion requiere <ProveedorTransicion>')
  return contexto
}

/** Solo para la cortina: expone la fase y los avisos de fin de animación. */
export const useEstadoCortina = () => {
  const contexto = useContext(ContextoEstadoCortina)
  if (!contexto) throw new Error('useEstadoCortina requiere <ProveedorTransicion>')
  return contexto
}
