import { EncabezadoSeccion } from '../../../../compartido'
import { GaleriaEquipo } from '../../../integrantes'
import { seccionesInicio } from '../../../navegacion'
import { contenidoEquipo } from '../../datos/contenidoInicio'
import estilos from './SeccionEquipo.module.css'

export function SeccionEquipo() {
  const { id, etiqueta } = seccionesInicio.equipo

  return (
    <section id={id} className={`contenedor ${estilos.seccion}`} aria-labelledby="titulo-equipo">
      <EncabezadoSeccion
        indice="01"
        etiqueta={etiqueta}
        titulo={contenidoEquipo.titulo}
        descripcion={contenidoEquipo.descripcion}
        idTitulo="titulo-equipo"
      />
      <GaleriaEquipo />
    </section>
  )
}
