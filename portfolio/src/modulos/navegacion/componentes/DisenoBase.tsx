import type { ReactNode } from 'react'
import { GranoPelicula } from '../../../compartido'
import { CortinaTransicion } from './CortinaTransicion/CortinaTransicion'
import { Encabezado } from './Encabezado/Encabezado'
import { PiePagina } from './PiePagina/PiePagina'
import { RestauradorDesplazamiento } from './RestauradorDesplazamiento'

/** Estructura común a todas las páginas (patrón Layout). */
export function DisenoBase({ children }: { children: ReactNode }) {
  return (
    <>
      <RestauradorDesplazamiento />
      <Encabezado />
      {children}
      <PiePagina />
      <GranoPelicula />
      <CortinaTransicion />
    </>
  )
}
