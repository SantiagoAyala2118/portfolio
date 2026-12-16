import type { PaletaTema } from './tipos'

/**
 * Relación entre cada rol de la paleta y su variable CSS.
 * Es la ÚNICA fuente de verdad: `estilos/tokens.css` registra las mismas
 * variables con `@property` para poder animarlas entre temas.
 */
export const variablesPorRol: Record<keyof PaletaTema, `--tema-${string}`> = {
  fondo: '--tema-fondo',
  superficie: '--tema-superficie',
  superficieElevada: '--tema-superficie-elevada',
  linea: '--tema-linea',
  acento: '--tema-acento',
  acentoTenue: '--tema-acento-tenue',
  texto: '--tema-texto',
  textoSecundario: '--tema-texto-secundario',
  metalClaro: '--tema-metal-claro',
  metalOscuro: '--tema-metal-oscuro',
}

/** Fábrica: traduce una paleta a un mapa `variable CSS -> valor`. */
export const crearVariablesTema = (paleta: PaletaTema): Map<string, string> => {
  const roles = Object.keys(variablesPorRol) as (keyof PaletaTema)[]
  return new Map(roles.map((rol) => [variablesPorRol[rol], paleta[rol]]))
}

/** Aplica las variables sobre un elemento (por defecto, `<html>`). */
export const aplicarVariablesTema = (
  paleta: PaletaTema,
  elemento: HTMLElement = document.documentElement,
) => {
  crearVariablesTema(paleta).forEach((valor, variable) => {
    elemento.style.setProperty(variable, valor)
  })
}
