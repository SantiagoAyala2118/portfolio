import { useReducedMotion } from 'motion/react'
import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router'
import {
  ContextoAccionesTransicion,
  ContextoEstadoCortina,
  type FaseTransicion,
} from './ContextoTransicion'

type EstadoInterno =
  | { fase: 'inactiva' }
  | { fase: 'cubriendo'; ruta: string }
  | { fase: 'navegando'; claveOrigen: string }
  | { fase: 'descubriendo' }

/**
 * Orquesta la navegación con cortina:
 * 1. `navegarA` cubre la pantalla.
 * 2. Al quedar cubierta, se navega (la nueva página monta debajo).
 * 3. Cuando la ubicación ya cambió, la cortina se retira.
 *
 * La fase visible se DERIVA de la ubicación en lugar de sincronizarse con
 * efectos: si React Router demora el cambio (p. ej. cargando un chunk),
 * la cortina simplemente sigue cubriendo hasta que la página nueva existe.
 */
export function ProveedorTransicion({ children }: { children: ReactNode }) {
  const navegar = useNavigate()
  const ubicacion = useLocation()
  const reducirMovimiento = useReducedMotion()
  const [estado, setEstado] = useState<EstadoInterno>({ fase: 'inactiva' })

  const navegarA = useCallback(
    (ruta: string) => {
      if (reducirMovimiento) {
        navegar(ruta)
        return
      }
      setEstado((previo) => (previo.fase === 'inactiva' ? { fase: 'cubriendo', ruta } : previo))
    },
    [navegar, reducirMovimiento],
  )

  const alCubrirse = useCallback(() => {
    if (estado.fase !== 'cubriendo') return
    setEstado({ fase: 'navegando', claveOrigen: ubicacion.key })
    navegar(estado.ruta)
  }, [estado, navegar, ubicacion.key])

  const alDescubrirse = useCallback(() => setEstado({ fase: 'inactiva' }), [])

  const faseVisible: FaseTransicion = (() => {
    switch (estado.fase) {
      case 'inactiva':
      case 'descubriendo':
        return estado.fase
      case 'navegando':
        return ubicacion.key !== estado.claveOrigen ? 'descubriendo' : 'cubriendo'
      default:
        return 'cubriendo'
    }
  })()

  const acciones = useMemo(() => ({ navegarA }), [navegarA])
  const estadoCortina = useMemo(
    () => ({ fase: faseVisible, alCubrirse, alDescubrirse }),
    [faseVisible, alCubrirse, alDescubrirse],
  )

  return (
    <ContextoAccionesTransicion.Provider value={acciones}>
      <ContextoEstadoCortina.Provider value={estadoCortina}>{children}</ContextoEstadoCortina.Provider>
    </ContextoAccionesTransicion.Provider>
  )
}
