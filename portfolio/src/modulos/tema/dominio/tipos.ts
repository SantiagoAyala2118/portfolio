/** Identificadores de todos los temas disponibles en el sitio. */
export type IdTema = 'base' | 'naranja' | 'grafito' | 'celeste' | 'azul' | 'morado'

/**
 * Paleta semántica: cada propiedad describe un ROL visual, no un color concreto.
 * Los componentes consumen estos roles mediante variables CSS (`--tema-*`),
 * por lo que cambiar de tema nunca obliga a tocar un componente.
 */
export interface PaletaTema {
  fondo: string
  superficie: string
  superficieElevada: string
  linea: string
  acento: string
  acentoTenue: string
  texto: string
  textoSecundario: string
  metalClaro: string
  metalOscuro: string
}

export interface Tema {
  id: IdTema
  nombre: string
  paleta: PaletaTema
}
