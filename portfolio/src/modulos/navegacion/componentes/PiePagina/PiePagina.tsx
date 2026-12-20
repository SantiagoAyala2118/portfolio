import { datosEstudio, LineaAnimada, unirClases } from '../../../../compartido'
import { useDesplazamiento } from '../../../../nucleo/desplazamiento'
import estilos from './PiePagina.module.css'

export function PiePagina() {
  const { irA } = useDesplazamiento()

  return (
    <footer className={unirClases('contenedor', estilos.pie)}>
      <LineaAnimada />
      <div className={estilos.grilla}>
        <p className="etiqueta-meta">
          © {datosEstudio.anio} — {datosEstudio.nombre}
        </p>
        <button type="button" className={unirClases('etiqueta-meta', estilos.arriba)} onClick={() => irA(0)}>
          Volver arriba ↑
        </button>
      </div>
    </footer>
  )
}
