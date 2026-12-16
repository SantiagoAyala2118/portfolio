import Lenis from 'lenis'
import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import {
  ContextoDesplazamiento,
  type AccionesDesplazamiento,
  type DestinoDesplazamiento,
  type OpcionesDesplazamiento,
} from './ContextoDesplazamiento'

/** `lerp` más alto = scroll más ágil. 0.1 es el valor por defecto de Lenis. */
const configuracionLenis = { lerp: 0.13, wheelMultiplier: 1.05, autoRaf: true, anchors: true }

const resolverElemento = (destino: DestinoDesplazamiento) =>
  typeof destino === 'string' ? document.querySelector<HTMLElement>(destino) : destino

/** Fallback nativo, usado si Lenis aún no existe (p. ej. durante el primer render). */
const desplazarNativo = (destino: DestinoDesplazamiento, opciones: OpcionesDesplazamiento) => {
  const comportamiento: ScrollBehavior = opciones.inmediato ? 'instant' : 'smooth'
  const objetivo = resolverElemento(destino)
  if (typeof objetivo === 'number') {
    window.scrollTo({ top: objetivo, behavior: comportamiento })
    return
  }
  if (!objetivo) return
  const top = objetivo.getBoundingClientRect().top + window.scrollY + (opciones.desfase ?? 0)
  window.scrollTo({ top, behavior: comportamiento })
}

export function ProveedorDesplazamiento({ children }: { children: ReactNode }) {
  const referenciaLenis = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis(configuracionLenis)
    referenciaLenis.current = lenis
    return () => {
      lenis.destroy()
      referenciaLenis.current = null
    }
  }, [])

  // Las acciones leen la ref en el momento de usarse: el valor del contexto
  // es estable y sus consumidores nunca se re-renderizan por el scroll.
  const acciones = useMemo<AccionesDesplazamiento>(
    () => ({
      irA: (destino, opciones = {}) => {
        const lenis = referenciaLenis.current
        if (!lenis) return desplazarNativo(destino, opciones)
        const objetivo = resolverElemento(destino)
        if (objetivo === null) return
        lenis.scrollTo(objetivo, {
          immediate: opciones.inmediato,
          offset: opciones.desfase ?? 0,
          force: true,
          duration: 1,
        })
      },
      detener: () => referenciaLenis.current?.stop(),
      reanudar: () => referenciaLenis.current?.start(),
    }),
    [],
  )

  return <ContextoDesplazamiento.Provider value={acciones}>{children}</ContextoDesplazamiento.Provider>
}
