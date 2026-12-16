import { useEffect, useRef } from 'react'

/** Ejecuta `alPresionar` con Escape mientras `activo` sea verdadero. */
export const useTeclaEscape = (alPresionar: () => void, activo = true) => {
  // La ref evita re-suscribir el listener cada vez que cambia el callback.
  const referenciaCallback = useRef(alPresionar)
  useEffect(() => {
    referenciaCallback.current = alPresionar
  }, [alPresionar])

  useEffect(() => {
    if (!activo) return
    const alTeclear = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') referenciaCallback.current()
    }
    window.addEventListener('keydown', alTeclear)
    return () => window.removeEventListener('keydown', alTeclear)
  }, [activo])
}
