import { BrowserRouter } from 'react-router'
import { DisenoBase } from '../modulos/navegacion'
import { ProveedoresAplicacion } from './ProveedoresAplicacion'
import { RutasAplicacion } from './RutasAplicacion'

/** Raíz de la aplicación: enrutador -> proveedores -> estructura -> rutas. */
export function Aplicacion() {
  return (
    <BrowserRouter>
      <ProveedoresAplicacion>
        <DisenoBase>
          <RutasAplicacion />
        </DisenoBase>
      </ProveedoresAplicacion>
    </BrowserRouter>
  )
}
