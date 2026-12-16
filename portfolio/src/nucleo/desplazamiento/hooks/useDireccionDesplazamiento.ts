import { useEffect, useState } from 'react'

export interface EstadoDireccion {
  haciaAbajo: boolean
  superoUmbral: boolean
}

/**
 * Observa el scroll de la ventana (Lenis también lo actualiza) y expone
 * la dirección. Solo provoca un render cuando el estado realmente cambia.
 */
export const useDireccionDesplazamiento = (umbral = 80): EstadoDireccion => {
  const [estado, setEstado] = useState<EstadoDireccion>({ haciaAbajo: false, superoUmbral: false })

  useEffect(() => {
    let ultimaPosicion = window.scrollY
    let cuadroPendiente = 0

    const medir = () => {
      cuadroPendiente = 0
      const posicion = window.scrollY
      const diferencia = posicion - ultimaPosicion
      if (Math.abs(diferencia) < 4) return
      ultimaPosicion = posicion
      const siguiente = { haciaAbajo: diferencia > 0, superoUmbral: posicion > umbral }
      setEstado((anterior) =>
        anterior.haciaAbajo === siguiente.haciaAbajo && anterior.superoUmbral === siguiente.superoUmbral
          ? anterior
          : siguiente,
      )
    }

    const alDesplazar = () => {
      if (!cuadroPendiente) cuadroPendiente = requestAnimationFrame(medir)
    }

    window.addEventListener('scroll', alDesplazar, { passive: true })
    return () => {
      window.removeEventListener('scroll', alDesplazar)
      cancelAnimationFrame(cuadroPendiente)
    }
  }, [umbral])

  return estado
}
