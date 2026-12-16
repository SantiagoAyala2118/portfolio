import { m } from 'motion/react'
import { useCallback, useState } from 'react'
import { crearVariantesContenedor, EncabezadoSeccion, vistaUnaVez } from '../../../../compartido'
import type { Proyecto } from '../../dominio/tipos'
import { AvisoProyectoDeshabilitado } from '../AvisoProyectoDeshabilitado/AvisoProyectoDeshabilitado'
import { TarjetaProyecto } from '../TarjetaProyecto/TarjetaProyecto'
import estilos from './ListaProyectos.module.css'

interface PropiedadesListaProyectos {
  proyectos: Proyecto[]
  nombreAutor: string
}

/**
 * Contenedor de la grilla de proyectos. El estado del modal es LOCAL:
 * nadie más en la app necesita saber qué proyecto se eligió.
 */
export function ListaProyectos({ proyectos, nombreAutor }: PropiedadesListaProyectos) {
  const [proyectoSeleccionado, setProyectoSeleccionado] = useState<Proyecto | null>(null)
  const cerrarAviso = useCallback(() => setProyectoSeleccionado(null), [])

  return (
    <section className={estilos.seccion} aria-labelledby="titulo-proyectos">
      <EncabezadoSeccion
        indice="01"
        etiqueta="Proyectos personales"
        titulo="Proyectos"
        idTitulo="titulo-proyectos"
        descripcion={`Una selección del trabajo individual de ${nombreAutor}.`}
      />
      <m.ul
        className={estilos.grilla}
        initial="oculto"
        whileInView="visible"
        viewport={vistaUnaVez}
        variants={crearVariantesContenedor()}
      >
        {proyectos.map((proyecto, posicion) => (
          <TarjetaProyecto
            key={proyecto.id}
            proyecto={proyecto}
            posicion={posicion}
            alSeleccionar={setProyectoSeleccionado}
          />
        ))}
      </m.ul>
      <AvisoProyectoDeshabilitado proyecto={proyectoSeleccionado} nombreAutor={nombreAutor} alCerrar={cerrarAviso} />
    </section>
  )
}
