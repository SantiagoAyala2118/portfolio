interface DatosEstudio {
  nombre: string
  descripcionCorta: string
  /** Texto que muestran los buscadores y las redes al compartir el sitio. */
  descripcion: string
  /** Dirección oficial, sin barra final: de acá salen el SEO y el sitemap. */
  direccion: string
  ubicacion: string
  anio: number
  /** Solo una casilla que exista: si falta, la sección de contacto lleva al equipo. */
  correo?: string
  /** Cuenta del equipo. Las personales están en los datos de cada integrante. */
  instagram: { usuario: string; url: string }
}

/**
 * Datos institucionales del equipo: única fuente del nombre, la dirección, el
 * correo y el Instagram.
 *
 * vite.config.ts también lee este archivo: no debe importar imágenes ni React.
 */
export const datosEstudio: DatosEstudio = {
  nombre: 'Mate&Deploy',
  descripcionCorta: 'Diseño y desarrollo digital',
  descripcion:
    'Portfolio colectivo de un equipo freelance de diseño y desarrollo web: interfaces, sitios y sistemas a medida.',
  direccion: 'https://mateydeploy.com',
  ubicacion: 'Argentina',
  anio: new Date().getFullYear(),
  correo: 'hola@mateydeploy.com',
  instagram: { usuario: 'mateydeploy', url: 'https://www.instagram.com/mateydeploy/' },
}
