import { BotonMetalico, IconoFlecha, TextoRevelado, unirClases, useDocumentoSinIndexar } from '../../../compartido'
import { rutas, useNavegacionConTransicion } from '../../navegacion'
import { useTemaDePagina } from '../../tema'
import estilos from './PaginaNoEncontrada.module.css'

export default function PaginaNoEncontrada() {
  const { navegarA } = useNavegacionConTransicion()
  useTemaDePagina('base')
  useDocumentoSinIndexar('Página no encontrada')

  return (
    <main className={unirClases('contenedor', estilos.pagina)}>
      <p className="etiqueta-meta">Error 404</p>
      <TextoRevelado como="h1" texto="Esta página no existe." alMontar metalico className={estilos.titulo} />
      <p className={estilos.texto}>Puede que el enlace esté roto o que la página haya cambiado de lugar.</p>
      <BotonMetalico icono={<IconoFlecha />} onClick={() => navegarA(rutas.inicio())}>
        Volver al inicio
      </BotonMetalico>
    </main>
  )
}
