import '@fontsource-variable/outfit'
import 'lenis/dist/lenis.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Aplicacion } from './app/Aplicacion'
import './estilos/tokens.css'
import './estilos/base.css'

const elementoRaiz = document.getElementById('root')
if (!elementoRaiz) throw new Error('No se encontró el elemento raíz #root')

createRoot(elementoRaiz).render(
  <StrictMode>
    <Aplicacion />
  </StrictMode>,
)
