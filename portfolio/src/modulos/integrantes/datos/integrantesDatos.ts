import fotoLucas from '../../../integrantes/portfolio-lucas.png'
import fotoMaximo from '../../../integrantes/portfolio-maximo.png'
import fotoRamiro from '../../../integrantes/portfolio-ramiro.png'
import fotoSanti from '../../../integrantes/portfolio-santi.png'
import { completarConEjemplos, crearProyectosDeEjemplo, proyectosLucas, proyectosRamiro } from '../../proyectos'
import type { Integrante, RedSocial, TipoRedSocial } from '../dominio/tipos'

/** Perfiles públicos de cada integrante: única fuente de sus URLs. */
const perfiles = {
  santiago: {
    github: 'https://github.com/SantiagoAyala2118',
    linkedin: 'https://www.linkedin.com/in/santiagoayala-dev/',
    instagram: 'https://www.instagram.com/ssanti21_/',
  },
  maximo: {
    github: 'https://github.com/MaxiColmena',
    linkedin: 'https://www.linkedin.com/in/m%C3%A1ximo-colman-5214a9390/',
    instagram: 'https://www.instagram.com/maxi_colmena/',
  },
  ramiro: {
    github: 'https://github.com/ramirorn',
    linkedin: 'https://www.linkedin.com/in/ramiro-roman-179702320/',
    instagram: 'https://www.instagram.com/ramiro.rroman/',
  },
  lucas: {
    github: 'https://github.com/Simetriq',
    linkedin: 'https://www.linkedin.com/in/lucas-natanael-zigaran-595b44321/',
    instagram: 'https://www.instagram.com/luca.sz9946/',
  },
} satisfies Record<string, Record<TipoRedSocial, string>>

/** Orden en que se muestran las redes en el perfil. */
const ordenRedes: TipoRedSocial[] = ['github', 'linkedin', 'instagram']

const crearRedes = (perfil: Record<TipoRedSocial, string>): RedSocial[] =>
  ordenRedes.map((tipo) => ({ tipo, url: perfil[tipo] }))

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
    idTema: 'naranja',
    redes: crearRedes(perfiles.santiago),
    proyectos: crearProyectosDeEjemplo('santiago', perfiles.santiago.github),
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
    redes: crearRedes(perfiles.maximo),
    proyectos: crearProyectosDeEjemplo('maximo', perfiles.maximo.github),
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
    redes: crearRedes(perfiles.ramiro),
    proyectos: completarConEjemplos(proyectosRamiro, 'ramiro', perfiles.ramiro.github),
  },
  {
    slug: 'lucas-zigaran',
    nombre: 'Lucas',
    apellido: 'Zigaran',
    rol: 'Desarrollador frontend',
    descripcion:
      'Desarrolla interfaces web y móviles: convierte cada idea en pantallas claras, rápidas y accesibles, y cuida la experiencia de quien las usa.',
    ubicacion: 'Argentina',
    especialidades: ['Interfaces web', 'Apps móviles', 'Experiencia de usuario'],
    herramientas: ['React', 'Next.js', 'React Native', 'TypeScript'],
    foto: fotoLucas,
    encuadreFoto: '50% 30%',
    idTema: 'morado',
    redes: crearRedes(perfiles.lucas),
    proyectos: proyectosLucas,
  },
]
