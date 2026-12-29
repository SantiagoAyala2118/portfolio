import type { Presentacion } from '../dominio/presentacion.ts'

/**
 * Nombre, rol y descripción de cada integrante, definidos por el equipo.
 * vite.config.ts también lee este archivo, para generar el SEO de cada
 * perfil: no debe importar imágenes ni React.
 */
export const presentaciones = {
  santiago: {
    slug: 'santiago-ayala',
    nombre: 'Santiago',
    apellido: 'Ayala',
    rol: 'Desarrollador backend y analista de seguridad y de negocio',
    descripcion:
      'Desarrolla la API de cada proyecto, analiza sus reglas de negocio y releva los riesgos de seguridad según OWASP para aplicar las mitigaciones necesarias.',
  },
  maximo: {
    slug: 'maximo-colman',
    nombre: 'Máximo',
    apellido: 'Colman',
    rol: 'Scrum Master y enlace con los interesados',
    descripcion:
      'Conduce las entrevistas, releva los requerimientos funcionales y los comunica al equipo y a los interesados, además de acompañar la metodología de trabajo.',
  },
  ramiro: {
    slug: 'ramiro-roman',
    nombre: 'Ramiro',
    apellido: 'Roman',
    rol: 'DevOps y analista de datos',
    descripcion:
      'Arma el entorno de contenedores y la integración continua, y analiza los datos para construir métricas, estadísticas y mapas de impacto.',
  },
  lucas: {
    slug: 'lucas-zigaran',
    nombre: 'Lucas',
    apellido: 'Zigaran',
    rol: 'Desarrollador frontend',
    descripcion:
      'Desarrolla interfaces web y móviles: convierte cada idea en pantallas claras, rápidas y accesibles, y cuida la experiencia de quien las usa.',
  },
} satisfies Record<string, Presentacion>
