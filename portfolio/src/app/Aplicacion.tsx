import { BrowserRouter } from 'react-router'
// Import directo: pasar por el índice del módulo traería la página 404 al
// paquete principal, y esa página se descarga recién cuando hace falta.
import { LimiteErrores } from '../modulos/errores/componentes/LimiteErrores/LimiteErrores'
import { DisenoBase } from '../modulos/navegacion'
import { ProveedoresAplicacion } from './ProveedoresAplicacion'
import { RutasAplicacion } from './RutasAplicacion'

/** Raíz de la aplicación: límite de errores -> enrutador -> proveedores -> estructura -> rutas. */
export function Aplicacion() {
  return (
    <LimiteErrores>
      <BrowserRouter>
        <ProveedoresAplicacion>
          <DisenoBase>
            <RutasAplicacion />
          </DisenoBase>
        </ProveedoresAplicacion>
      </BrowserRouter>
    </LimiteErrores>
  )
}
