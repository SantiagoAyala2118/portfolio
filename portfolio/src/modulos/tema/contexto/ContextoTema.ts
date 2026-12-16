import { createContext } from 'react'
import type { IdTema } from '../dominio/tipos'

export interface ValorContextoTema {
  idTemaActivo: IdTema
  aplicarTema: (id: IdTema) => void
}

export const ContextoTema = createContext<ValorContextoTema | null>(null)
