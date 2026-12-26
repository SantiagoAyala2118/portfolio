import {
  BotonMetalico,
  datosEstudio,
  IconoFlecha,
  IconoFlechaDiagonal,
  Revelar,
  TextoRevelado,
  unirClases,
} from '../../../../compartido'
import { seccionesInicio, useIrASeccion } from '../../../navegacion'
import { contenidoContacto } from '../../datos/contenidoInicio'
import estilos from './SeccionContacto.module.css'

/** Con correo configurado abre el cliente de mail; sin él, lleva a los perfiles. */
export function SeccionContacto() {
  const irASeccion = useIrASeccion()
  const { correo } = datosEstudio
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
          <p className={estilos.texto}>{correo ? contenidoContacto.texto : contenidoContacto.textoSinCorreo}</p>
          {correo ? (
            <BotonMetalico href={`mailto:${correo}`} icono={<IconoFlechaDiagonal />}>
              {correo}
            </BotonMetalico>
          ) : (
            <BotonMetalico icono={<IconoFlecha />} onClick={() => irASeccion('equipo')}>
              {contenidoContacto.accionSinCorreo}
            </BotonMetalico>
          )}
        </Revelar>
      </div>
    </section>
  )
}
