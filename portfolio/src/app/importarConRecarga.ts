/**
 * Recuperación ante despliegues nuevos.
 *
 * Cada build genera archivos con nombres nuevos (hash). Si alguien tenía el
 * sitio abierto y se publica una versión nueva, al navegar a una página
 * cargada bajo demanda su navegador pide un archivo que ya no existe y la
 * pantalla quedaría en blanco. Recargar trae el index.html nuevo, que apunta
 * a los archivos correctos.
 *
 * Se recarga UNA sola vez por sesión: si el archivo sigue sin existir, el
 * problema es otro y se deja propagar el error (evita bucles de recarga).
 */
const claveRecarga = 'portfolio:recarga-por-version-nueva'

/** sessionStorage puede no estar disponible (modo privado estricto). */
const almacenamiento = {
  leer: () => {
    try {
      return sessionStorage.getItem(claveRecarga)
    } catch {
      return null
    }
  },
  marcar: () => {
    try {
      sessionStorage.setItem(claveRecarga, '1')
      return true
    } catch {
      return false
    }
  },
  limpiar: () => {
    try {
      sessionStorage.removeItem(claveRecarga)
    } catch {
      // Sin almacenamiento no hay marca que limpiar
    }
  },
}

export const importarConRecarga =
  <T>(importar: () => Promise<T>) =>
  async (): Promise<T> => {
    try {
      const modulo = await importar()
      almacenamiento.limpiar()
      return modulo
    } catch (error) {
      const yaSeRecargo = almacenamiento.leer() !== null
      if (yaSeRecargo || !almacenamiento.marcar()) throw error
      window.location.reload()
      // La página se está recargando: esta promesa nunca se resuelve.
      return new Promise<T>(() => {})
    }
  }
