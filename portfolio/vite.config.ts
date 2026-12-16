import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { imagetools } from 'vite-imagetools'

/**
 * Las fotos de `src/integrantes` pesan ~1.8 MB cada una en PNG.
 * Se convierten a WebP en tiempo de compilación sin tocar los originales,
 * así el proceso es reproducible y los archivos fuente quedan intactos.
 */
const esFotoDeIntegrante = (url: URL) => url.pathname.includes('/integrantes/')

export default defineConfig({
  plugins: [
    react(),
    imagetools({
      defaultDirectives: (url) =>
        esFotoDeIntegrante(url)
          ? new URLSearchParams({ format: 'webp', w: '1000', quality: '78' })
          : new URLSearchParams(),
    }),
  ],
})
