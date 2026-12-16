import { createContext } from 'react'

export interface OpcionesDesplazamiento {
  inmediato?: boolean
  desfase?: number
}

export type DestinoDesplazamiento = number | string | HTMLElement

/** API mínima que el resto de la app necesita del scroll (Fachada sobre Lenis). */
export interface AccionesDesplazamiento {
  irA: (destino: DestinoDesplazamiento, opciones?: OpcionesDesplazamiento) => void
  detener: () => void
  reanudar: () => void
}

export const ContextoDesplazamiento = createContext<AccionesDesplazamiento | null>(null)
