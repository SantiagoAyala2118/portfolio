/**
 * Datos institucionales del equipo. Son marcadores de posición:
 * ver DUDAS.md (nombre del estudio, correo y redes están pendientes).
 */
export const datosEstudio = {
  nombre: 'Cuatro Estudio',
  nombreCorto: 'C4',
  descripcionCorta: 'Diseño y desarrollo digital',
  ubicacion: 'Argentina',
  anio: new Date().getFullYear(),
  correo: 'contacto@cuatroestudio.dev',
  redes: [
    { nombre: 'GitHub', url: 'https://github.com' },
    { nombre: 'LinkedIn', url: 'https://www.linkedin.com' },
    { nombre: 'Instagram', url: 'https://www.instagram.com' },
  ],
} as const
