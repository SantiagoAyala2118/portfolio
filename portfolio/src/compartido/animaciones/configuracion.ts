import type { Transition, Variants } from 'motion/react'

/**
 * Lenguaje de movimiento del sitio. Todas las animaciones salen de acá:
 * si se quiere un sitio más rápido o más lento, se ajusta en un solo lugar.
 */
export const curvas = {
  salida: [0.22, 1, 0.36, 1],
  entradaSalida: [0.65, 0, 0.35, 1],
} as const

export const duraciones = {
  rapida: 0.35,
  media: 0.55,
  lenta: 0.8,
} as const

export const escalonado = {
  palabras: 0.045,
  elementos: 0.07,
} as const

/** Fábrica de transiciones con la curva de la marca. */
export const crearTransicion = (
  duracion: number = duraciones.media,
  retraso = 0,
  curva: readonly number[] = curvas.salida,
): Transition => ({
  duration: duracion,
  // Sin retraso explícito, para no pisar el escalonado que aplica un contenedor padre.
  ...(retraso > 0 && { delay: retraso }),
  ease: curva as [number, number, number, number],
})

/** Contenedor que escalona la entrada de sus hijos. */
export const crearVariantesContenedor = (separacion: number = escalonado.elementos, retraso = 0): Variants => ({
  oculto: {},
  visible: { transition: { staggerChildren: separacion, delayChildren: retraso } },
})

/** Palabra que sube desde una máscara (texto "revelado"). */
export const variantesPalabra: Variants = {
  oculto: { y: '110%' },
  visible: { y: '0%', transition: crearTransicion(duraciones.lenta) },
}

/** Aparición suave con desplazamiento vertical. `custom` = retraso en segundos. */
export const variantesAparecer: Variants = {
  oculto: { opacity: 0, y: 28 },
  visible: (retraso: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: crearTransicion(duraciones.lenta, retraso),
  }),
}

/** Línea que se dibuja de izquierda a derecha. `custom` = retraso en segundos. */
export const variantesLinea: Variants = {
  oculto: { scaleX: 0 },
  visible: (retraso: number = 0) => ({
    scaleX: 1,
    transition: crearTransicion(duraciones.lenta, retraso, curvas.entradaSalida),
  }),
}

/** Configuración compartida para animaciones disparadas por scroll. */
export const vistaUnaVez = { once: true, amount: 0.25 } as const
