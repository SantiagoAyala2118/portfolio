import { createContext } from 'react'

/** Máquina de estados de la cortina: inactiva -> cubriendo -> descubriendo -> inactiva. */
export type FaseTransicion = 'inactiva' | 'cubriendo' | 'descubriendo'

/**
 * Acciones y estado viven en contextos SEPARADOS (segregación de interfaces):
 * los enlaces solo necesitan `navegarA`, que es estable, así que no se
 * re-renderizan cada vez que la cortina cambia de fase.
 */
export interface AccionesTransicion {
  navegarA: (ruta: string) => void
}

export interface EstadoCortina {
  fase: FaseTransicion
  alCubrirse: () => void
  alDescubrirse: () => void
}

export const ContextoAccionesTransicion = createContext<AccionesTransicion | null>(null)
export const ContextoEstadoCortina = createContext<EstadoCortina | null>(null)
