import { Component, type ReactNode } from 'react'
import { BotonMetalico } from '../../../../compartido'
import estilos from '../../paginas/PaginaNoEncontrada.module.css'

interface PropiedadesLimiteErrores {
  children: ReactNode
}

interface EstadoLimiteErrores {
  huboError: boolean
}

/**
 * Última red de contención: si un componente falla al renderizar, muestra una
 * salida en lugar de dejar la pantalla en blanco.
 *
 * Es una clase porque React no ofrece un hook equivalente. Envuelve a toda la
 * aplicación, así que su contenido no puede depender del enrutador ni de los
 * proveedores (tampoco de las animaciones): cualquiera de ellos pudo fallar.
 * Por eso ambos botones recargan la página completa. No muestra el detalle
 * técnico al visitante; React ya lo registra en la consola.
 */
export class LimiteErrores extends Component<PropiedadesLimiteErrores, EstadoLimiteErrores> {
  state: EstadoLimiteErrores = { huboError: false }

  static getDerivedStateFromError(): EstadoLimiteErrores {
    return { huboError: true }
  }

  render() {
    if (!this.state.huboError) return this.props.children

    return (
      <main className={`contenedor ${estilos.pagina}`} role="alert">
        <p className="etiqueta-meta">Error inesperado</p>
        <h1 className={`texto-metalico ${estilos.titulo}`}>Algo salió mal.</h1>
        <p className={estilos.texto}>
          No pudimos mostrar esta página. Recargarla suele resolverlo; si vuelve a pasar, prueba desde el inicio.
        </p>
        <div className={estilos.acciones}>
          <BotonMetalico onClick={() => window.location.reload()}>Recargar</BotonMetalico>
          <BotonMetalico variante="contorno" href="/">
            Volver al inicio
          </BotonMetalico>
        </div>
      </main>
    )
  }
}
