import { repositorioIntegrantes } from '../datos/repositorioIntegrantes'

/** Lista completa del equipo, en el orden definido en los datos. */
export const useIntegrantes = () => repositorioIntegrantes.obtenerTodos()

/** Un integrante (con sus vecinos) o `null` si el slug no existe. */
export const useIntegrante = (slug: string | undefined) =>
  slug ? repositorioIntegrantes.obtenerPorSlug(slug) : null
