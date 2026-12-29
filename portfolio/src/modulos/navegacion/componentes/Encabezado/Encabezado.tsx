import { m } from 'motion/react'
import { BotonMetalico, crearTransicion, duraciones, IconoFlecha, unirClases } from '../../../../compartido'
import { useDireccionDesplazamiento } from '../../../../nucleo/desplazamiento'
import { useIrASeccion } from '../../hooks/useIrASeccion'
import { seccionesInicio, type IdSeccionInicio } from '../../rutas'
import { EnlaceInstagram } from '../EnlaceInstagram/EnlaceInstagram'
import { Logotipo } from '../Logotipo/Logotipo'
import estilos from './Encabezado.module.css'

const enlacesMenu: IdSeccionInicio[] = ['equipo', 'servicios', 'contacto']

/** Barra superior: se oculta al bajar y reaparece al subir (lectura sin ruido). */
export function Encabezado() {
  const { haciaAbajo, superoUmbral } = useDireccionDesplazamiento()
  const irASeccion = useIrASeccion()
  const oculto = haciaAbajo && superoUmbral

  return (
    <m.header
      className={unirClases(estilos.encabezado, superoUmbral && estilos.compacto)}
      initial={{ y: '-100%' }}
      animate={{ y: oculto ? '-100%' : '0%' }}
      transition={crearTransicion(duraciones.media)}
    >
      <div className={unirClases('contenedor', estilos.interior)}>
        <Logotipo />
        <nav aria-label="Principal">
          <ul className={estilos.menu}>
            {enlacesMenu.map((idSeccion) => (
              <li key={idSeccion}>
                <button type="button" className={estilos.enlace} onClick={() => irASeccion(idSeccion)}>
                  <span className={estilos.etiqueta}>
                    <span className={estilos.rodillo} data-texto={seccionesInicio[idSeccion].etiqueta}>
                      {seccionesInicio[idSeccion].etiqueta}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className={estilos.acciones}>
          <EnlaceInstagram />
          <BotonMetalico variante="contorno" icono={<IconoFlecha />} onClick={() => irASeccion('contacto')}>
            Hablemos
          </BotonMetalico>
        </div>
      </div>
    </m.header>
  )
}
