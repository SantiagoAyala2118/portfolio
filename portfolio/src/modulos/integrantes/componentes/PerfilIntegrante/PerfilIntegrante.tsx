import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  crearTransicion,
  formatearIndice,
  LineaAnimada,
  rellenarConCeros,
  Revelar,
  TextoRevelado,
} from '../../../../compartido'
import type { Integrante } from '../../dominio/tipos'
import estilos from './PerfilIntegrante.module.css'

interface PropiedadesPerfilIntegrante {
  integrante: Integrante
  posicion: number
  total: number
}

/** Cabecera del perfil: nombre editorial, datos y retrato con paralaje suave. */
export function PerfilIntegrante({ integrante, posicion, total }: PropiedadesPerfilIntegrante) {
  const { nombre, apellido, rol, descripcion, foto, encuadreFoto } = integrante
  const reducirMovimiento = useReducedMotion()
  const { scrollY } = useScroll()
  const desplazamientoFoto = useTransform(scrollY, [0, 900], [0, reducirMovimiento ? 0 : 140])

  const datos = [
    { titulo: 'Especialidad', valor: integrante.especialidades.join(' · ') },
    { titulo: 'Herramientas', valor: integrante.herramientas.join(' · ') },
    { titulo: 'Ubicación', valor: integrante.ubicacion },
  ]

  return (
    <section className={estilos.perfil}>
      <div className={estilos.texto}>
        <p className="etiqueta-meta">
          Integrante <span className={estilos.acento}>{formatearIndice(posicion)}</span> / {rellenarConCeros(total)}
        </p>

        <h1 className={estilos.nombre}>
          <TextoRevelado texto={nombre} alMontar retraso={0.15} className={estilos.nombreLigero} />
          <TextoRevelado texto={apellido} alMontar retraso={0.25} metalico className={estilos.apellido} />
        </h1>

        <LineaAnimada acentuada retraso={0.45} className={estilos.lineaAcento} />

        <Revelar retraso={0.35} className={estilos.presentacion}>
          <p className={estilos.rol}>{rol}</p>
          <p className={estilos.descripcion}>{descripcion}</p>
        </Revelar>

        <Revelar retraso={0.5}>
          <dl className={estilos.datos}>
            {datos.map((dato) => (
              <div key={dato.titulo} className={estilos.dato}>
                <dt className="etiqueta-meta">{dato.titulo}</dt>
                <dd>{dato.valor}</dd>
              </div>
            ))}
          </dl>
        </Revelar>
      </div>

      <figure className={estilos.figura}>
        <span className={estilos.halo} aria-hidden="true" />
        <m.div
          className={estilos.marcoFoto}
          style={{ y: desplazamientoFoto }}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={crearTransicion(1.1, 0.1)}
        >
          <img
            src={foto}
            alt={`Retrato de ${nombre} ${apellido}`}
            width={1000}
            height={1250}
            className={estilos.foto}
            style={{ objectPosition: encuadreFoto }}
            fetchPriority="high"
          />
        </m.div>
        <figcaption className={`etiqueta-meta ${estilos.leyenda}`}>
          {nombre} {apellido} — {rol}
        </figcaption>
      </figure>
    </section>
  )
}
