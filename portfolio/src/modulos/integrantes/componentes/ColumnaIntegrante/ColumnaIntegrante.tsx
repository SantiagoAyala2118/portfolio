import { m } from 'motion/react'
import type { CSSProperties } from 'react'
import { IconoFlecha, variantesAparecer } from '../../../../compartido'
import { EnlaceTransicion, rutas } from '../../../navegacion'
import { obtenerTema } from '../../../tema'
import type { Integrante } from '../../dominio/tipos'
import estilos from './ColumnaIntegrante.module.css'

interface PropiedadesColumnaIntegrante {
  integrante: Integrante
}

/** Columna diagonal de la galería: foto, nombre, rol y color del integrante. */
export function ColumnaIntegrante({ integrante }: PropiedadesColumnaIntegrante) {
  const { nombre, apellido, rol, foto, encuadreFoto } = integrante
  const colorIntegrante = obtenerTema(integrante.idTema).paleta.acento

  return (
    <m.li
      className={estilos.columna}
      variants={variantesAparecer}
      style={{ '--color-integrante': colorIntegrante } as CSSProperties}
    >
      <EnlaceTransicion
        ruta={rutas.integrante(integrante.slug)}
        className={estilos.enlace}
        aria-label={`Ver el perfil de ${nombre} ${apellido}, ${rol}`}
      >
        <img
          src={foto}
          alt=""
          width={1000}
          height={1250}
          loading="lazy"
          decoding="async"
          className={estilos.foto}
          style={{ objectPosition: encuadreFoto }}
        />
        <span className={estilos.tinte} aria-hidden="true" />
        <span className={estilos.ver} aria-hidden="true">
          Ver perfil <IconoFlecha width={14} height={14} />
        </span>
        <span className={estilos.pie}>
          <span className={estilos.nombre}>
            {nombre}
            <strong className={estilos.apellido}>{apellido}</strong>
          </span>
          <span className={estilos.linea} aria-hidden="true" />
          <span className={estilos.rol}>{rol}</span>
        </span>
      </EnlaceTransicion>
    </m.li>
  )
}
