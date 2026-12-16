import { BotonMetalico, Modal } from '../../../../compartido'
import type { Proyecto } from '../../dominio/tipos'

interface PropiedadesAvisoProyecto {
  proyecto: Proyecto | null
  nombreAutor: string
  alCerrar: () => void
}

/** Modal que explica que los proyectos todavía no están publicados. */
export function AvisoProyectoDeshabilitado({ proyecto, nombreAutor, alCerrar }: PropiedadesAvisoProyecto) {
  return (
    <Modal
      abierto={proyecto !== null}
      alCerrar={alCerrar}
      etiqueta={proyecto?.titulo}
      titulo="Proyectos en preparación"
      acciones={<BotonMetalico onClick={alCerrar}>Entendido</BotonMetalico>}
    >
      <p>
        Los proyectos personales de {nombreAutor} están deshabilitados por el momento: estamos preparando
        cada caso de estudio para mostrarlo con el detalle que merece.
      </p>
      <p>Muy pronto vas a poder recorrerlos desde esta misma sección.</p>
    </Modal>
  )
}
