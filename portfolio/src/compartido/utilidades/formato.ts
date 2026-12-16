/** Rellena un número con ceros a la izquierda: (4, 5) -> "00004". */
export const rellenarConCeros = (numero: number, digitos = 2) => String(numero).padStart(digitos, '0')

/** Índice editorial basado en posición (0 -> "01"). */
export const formatearIndice = (posicion: number) => rellenarConCeros(posicion + 1)

/** Separa un texto en palabras, descartando espacios repetidos. */
export const separarPalabras = (texto: string) => texto.trim().split(/\s+/)
