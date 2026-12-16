import type { Integrante, IntegranteConVecinos } from '../dominio/tipos'
import { integrantesDatos } from './integrantesDatos'

/**
 * Contrato de acceso a datos (patrón Repositorio).
 * Los hooks y componentes dependen de ESTA interfaz, no de la fuente:
 * mañana puede ser una API o un CMS sin tocar la interfaz de usuario.
 */
export interface RepositorioIntegrantes {
  obtenerTodos: () => readonly Integrante[]
  obtenerPorSlug: (slug: string) => IntegranteConVecinos | null
}

/** Implementación en memoria, a partir de datos estáticos. */
export const crearRepositorioEnMemoria = (datos: readonly Integrante[]): RepositorioIntegrantes => ({
  obtenerTodos: () => datos,
  obtenerPorSlug: (slug) => {
    const posicion = datos.findIndex((integrante) => integrante.slug === slug)
    if (posicion === -1) return null
    const total = datos.length
    return {
      integrante: datos[posicion],
      posicion,
      total,
      anterior: datos[(posicion - 1 + total) % total],
      siguiente: datos[(posicion + 1) % total],
    }
  },
})

/** Única instancia usada por la app: cambiar la fuente se hace en esta línea. */
export const repositorioIntegrantes: RepositorioIntegrantes = crearRepositorioEnMemoria(integrantesDatos)
