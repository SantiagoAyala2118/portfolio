import { m, type Variants } from 'motion/react'
import { crearTransicion, curvas, datosEstudio } from '../../../../compartido'
import { useEstadoCortina } from '../../hooks/useTransicion'
import { SimboloMarca } from '../SimboloMarca/SimboloMarca'
import estilos from './CortinaTransicion.module.css'

const cantidadPaneles = 4
const separacionPaneles = 0.045

const variantesPanel: Variants = {
  inactiva: { scaleY: 0, transition: { duration: 0 } },
  cubriendo: (posicion: number) => ({
    scaleY: 1,
    transition: crearTransicion(0.42, posicion * separacionPaneles, curvas.entradaSalida),
  }),
  descubriendo: (posicion: number) => ({
    scaleY: 0,
    transition: crearTransicion(0.5, 0.06 + posicion * separacionPaneles, curvas.entradaSalida),
  }),
}

const variantesMarca: Variants = {
  inactiva: { opacity: 0 },
  cubriendo: { opacity: 1, transition: crearTransicion(0.3, 0.18) },
  descubriendo: { opacity: 0, transition: crearTransicion(0.2) },
}

/**
 * Cortina metálica de cuatro paneles (uno por integrante) que cubre la
 * pantalla durante el cambio de página.
 */
export function CortinaTransicion() {
  const { fase, alCubrirse, alDescubrirse } = useEstadoCortina()
  const ultimoPanel = cantidadPaneles - 1

  const alTerminarAnimacion = (definicion: unknown) => {
    if (definicion === 'cubriendo') alCubrirse()
    if (definicion === 'descubriendo') alDescubrirse()
  }

  return (
    <div className={estilos.cortina} data-fase={fase} aria-hidden="true">
      {Array.from({ length: cantidadPaneles }, (_, posicion) => (
        <m.span
          key={posicion}
          className={estilos.panel}
          style={{ transformOrigin: fase === 'descubriendo' ? '50% 0%' : '50% 100%' }}
          custom={posicion}
          variants={variantesPanel}
          initial="inactiva"
          animate={fase}
          onAnimationComplete={posicion === ultimoPanel ? alTerminarAnimacion : undefined}
        />
      ))}
      <m.span className={estilos.marca} variants={variantesMarca} initial="inactiva" animate={fase}>
        <SimboloMarca unColor className={estilos.simbolo} />
        {datosEstudio.nombre}
      </m.span>
    </div>
  )
}
