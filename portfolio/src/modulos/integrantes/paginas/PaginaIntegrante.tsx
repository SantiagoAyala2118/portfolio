import { useParams } from 'react-router'
import { unirClases, useTituloDocumento } from '../../../compartido'
import { PaginaNoEncontrada } from '../../errores'
import { EnlaceTransicion, rutas } from '../../navegacion'
import { ListaProyectos } from '../../proyectos'
import { useTemaDePagina } from '../../tema'
import { NavegacionIntegrantes } from '../componentes/NavegacionIntegrantes/NavegacionIntegrantes'
import { PerfilIntegrante } from '../componentes/PerfilIntegrante/PerfilIntegrante'
import { useIntegrante } from '../hooks/useIntegrantes'
import estilos from './PaginaIntegrante.module.css'

/**
 * Página contenedora del perfil: resuelve el integrante a partir de la URL,
 * aplica su tema y compone los componentes de presentación.
 */
export default function PaginaIntegrante() {
  const { slug } = useParams()
  const resultado = useIntegrante(slug)
  const integrante = resultado?.integrante

  useTemaDePagina(integrante?.idTema ?? 'base')
  useTituloDocumento(integrante && `${integrante.nombre} ${integrante.apellido}`)

  if (!resultado || !integrante) return <PaginaNoEncontrada />

  return (
    // La `key` fuerza el remontaje al pasar de un integrante a otro,
    // así las animaciones de entrada se repiten en cada perfil.
    <main key={integrante.slug} className={estilos.pagina}>
      <div className={unirClases('contenedor', estilos.barra)}>
        <EnlaceTransicion ruta={rutas.seccionInicio('equipo')} className={estilos.volver}>
          ← Todo el equipo
        </EnlaceTransicion>
        <span className="etiqueta-meta">{integrante.rol}</span>
      </div>
      <div className="contenedor">
        <PerfilIntegrante integrante={integrante} posicion={resultado.posicion} total={resultado.total} />
        <ListaProyectos proyectos={integrante.proyectos} nombreAutor={integrante.nombre} />
      </div>
      <NavegacionIntegrantes anterior={resultado.anterior} siguiente={resultado.siguiente} />
    </main>
  )
}
