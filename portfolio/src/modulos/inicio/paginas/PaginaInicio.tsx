import { CintaInfinita, useTituloDocumento } from '../../../compartido'
import { useTemaDePagina } from '../../tema'
import { SeccionContacto } from '../componentes/SeccionContacto/SeccionContacto'
import { SeccionEquipo } from '../componentes/SeccionEquipo/SeccionEquipo'
import { SeccionPortada } from '../componentes/SeccionPortada/SeccionPortada'
import { SeccionServicios } from '../componentes/SeccionServicios/SeccionServicios'
import { palabrasCinta } from '../datos/contenidoInicio'

/** Página contenedora de inicio: declara su tema y compone las secciones. */
export default function PaginaInicio() {
  useTemaDePagina('base')
  useTituloDocumento()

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
