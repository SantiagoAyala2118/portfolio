import { AnimatePresence, m } from 'motion/react'
import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useBloqueoDesplazamiento } from '../../../nucleo/desplazamiento'
import { crearTransicion, duraciones } from '../../animaciones/configuracion'
import { useTeclaEscape } from '../../hooks/useTeclaEscape'
import { unirClases } from '../../utilidades/clases'
import { atraparFoco } from '../../utilidades/foco'
import { IconoCerrar } from '../Iconos/Iconos'
import estilos from './Modal.module.css'

export type AnchoModal = 'compacto' | 'amplio'

interface PropiedadesModal {
  abierto: boolean
  alCerrar: () => void
  /** `id` del título que renderiza el contenido (para `aria-labelledby`). */
  idTitulo: string
  children: ReactNode
  ancho?: AnchoModal
}

/**
 * Carcasa de diálogo accesible: fondo, animación, foco atrapado, cierre con
 * Escape o clic afuera y bloqueo del scroll. NO decide el contenido: cada
 * consumidor compone el suyo y le pasa el `id` de su título.
 */
export function Modal({ abierto, alCerrar, idTitulo, children, ancho = 'compacto' }: PropiedadesModal) {
  const referenciaDialogo = useRef<HTMLDivElement>(null)

  useTeclaEscape(alCerrar, abierto)
  useBloqueoDesplazamiento(abierto)

  useEffect(() => {
    if (!abierto) return
    const elementoPrevio = document.activeElement as HTMLElement | null
    referenciaDialogo.current?.focus()
    return () => elementoPrevio?.focus()
  }, [abierto])

  return createPortal(
    <AnimatePresence>
      {abierto && (
        <m.div
          key="capa-modal"
          className={estilos.capa}
          onClick={alCerrar}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={crearTransicion(duraciones.rapida)}
        >
          <m.div
            ref={referenciaDialogo}
            role="dialog"
            aria-modal="true"
            aria-labelledby={idTitulo}
            tabIndex={-1}
            className={unirClases(estilos.dialogo, estilos[ancho])}
            onClick={(evento) => evento.stopPropagation()}
            onKeyDown={(evento) => atraparFoco(evento, referenciaDialogo.current)}
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={crearTransicion(duraciones.media)}
            data-lenis-prevent
          >
            <span className={estilos.reflejo} aria-hidden="true" />
            <button type="button" className={estilos.cerrar} onClick={alCerrar} aria-label="Cerrar diálogo">
              <IconoCerrar />
            </button>
            <div className={estilos.contenido}>{children}</div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
