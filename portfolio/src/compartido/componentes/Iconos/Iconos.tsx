import type { SVGProps } from 'react'

type PropiedadesIcono = SVGProps<SVGSVGElement>

const propiedadesBase: PropiedadesIcono = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const IconoFlecha = (propiedades: PropiedadesIcono) => (
  <svg {...propiedadesBase} {...propiedades}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const IconoFlechaDiagonal = (propiedades: PropiedadesIcono) => (
  <svg {...propiedadesBase} {...propiedades}>
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
)

export const IconoCerrar = (propiedades: PropiedadesIcono) => (
  <svg {...propiedadesBase} {...propiedades}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const IconoCandado = (propiedades: PropiedadesIcono) => (
  <svg {...propiedadesBase} {...propiedades}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
)
