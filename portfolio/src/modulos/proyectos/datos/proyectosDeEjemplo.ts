import type { DetalleProyecto, Proyecto, TipoIlustracion } from '../dominio/tipos'

/**
 * Proyectos de EJEMPLO: títulos genéricos y textos en lorem ipsum hasta que
 * cada integrante cargue sus casos reales (ver DUDAS.md).
 */
const loremCorto = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'

const loremDetalle: Omit<DetalleProyecto, 'tecnologias'> = {
  problema: {
    texto:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam.',
  },
  solucion: {
    texto:
      'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
  },
  arquitectura: {
    texto:
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus.',
  },
}

interface PlantillaProyecto {
  titulo: string
  etiquetas: string[]
  ilustracion: TipoIlustracion
  tecnologias: string[]
}

const plantillas: PlantillaProyecto[] = [
  {
    titulo: 'Plataforma web',
    etiquetas: ['Desarrollo web', 'UX', 'API'],
    ilustracion: 'interfaz',
    tecnologias: ['React', 'TypeScript', 'Node.js'],
  },
  {
    titulo: 'Panel de métricas',
    etiquetas: ['Datos', 'Visualización', 'Backend'],
    ilustracion: 'datos',
    tecnologias: ['Python', 'SQL', 'Docker'],
  },
  {
    titulo: 'Sistema de gestión',
    etiquetas: ['Producto', 'Gestión', 'Seguridad'],
    ilustracion: 'gestion',
    tecnologias: ['Express', 'PostgreSQL', 'GitHub Actions'],
  },
]

/**
 * Fábrica: genera los proyectos de ejemplo de un integrante.
 * `repositorio` apunta, por ahora, a su perfil de GitHub.
 */
export const crearProyectosDeEjemplo = (prefijo: string, repositorio: string): Proyecto[] =>
  plantillas.map(({ tecnologias, ...plantilla }, posicion) => ({
    ...plantilla,
    id: `${prefijo}-${posicion + 1}`,
    resumen: loremCorto,
    repositorio,
    detalle: { ...loremDetalle, tecnologias },
  }))

/**
 * Muestra primero los proyectos reales y completa con los de ejemplo que
 * falten. Con tres o más reales ya no queda ninguno de ejemplo.
 */
export const completarConEjemplos = (reales: Proyecto[], prefijo: string, repositorio: string): Proyecto[] => [
  ...reales,
  ...crearProyectosDeEjemplo(prefijo, repositorio).slice(reales.length),
]
