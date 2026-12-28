import type { Proyecto } from '../../proyectos'
import type { IdTema } from '../../tema'
import type { Presentacion } from './presentacion'

export type TipoRedSocial = 'github' | 'linkedin' | 'instagram'

export interface RedSocial {
  tipo: TipoRedSocial
  url: string
}

export interface Integrante extends Presentacion {
  ubicacion: string
  especialidades: string[]
  herramientas: string[]
  foto: string
  /** Encuadre de la foto (`object-position`) para que la cara quede centrada. */
  encuadreFoto: string
  idTema: IdTema
  /** Perfiles públicos, en el orden en que se muestran. */
  redes: RedSocial[]
  proyectos: Proyecto[]
}

/** Integrante junto a sus vecinos, para la navegación entre perfiles. */
export interface IntegranteConVecinos {
  integrante: Integrante
  posicion: number
  total: number
  anterior: Integrante
  siguiente: Integrante
}
