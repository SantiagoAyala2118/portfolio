/** Une nombres de clase ignorando valores vacíos o falsos. */
export const unirClases = (...clases: (string | false | null | undefined)[]) =>
  clases.filter(Boolean).join(' ')
