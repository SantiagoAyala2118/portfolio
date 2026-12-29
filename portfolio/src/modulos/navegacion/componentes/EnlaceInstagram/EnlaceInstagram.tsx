import { datosEstudio, IconoInstagram, unirClases } from '../../../../compartido'
import estilos from './EnlaceInstagram.module.css'

interface PropiedadesEnlaceInstagram {
  /** Muestra el nombre de usuario junto al ícono. */
  conUsuario?: boolean
}

/** Enlace al Instagram del equipo (se abre en otra pestaña). */
export function EnlaceInstagram({ conUsuario = false }: PropiedadesEnlaceInstagram) {
  const { usuario, url } = datosEstudio.instagram

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className={unirClases(estilos.enlace, conUsuario ? estilos.conUsuario : estilos.soloIcono)}
      aria-label={`Instagram de ${datosEstudio.nombre}, @${usuario} (se abre en una pestaña nueva)`}
    >
      <IconoInstagram width={18} height={18} />
      {conUsuario && <span>@{usuario}</span>}
    </a>
  )
}
