import { CintaInfinita, useMetadatosDocumento } from '../../../compartido'
import { rutas } from '../../navegacion'
import { useTemaDePagina } from '../../tema'
import { SeccionContacto } from '../componentes/SeccionContacto/SeccionContacto'
import { SeccionEquipo } from '../componentes/SeccionEquipo/SeccionEquipo'
import { SeccionPortada } from '../componentes/SeccionPortada/SeccionPortada'
import { SeccionServicios } from '../componentes/SeccionServicios/SeccionServicios'
import { palabrasCinta } from '../datos/contenidoInicio'

/** Página contenedora de inicio: declara su tema y compone las secciones. */
export default function PaginaInicio() {
  useTemaDePagina('base')
  useMetadatosDocumento({ ruta: rutas.inicio() })

  return (
    <main>
      <SeccionPortada />
      <SeccionEquipo />
      <CintaInfinita palabras={palabrasCinta} />
      <SeccionServicios />
      <SeccionContacto />
    </main>
  )
}
