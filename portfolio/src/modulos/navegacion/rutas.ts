/** Patrones que registra el enrutador. */
export const patronesRuta = {
  inicio: '/',
  integrante: '/equipo/:slug',
  noEncontrada: '*',
} as const

/** Constructores de rutas concretas: nadie arma URLs "a mano". */
export const rutas = {
  inicio: () => '/',
  integrante: (slug: string) => `/equipo/${slug}`,
  seccionInicio: (idSeccion: string) => `/#${idSeccion}`,
} as const

/** Anclas de la página de inicio, compartidas por el menú y las secciones. */
export const seccionesInicio = {
  equipo: { id: 'equipo', etiqueta: 'Equipo' },
  servicios: { id: 'servicios', etiqueta: 'Servicios' },
  contacto: { id: 'contacto', etiqueta: 'Contacto' },
} as const

export type IdSeccionInicio = keyof typeof seccionesInicio
