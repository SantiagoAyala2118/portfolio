import { unirClases } from '../../../../compartido'
import estilos from './SimboloMarca.module.css'

/** Los mismos trazos están en public/favicon.svg: si cambia el logo, actualizar ambos. */
const trazos = {
  letra:
    'M0 226H115L327 435 539 226V305L327 515 94 283H57V742H115V385L327 595 539 385V465L327 675 172 522V799H0Z',
  flecha: 'M625 0 740 115V196L654 110V799H482V603L539 546V742H597V110L511 196V115Z',
}

interface PropiedadesSimboloMarca {
  className?: string
  /** Todo del color del texto, para fondos donde el naranja no contrasta. */
  unColor?: boolean
}

/** Símbolo del logo: una M cuyo último trazo es una flecha de despliegue. */
export function SimboloMarca({ className, unColor = false }: PropiedadesSimboloMarca) {
  return (
    <svg viewBox="0 0 740 799" className={unirClases(estilos.simbolo, className)} aria-hidden="true">
      <path d={trazos.letra} fill="currentColor" />
      <path d={trazos.flecha} className={unColor ? undefined : estilos.flecha} fill="currentColor" />
    </svg>
  )
}
