import fotoLucas from '../../../integrantes/portfolio-lucas.png'
import fotoMaximo from '../../../integrantes/portfolio-maximo.png'
import fotoRamiro from '../../../integrantes/portfolio-ramiro.png'
import fotoSanti from '../../../integrantes/portfolio-santi.png'
import type { Proyecto } from '../../proyectos'
import type { Integrante } from '../dominio/tipos'

/**
 * Proyectos de ejemplo: los botones existen pero están deshabilitados
 * hasta que cada integrante cargue sus casos reales (ver DUDAS.md).
 */
const crearProyectosPendientes = (prefijo: string): Proyecto[] =>
  [
    { titulo: 'Proyecto 01', categoria: 'Caso de estudio', anio: 2026 },
    { titulo: 'Proyecto 02', categoria: 'Desarrollo web', anio: 2026 },
    { titulo: 'Proyecto 03', categoria: 'Producto digital', anio: 2025 },
  ].map((proyecto, posicion) => ({ ...proyecto, id: `${prefijo}-${posicion + 1}`, habilitado: false }))

/**
 * Fuente de datos estática. Los roles y responsabilidades son los definidos
 * por el equipo; las herramientas siguen siendo provisorias (ver DUDAS.md).
 */
export const integrantesDatos: Integrante[] = [
  {
    slug: 'santiago-ayala',
    nombre: 'Santiago',
    apellido: 'Ayala',
    rol: 'Desarrollador backend y analista de seguridad y de negocio',
    descripcion:
      'Desarrolla la API de cada proyecto, analiza sus reglas de negocio y releva los riesgos de seguridad según OWASP para aplicar las mitigaciones necesarias.',
    ubicacion: 'Argentina',
    especialidades: ['Desarrollo de APIs', 'Seguridad (OWASP)', 'Reglas de negocio'],
    herramientas: ['Node.js', 'TypeScript', 'SQL'],
    foto: fotoSanti,
    encuadreFoto: '50% 30%',
    idTema: 'grafito',
    redes: [
      { tipo: 'github', url: 'https://github.com/SantiagoAyala2118' },
      { tipo: 'linkedin', url: 'https://www.linkedin.com/in/santiagoayala-dev/' },
      { tipo: 'instagram', url: 'https://www.instagram.com/ssanti21_/' },
    ],
    proyectos: crearProyectosPendientes('santiago'),
  },
  {
    slug: 'maximo-colman',
    nombre: 'Máximo',
    apellido: 'Colman',
    rol: 'Scrum Master y enlace con los interesados',
    descripcion:
      'Conduce las entrevistas, releva los requerimientos funcionales y los comunica al equipo y a los interesados, además de acompañar la metodología de trabajo.',
    ubicacion: 'Argentina',
    especialidades: ['Scrum', 'Relevamiento de requerimientos', 'Comunicación con interesados'],
    herramientas: ['Jira', 'Notion', 'Figma'],
    foto: fotoMaximo,
    encuadreFoto: '50% 25%',
    idTema: 'celeste',
    redes: [
      { tipo: 'github', url: 'https://github.com/MaxiColmena' },
      { tipo: 'linkedin', url: 'https://www.linkedin.com/in/m%C3%A1ximo-colman-5214a9390/' },
      { tipo: 'instagram', url: 'https://www.instagram.com/maxi_colmena/' },
    ],
    proyectos: crearProyectosPendientes('maximo'),
  },
  {
    slug: 'ramiro-roman',
    nombre: 'Ramiro',
    apellido: 'Román',
    rol: 'DevOps y analista de datos',
    descripcion:
      'Arma el entorno de contenedores y la integración continua, y analiza los datos para construir métricas, estadísticas y mapas de impacto.',
    ubicacion: 'Argentina',
    especialidades: ['Contenedores', 'Integración continua', 'Análisis de datos'],
    herramientas: ['Docker', 'GitHub Actions', 'Python'],
    foto: fotoRamiro,
    encuadreFoto: '50% 20%',
    idTema: 'azul',
    redes: [
      { tipo: 'github', url: 'https://github.com/ramirorn' },
      { tipo: 'linkedin', url: 'https://www.linkedin.com/in/ramiro-roman-179702320/' },
      { tipo: 'instagram', url: 'https://www.instagram.com/ramiro.rroman/' },
    ],
    proyectos: crearProyectosPendientes('ramiro'),
  },
  {
    slug: 'lucas-zigaran',
    nombre: 'Lucas',
    apellido: 'Zigaran',
    rol: 'Desarrollador frontend y de base de datos',
    descripcion:
      'Desarrolla la interfaz web de cada proyecto y se encarga del diseño y el mantenimiento de su modelo de datos.',
    ubicacion: 'Argentina',
    especialidades: ['Interfaces web', 'Modelado de datos', 'Bases de datos'],
    herramientas: ['React', 'TypeScript', 'SQL'],
    foto: fotoLucas,
    encuadreFoto: '50% 30%',
    idTema: 'morado',
    redes: [
      { tipo: 'github', url: 'https://github.com/Simetriq' },
      { tipo: 'linkedin', url: 'https://www.linkedin.com/in/lucas-natanael-zigaran-595b44321/' },
      { tipo: 'instagram', url: 'https://www.instagram.com/luca.sz9946/' },
    ],
    proyectos: crearProyectosPendientes('lucas'),
  },
]
