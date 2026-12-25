import { useId } from 'react'
import { BotonMetalico, IconoCandado, IconoFlechaDiagonal, IconoGithub, Modal } from '../../../../compartido'
import type { Proyecto } from '../../dominio/tipos'
import { IlustracionProyecto } from '../IlustracionProyecto/IlustracionProyecto'
import estilos from './DetalleProyecto.module.css'

interface PropiedadesDetalleProyecto {
  proyecto: Proyecto | null
  nombreAutor: string
  alCerrar: () => void
}

/**
 * Modal de detalle: portada con la vista del proyecto y, debajo, el título
 * a la izquierda y Problema / Solución / Arquitectura / Tecnologías a la derecha.
 */
export function DetalleProyecto({ proyecto, nombreAutor, alCerrar }: PropiedadesDetalleProyecto) {
  const idTitulo = useId()

  return (
    <Modal abierto={proyecto !== null} alCerrar={alCerrar} idTitulo={idTitulo} ancho="amplio">
      {proyecto && (
        <article className={estilos.detalle}>
          <header className={estilos.portada}>
            <IlustracionProyecto tipo={proyecto.ilustracion} capturas={proyecto.capturas} className={estilos.vista} />
            <div className={estilos.leyenda}>
              <span className={estilos.leyendaTitulo}>{proyecto.titulo}</span>
              <span className="etiqueta-meta">{proyecto.etiquetas.join(' · ')}</span>
            </div>
          </header>

          <div className={estilos.cuerpo}>
            <div className={estilos.presentacion}>
              <p className="etiqueta-meta">Proyecto {proyecto.enEquipo ? 'del equipo' : `de ${nombreAutor}`}</p>
              <h2 id={idTitulo} className={estilos.titulo}>
                {proyecto.titulo}
              </h2>
              <p className={estilos.resumen}>{proyecto.resumen}</p>
              {(proyecto.sitio || proyecto.repositorio) && (
                <div className={estilos.enlaces}>
                  {proyecto.sitio && (
                    <BotonMetalico
                      href={proyecto.sitio}
                      target="_blank"
                      rel="noreferrer"
                      icono={<IconoFlechaDiagonal width={17} height={17} />}
                    >
                      Ver sitio
                    </BotonMetalico>
                  )}
                  {proyecto.repositorio && (
                    <BotonMetalico
                      href={proyecto.repositorio}
                      target="_blank"
                      rel="noreferrer"
                      icono={<IconoGithub width={17} height={17} />}
                    >
                      Ver en GitHub
                    </BotonMetalico>
                  )}
                </div>
              )}
              {proyecto.repositorioPrivado && (
                <p className={estilos.avisoPrivado}>
                  <IconoCandado width={16} height={16} />
                  Proyecto con repositorio privado: el código no está disponible públicamente.
                </p>
              )}
            </div>

            <dl className={estilos.secciones}>
              {[
                { titulo: 'Problema', contenido: proyecto.detalle.problema },
                { titulo: 'Solución', contenido: proyecto.detalle.solucion },
                { titulo: 'Arquitectura', contenido: proyecto.detalle.arquitectura },
              ].map(({ titulo, contenido }) => (
                <div key={titulo} className={estilos.seccion}>
                  <dt className="etiqueta-meta">{titulo}</dt>
                  <dd>
                    <p>{contenido.texto}</p>
                    {contenido.puntos && (
                      <ul className={estilos.puntos}>
                        {contenido.puntos.map((punto) => (
                          <li key={punto.titulo}>
                            <strong>{punto.titulo}:</strong> {punto.texto}
                          </li>
                        ))}
                      </ul>
                    )}
                  </dd>
                </div>
              ))}
              <div className={estilos.seccion}>
                <dt className="etiqueta-meta">Tecnologías</dt>
                <dd className={estilos.tecnologias}>
                  {proyecto.detalle.tecnologias.map((tecnologia) => (
                    <span key={tecnologia} className={estilos.tecnologia}>
                      {tecnologia}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </article>
      )}
    </Modal>
  )
}
