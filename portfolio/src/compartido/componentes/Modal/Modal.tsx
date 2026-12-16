import { AnimatePresence, m } from 'motion/react'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useBloqueoDesplazamiento } from '../../../nucleo/desplazamiento'
import { crearTransicion, duraciones } from '../../animaciones/configuracion'
import { useTeclaEscape } from '../../hooks/useTeclaEscape'
import { atraparFoco } from '../../utilidades/foco'
import { IconoCerrar } from '../Iconos/Iconos'
import estilos from './Modal.module.css'

interface PropiedadesModal {
  abierto: boolean
  alCerrar: () => void
  titulo: string
  children: ReactNode
  /** Texto pequeño sobre el título (p. ej. "Proyecto 01"). */
  etiqueta?: string
  /** Botones del pie del diálogo. */
  acciones?: ReactNode
}

/**
 * Diálogo accesible y genérico: no sabe nada del contenido que muestra.
 * Cierra con Escape o clic en el fondo, atrapa el foco y bloquea el scroll.
 */
export function Modal({ abierto, alCerrar, titulo, children, etiqueta, acciones }: PropiedadesModal) {
  const idTitulo = useId()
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
            className={estilos.dialogo}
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
            {etiqueta && <p className="etiqueta-meta">{etiqueta}</p>}
            <h2 id={idTitulo} className={estilos.titulo}>
              {titulo}
            </h2>
            <div className={estilos.contenido}>{children}</div>
            {acciones && <div className={estilos.acciones}>{acciones}</div>}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
