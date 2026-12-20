import type { ComponentType, SVGProps } from 'react'
import { IconoGithub, IconoInstagram, IconoLinkedin } from '../../../../compartido'
import type { RedSocial, TipoRedSocial } from '../../dominio/tipos'
import estilos from './RedesIntegrante.module.css'

/**
 * Presentación de cada red. Sumar una red nueva implica agregar su tipo
 * y una entrada en este mapa, sin tocar el componente.
 */
const presentacionPorRed: Record<TipoRedSocial, { etiqueta: string; Icono: ComponentType<SVGProps<SVGSVGElement>> }> = {
  github: { etiqueta: 'GitHub', Icono: IconoGithub },
  linkedin: { etiqueta: 'LinkedIn', Icono: IconoLinkedin },
  instagram: { etiqueta: 'Instagram', Icono: IconoInstagram },
}

interface PropiedadesRedesIntegrante {
  redes: RedSocial[]
  nombreCompleto: string
}

/** Enlaces a los perfiles públicos de un integrante (se abren en otra pestaña). */
export function RedesIntegrante({ redes, nombreCompleto }: PropiedadesRedesIntegrante) {
  if (redes.length === 0) return null

  return (
    <ul className={estilos.redes} aria-label={`Redes de ${nombreCompleto}`}>
      {redes.map(({ tipo, url }) => {
        const { etiqueta, Icono } = presentacionPorRed[tipo]
        return (
          <li key={tipo}>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className={estilos.red}
              aria-label={`${etiqueta} de ${nombreCompleto} (se abre en una pestaña nueva)`}
            >
              <Icono width={17} height={17} />
              <span>{etiqueta}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
