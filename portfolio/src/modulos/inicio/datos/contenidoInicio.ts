/**
 * Textos de la página de inicio, separados de los componentes para poder
 * editarlos (o traducirlos) sin tocar la interfaz. Ver DUDAS.md.
 */
export const contenidoPortada = {
  lineasTitulo: [
    { texto: 'Diseñamos y', fuerte: false },
    { texto: 'desarrollamos', fuerte: true },
    { texto: 'productos digitales.', fuerte: false },
  ],
  bajada: 'Un equipo freelance de cuatro personas que une diseño, desarrollo y estrategia en cada proyecto.',
  filasMeta: [
    { titulo: 'Qué hacemos', texto: 'Sitios, aplicaciones web y sistemas a medida.' },
    { titulo: 'Para quién', texto: 'Marcas y emprendimientos que buscan calidad sin vueltas.' },
    { titulo: 'Disponibilidad', texto: 'Abiertos a nuevos proyectos.' },
  ],
} as const

export const contenidoEquipo = {
  titulo: 'El equipo',
  descripcion: 'Cuatro perfiles, un mismo estándar. Cada integrante tiene su propio espacio con sus proyectos.',
} as const

export const palabrasCinta = ['Diseño', 'Desarrollo', 'Interfaces', 'Rendimiento', 'Estrategia', 'Producto'] as const

export interface Servicio {
  titulo: string
  descripcion: string
  etiquetas: readonly string[]
}

export const contenidoServicios = {
  titulo: 'Lo que hacemos',
  descripcion: 'Acompañamos cada proyecto desde la primera idea hasta su puesta en producción.',
  servicios: [
    {
      titulo: 'Diseño UI / UX',
      descripcion: 'Interfaces claras, consistentes y pensadas para quien las usa.',
      etiquetas: ['Investigación', 'Prototipos', 'Sistemas de diseño'],
    },
    {
      titulo: 'Desarrollo web',
      descripcion: 'Sitios y aplicaciones rápidas, accesibles y fáciles de mantener.',
      etiquetas: ['React', 'TypeScript', 'Animación'],
    },
    {
      titulo: 'Sistemas a medida',
      descripcion: 'Plataformas, paneles e integraciones que resuelven procesos reales.',
      etiquetas: ['APIs', 'Bases de datos', 'Automatización'],
    },
    {
      titulo: 'Mantenimiento',
      descripcion: 'Mejoras continuas, optimización y soporte una vez publicado el producto.',
      etiquetas: ['Rendimiento', 'SEO técnico', 'Soporte'],
    },
  ] satisfies Servicio[],
} as const

export const contenidoContacto = {
  pregunta: '¿Un proyecto en mente?',
  invitacion: 'Hablemos.',
  texto: 'Respondemos cada consulta en menos de 48 horas hábiles.',
  /** Se usan mientras no haya un correo en datosEstudio. */
  textoSinCorreo:
    'Escribe a cualquiera del equipo: sus redes están en cada perfil. Respondemos en menos de 48 horas hábiles.',
  accionSinCorreo: 'Elegir con quién hablar',
} as const
