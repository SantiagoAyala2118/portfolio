// Los estilos globales se cargan ANTES que la aplicación: así el CSS de cada
// componente (CSS Modules) puede sobrescribir las utilidades globales.
import '@fontsource-variable/outfit'
import 'lenis/dist/lenis.css'
import './estilos/tokens.css'
import './estilos/base.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Aplicacion } from './app/Aplicacion'

const elementoRaiz = document.getElementById('root')
if (!elementoRaiz) throw new Error('No se encontró el elemento raíz #root')

createRoot(elementoRaiz).render(
  <StrictMode>
    <Aplicacion />
  </StrictMode>,
)
