import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router'
import PaginaInicio from '../modulos/inicio/paginas/PaginaInicio'
import { patronesRuta } from '../modulos/navegacion'
import { importarConRecarga } from './importarConRecarga'

// Las páginas secundarias se separan en chunks propios (code splitting).
const cargarPaginaIntegrante = () => import('../modulos/integrantes/paginas/PaginaIntegrante')
const cargarPaginaNoEncontrada = () => import('../modulos/errores/paginas/PaginaNoEncontrada')

// Si un despliegue nuevo dejó obsoletos los chunks, se recarga una vez.
const PaginaIntegrante = lazy(importarConRecarga(cargarPaginaIntegrante))
const PaginaNoEncontrada = lazy(importarConRecarga(cargarPaginaNoEncontrada))

/** Precarga el perfil cuando el navegador está ocioso: el clic se siente instantáneo. */
const usePrecargaEnReposo = () => {
  useEffect(() => {
    // Si la precarga falla no pasa nada: el reintento ocurre al navegar.
    const precargar = () => void cargarPaginaIntegrante().catch(() => undefined)
    if ('requestIdleCallback' in window) {
      const identificador = window.requestIdleCallback(precargar)
      return () => window.cancelIdleCallback(identificador)
    }
    const temporizador = setTimeout(precargar, 1500)
    return () => clearTimeout(temporizador)
  }, [])
}

export function RutasAplicacion() {
  usePrecargaEnReposo()

  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path={patronesRuta.inicio} element={<PaginaInicio />} />
        <Route path={patronesRuta.integrante} element={<PaginaIntegrante />} />
        <Route path={patronesRuta.noEncontrada} element={<PaginaNoEncontrada />} />
      </Routes>
    </Suspense>
  )
}
