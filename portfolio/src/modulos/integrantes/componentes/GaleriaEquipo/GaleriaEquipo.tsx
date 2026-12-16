import { m } from 'motion/react'
import { crearVariantesContenedor, vistaUnaVez } from '../../../../compartido'
import { useIntegrantes } from '../../hooks/useIntegrantes'
import { ColumnaIntegrante } from '../ColumnaIntegrante/ColumnaIntegrante'
import estilos from './GaleriaEquipo.module.css'

/** Galería del equipo: obtiene los datos y delega la presentación en cada columna. */
export function GaleriaEquipo() {
  const integrantes = useIntegrantes()

  return (
    <m.ul
      className={estilos.galeria}
      initial="oculto"
      whileInView="visible"
      viewport={vistaUnaVez}
      variants={crearVariantesContenedor(0.09)}
    >
      {integrantes.map((integrante, posicion) => (
        <ColumnaIntegrante key={integrante.slug} integrante={integrante} posicion={posicion} />
      ))}
    </m.ul>
  )
}
