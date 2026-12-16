import { useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { aplicarVariablesTema } from '../dominio/crearVariablesTema'
import { obtenerTema } from '../dominio/temas'
import type { IdTema } from '../dominio/tipos'
import { ContextoTema } from './ContextoTema'

const actualizarColorNavegador = (color: string) => {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
}

interface PropiedadesProveedorTema {
  children: ReactNode
  temaInicial?: IdTema
}

/**
 * Mantiene el tema activo y lo vuelca en variables CSS de `<html>`.
 * La transición de color la resuelve CSS (`@property` + `transition`),
 * por lo que React no re-renderiza nada durante la animación.
 */
export function ProveedorTema({ children, temaInicial = 'base' }: PropiedadesProveedorTema) {
  const [idTemaActivo, setIdTemaActivo] = useState<IdTema>(temaInicial)

  useLayoutEffect(() => {
    const { paleta } = obtenerTema(idTemaActivo)
    aplicarVariablesTema(paleta)
    actualizarColorNavegador(paleta.fondo)
    document.documentElement.dataset.tema = idTemaActivo
  }, [idTemaActivo])

  const valor = useMemo(
    () => ({ idTemaActivo, aplicarTema: setIdTemaActivo }),
    [idTemaActivo],
  )

  return <ContextoTema.Provider value={valor}>{children}</ContextoTema.Provider>
}
