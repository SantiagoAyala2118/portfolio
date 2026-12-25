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

export const IconoGithub = (propiedades: PropiedadesIcono) => (
  <svg {...propiedadesBase} {...propiedades}>
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  </svg>
)

export const IconoLinkedin = (propiedades: PropiedadesIcono) => (
  <svg {...propiedadesBase} {...propiedades}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 10.5V16M8 7.5v.01M12 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M12 10.5V16" />
  </svg>
)

export const IconoInstagram = (propiedades: PropiedadesIcono) => (
  <svg {...propiedadesBase} {...propiedades}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5v.01" />
  </svg>
)

export const IconoCarpeta = (propiedades: PropiedadesIcono) => (
  <svg {...propiedadesBase} {...propiedades}>
    <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h4.6l2 2h8.4A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" />
  </svg>
)

export const IconoCandado = (propiedades: PropiedadesIcono) => (
  <svg {...propiedadesBase} {...propiedades}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
)
