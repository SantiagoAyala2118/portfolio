import {
  BotonMetalico,
  datosEstudio,
  IconoFlechaDiagonal,
  Revelar,
  TextoRevelado,
  unirClases,
} from '../../../../compartido'
import { seccionesInicio } from '../../../navegacion'
import { contenidoContacto } from '../../datos/contenidoInicio'
import estilos from './SeccionContacto.module.css'

export function SeccionContacto() {
  const { id, etiqueta } = seccionesInicio.contacto

  return (
    <section id={id} className={estilos.seccion} aria-labelledby="titulo-contacto">
      <div className={unirClases('contenedor', estilos.interior)}>
        <p className={`etiqueta-meta ${estilos.etiqueta}`}>
          <span className={estilos.marca} aria-hidden="true" />
          {etiqueta}
          <span className={estilos.marca} aria-hidden="true" />
        </p>
        <h2 id="titulo-contacto" className={estilos.titulo}>
          <TextoRevelado texto={contenidoContacto.pregunta} className={estilos.pregunta} />
          <TextoRevelado texto={contenidoContacto.invitacion} metalico retraso={0.15} className={estilos.invitacion} />
        </h2>
        <Revelar retraso={0.2} className={estilos.accion}>
          <p className={estilos.texto}>{contenidoContacto.texto}</p>
          <BotonMetalico href={`mailto:${datosEstudio.correo}`} icono={<IconoFlechaDiagonal />}>
            {datosEstudio.correo}
          </BotonMetalico>
        </Revelar>
      </div>
    </section>
  )
}
