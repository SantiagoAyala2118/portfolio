interface DatosEstudio {
  nombre: string
  nombreCorto: string
  descripcionCorta: string
  ubicacion: string
  anio: number
  /** Solo una casilla que exista: si falta, la sección de contacto lleva al equipo. */
  correo?: string
}

/**
 * Datos institucionales del equipo. El nombre es provisorio y el correo está
 * pendiente (ver DUDAS.md). No usar un correo de relleno: quien registre ese
 * dominio recibiría los mensajes de los clientes.
 * Las redes sociales son personales: viven en los datos de cada integrante.
 */
export const datosEstudio: DatosEstudio = {
  nombre: 'Cuatro Estudio',
  nombreCorto: 'C4',
  descripcionCorta: 'Diseño y desarrollo digital',
  ubicacion: 'Argentina',
  anio: new Date().getFullYear(),
}
