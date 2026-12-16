import { TextoRevelado } from '../TextoRevelado/TextoRevelado'
import { LineaAnimada } from '../LineaAnimada/LineaAnimada'
import estilos from './EncabezadoSeccion.module.css'

interface PropiedadesEncabezadoSeccion {
  indice: string
  etiqueta: string
  titulo: string
  descripcion?: string
  idTitulo?: string
}

/** Cabecera editorial reutilizable: "01 — Etiqueta", título grande y bajada. */
export function EncabezadoSeccion({ indice, etiqueta, titulo, descripcion, idTitulo }: PropiedadesEncabezadoSeccion) {
  return (
    <header className={estilos.encabezado}>
      <LineaAnimada />
      <div className={estilos.fila}>
        <p className="etiqueta-meta">
          <span className={estilos.indice}>{indice}</span> — {etiqueta}
        </p>
        {descripcion && <p className={estilos.descripcion}>{descripcion}</p>}
      </div>
      <TextoRevelado como="h2" id={idTitulo} className={estilos.titulo} texto={titulo} metalico />
    </header>
  )
}
