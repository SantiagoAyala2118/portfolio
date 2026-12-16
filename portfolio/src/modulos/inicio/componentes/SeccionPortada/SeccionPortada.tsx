import { m } from 'motion/react'
import {
  crearTransicion,
  datosEstudio,
  LineaAnimada,
  rellenarConCeros,
  TextoRevelado,
  unirClases,
  useDestelloPuntero,
} from '../../../../compartido'
import { useIntegrantes } from '../../../integrantes'
import { useIrASeccion } from '../../../navegacion'
import { contenidoPortada } from '../../datos/contenidoInicio'
import estilos from './SeccionPortada.module.css'

const retrasoBase = 0.15
const separacionLineas = 0.1

/** Portada editorial: grilla de líneas finas, título metálico y contador. */
export function SeccionPortada() {
  const referenciaPortada = useDestelloPuntero<HTMLElement>()
  const irASeccion = useIrASeccion()
  const totalIntegrantes = useIntegrantes().length
  const retrasoFinal = retrasoBase + contenidoPortada.lineasTitulo.length * separacionLineas

  const aparecer = (retraso: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: crearTransicion(0.7, retraso),
  })

  return (
    <section ref={referenciaPortada} className={estilos.portada}>
      <span className={estilos.destello} aria-hidden="true" />
      <div className={unirClases('contenedor', estilos.marco)}>
        <m.div className={estilos.barraMeta} {...aparecer(0.05)}>
          <span className="etiqueta-meta">
            © {datosEstudio.anio} — {datosEstudio.nombre}
          </span>
          <span className="etiqueta-meta">{datosEstudio.ubicacion}</span>
          <span className="etiqueta-meta">
            Portfolio <span className={estilos.acento}>01</span>
          </span>
        </m.div>

        <div className={estilos.cuerpo}>
          <h1 className={estilos.titulo}>
            {contenidoPortada.lineasTitulo.map((linea, posicion) => (
              <TextoRevelado
                key={linea.texto}
                texto={linea.texto}
                alMontar
                metalico={linea.fuerte}
                retraso={retrasoBase + posicion * separacionLineas}
                className={linea.fuerte ? estilos.lineaFuerte : estilos.lineaLigera}
              />
            ))}
          </h1>

          <m.div className={estilos.contador} {...aparecer(retrasoFinal)}>
            <span className={estilos.cuadroAcento} aria-hidden="true" />
            <span className={unirClases(estilos.numero, 'texto-metalico')}>
              {rellenarConCeros(totalIntegrantes, 5)}
            </span>
            <span className="etiqueta-meta">Integrantes</span>
          </m.div>
        </div>

        <LineaAnimada retraso={retrasoFinal} />

        <m.dl className={estilos.filasMeta} {...aparecer(retrasoFinal + 0.1)}>
          {contenidoPortada.filasMeta.map((fila) => (
            <div key={fila.titulo} className={estilos.filaMeta}>
              <dt className="etiqueta-meta">{fila.titulo}:</dt>
              <dd>{fila.texto}</dd>
            </div>
          ))}
        </m.dl>

        <m.div className={estilos.pie} {...aparecer(retrasoFinal + 0.2)}>
          <p className={estilos.bajada}>{contenidoPortada.bajada}</p>
          <button type="button" className={estilos.indicador} onClick={() => irASeccion('equipo')}>
            <span className={estilos.indicadorLinea} aria-hidden="true" />
            Conocer al equipo
          </button>
        </m.div>
      </div>
    </section>
  )
}
