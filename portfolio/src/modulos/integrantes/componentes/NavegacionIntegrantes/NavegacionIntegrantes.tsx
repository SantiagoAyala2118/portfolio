import type { CSSProperties } from 'react'
import { IconoFlecha } from '../../../../compartido'
import { EnlaceTransicion, rutas } from '../../../navegacion'
import { obtenerTema } from '../../../tema'
import type { Integrante } from '../../dominio/tipos'
import estilos from './NavegacionIntegrantes.module.css'

interface PropiedadesNavegacionIntegrantes {
  anterior: Integrante
  siguiente: Integrante
}

const colorDe = (integrante: Integrante) =>
  ({ '--color-integrante': obtenerTema(integrante.idTema).paleta.acento }) as CSSProperties

/** Pie del perfil: salta al integrante siguiente anticipando su color. */
export function NavegacionIntegrantes({ anterior, siguiente }: PropiedadesNavegacionIntegrantes) {
  return (
    <nav className={estilos.navegacion} aria-label="Otros integrantes">
      <EnlaceTransicion ruta={rutas.integrante(siguiente.slug)} className={estilos.siguiente} style={colorDe(siguiente)}>
        <span className={estilos.relleno} aria-hidden="true" />
        <span className="contenedor">
          <span className="etiqueta-meta">Siguiente integrante</span>
          <span className={estilos.nombre}>
            <span className="texto-metalico">
              {siguiente.nombre} {siguiente.apellido}
            </span>
            <span className={estilos.flecha}>
              <IconoFlecha width={32} height={32} />
            </span>
          </span>
        </span>
      </EnlaceTransicion>
      <div className={`contenedor ${estilos.secundaria}`}>
        <EnlaceTransicion ruta={rutas.integrante(anterior.slug)} className={estilos.anterior} style={colorDe(anterior)}>
          ← {anterior.nombre} {anterior.apellido}
        </EnlaceTransicion>
        <EnlaceTransicion ruta={rutas.seccionInicio('equipo')} className={estilos.anterior}>
          Todo el equipo
        </EnlaceTransicion>
      </div>
    </nav>
  )
}
