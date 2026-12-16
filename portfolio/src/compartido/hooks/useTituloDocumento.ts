import { useEffect } from 'react'
import { datosEstudio } from '../configuracion/datosEstudio'

/** Actualiza el título de la pestaña: "Sección — Nombre del estudio". */
export const useTituloDocumento = (titulo?: string) => {
  useEffect(() => {
    document.title = titulo ? `${titulo} — ${datosEstudio.nombre}` : datosEstudio.nombre
  }, [titulo])
}
