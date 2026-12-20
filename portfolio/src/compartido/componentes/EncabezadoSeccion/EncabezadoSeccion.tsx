import { TextoRevelado } from '../TextoRevelado/TextoRevelado'
import { LineaAnimada } from '../LineaAnimada/LineaAnimada'
import estilos from './EncabezadoSeccion.module.css'

interface PropiedadesEncabezadoSeccion {
  etiqueta: string
  titulo: string
  descripcion?: string
  idTitulo?: string
}

/** Cabecera editorial reutilizable: etiqueta con marca de acento, título grande y bajada. */
export function EncabezadoSeccion({ etiqueta, titulo, descripcion, idTitulo }: PropiedadesEncabezadoSeccion) {
  return (
    <header className={estilos.encabezado}>
      <LineaAnimada />
      <div className={estilos.fila}>
        <p className={`etiqueta-meta ${estilos.etiqueta}`}>
          <span className={estilos.marca} aria-hidden="true" />
          {etiqueta}
        </p>
        {descripcion && <p className={estilos.descripcion}>{descripcion}</p>}
      </div>
      <TextoRevelado como="h2" id={idTitulo} className={estilos.titulo} texto={titulo} metalico />
    </header>
  )
}
