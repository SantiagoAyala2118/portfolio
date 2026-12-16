import { useContext, useEffect } from 'react'
import { ContextoTema } from '../contexto/ContextoTema'
import type { IdTema } from '../dominio/tipos'

export const useTema = () => {
  const contexto = useContext(ContextoTema)
  if (!contexto) throw new Error('useTema debe usarse dentro de <ProveedorTema>')
  return contexto
}

/** Declara el tema que corresponde a la página que lo invoca. */
export const useTemaDePagina = (idTema: IdTema) => {
  const { aplicarTema } = useTema()
  useEffect(() => {
    aplicarTema(idTema)
  }, [aplicarTema, idTema])
}
