import { m } from 'motion/react'
import {
  crearVariantesContenedor,
  EncabezadoSeccion,
  formatearIndice,
  variantesAparecer,
  vistaUnaVez,
} from '../../../../compartido'
import { seccionesInicio } from '../../../navegacion'
import { contenidoServicios } from '../../datos/contenidoInicio'
import estilos from './SeccionServicios.module.css'

export function SeccionServicios() {
  const { id, etiqueta } = seccionesInicio.servicios

  return (
    <section id={id} className={`contenedor ${estilos.seccion}`} aria-labelledby="titulo-servicios">
      <EncabezadoSeccion
        indice="02"
        etiqueta={etiqueta}
        titulo={contenidoServicios.titulo}
        descripcion={contenidoServicios.descripcion}
        idTitulo="titulo-servicios"
      />
      <m.ul
        className={estilos.lista}
        initial="oculto"
        whileInView="visible"
        viewport={vistaUnaVez}
        variants={crearVariantesContenedor()}
      >
        {contenidoServicios.servicios.map((servicio, posicion) => (
          <m.li key={servicio.titulo} className={estilos.fila} variants={variantesAparecer}>
            <span className={`etiqueta-meta ${estilos.indice}`}>{formatearIndice(posicion)}</span>
            <h3 className={estilos.titulo}>{servicio.titulo}</h3>
            <p className={estilos.descripcion}>{servicio.descripcion}</p>
            <p className={estilos.etiquetas}>{servicio.etiquetas.join(' / ')}</p>
          </m.li>
        ))}
      </m.ul>
    </section>
  )
}
