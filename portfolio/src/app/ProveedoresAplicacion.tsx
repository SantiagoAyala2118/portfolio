import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import type { ReactNode } from 'react'
import { ProveedorTransicion } from '../modulos/navegacion'
import { ProveedorTema } from '../modulos/tema'
import { ProveedorDesplazamiento } from '../nucleo/desplazamiento'

/**
 * Composición de proveedores en un único lugar (el orden importa):
 * - MotionConfig: respeta "reducir movimiento" del sistema operativo.
 * - LazyMotion + domAnimation: solo carga las funciones de animación que se usan
 *   (`strict` obliga a usar `m.*` en lugar de `motion.*`, que pesa más).
 * - La transición depende del scroll y del enrutador, por eso va al final.
 */
export function ProveedoresAplicacion({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <ProveedorTema>
          <ProveedorDesplazamiento>
            <ProveedorTransicion>{children}</ProveedorTransicion>
          </ProveedorDesplazamiento>
        </ProveedorTema>
      </LazyMotion>
    </MotionConfig>
  )
}
