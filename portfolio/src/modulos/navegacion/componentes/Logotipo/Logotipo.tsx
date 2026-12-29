import { datosEstudio } from '../../../../compartido'
import { rutas } from '../../rutas'
import { EnlaceTransicion } from '../EnlaceTransicion'
import { SimboloMarca } from '../SimboloMarca/SimboloMarca'
import estilos from './Logotipo.module.css'

/** Símbolo + nombre del estudio. Siempre lleva al inicio. */
export function Logotipo() {
  return (
    <EnlaceTransicion ruta={rutas.inicio()} className={estilos.logotipo} aria-label={`${datosEstudio.nombre}, ir al inicio`}>
      <SimboloMarca className={estilos.simbolo} />
      <span className={estilos.textos}>
        <span className={estilos.nombre}>{datosEstudio.nombre}</span>
        <span className={estilos.descripcion}>{datosEstudio.descripcionCorta}</span>
      </span>
    </EnlaceTransicion>
  )
}
