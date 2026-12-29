import fotoLucas from '../../../integrantes/portfolio-lucas.png'
import fotoMaximo from '../../../integrantes/portfolio-maximo.png'
import fotoRamiro from '../../../integrantes/portfolio-ramiro.jpg'
import fotoSanti from '../../../integrantes/portfolio-santi.png'
import { proyectoEvita, proyectosLucas, proyectosRamiro, proyectosSantiago } from '../../proyectos'
import type { Integrante, RedSocial, TipoRedSocial } from '../dominio/tipos'
import { presentaciones } from './presentaciones'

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
 * Fuente de datos estática. El nombre, el rol y la descripción están en
 * presentaciones.ts. Las herramientas siguen siendo provisorias (ver DUDAS.md).
 */
export const integrantesDatos: Integrante[] = [
  {
    ...presentaciones.santiago,
    ubicacion: 'Argentina',
    especialidades: ['Desarrollo de APIs', 'Seguridad (OWASP)', 'Reglas de negocio'],
    herramientas: ['Node.js', 'TypeScript', 'SQL'],
    foto: fotoSanti,
    encuadreFoto: '50% 30%',
    idTema: 'naranja',
    redes: crearRedes(perfiles.santiago),
    proyectos: [proyectoEvita, ...proyectosSantiago],
  },
  {
    ...presentaciones.maximo,
    ubicacion: 'Argentina',
    especialidades: ['Scrum', 'Relevamiento de requerimientos', 'Comunicación con interesados'],
    herramientas: ['Jira', 'Notion', 'Figma'],
    foto: fotoMaximo,
    encuadreFoto: '50% 25%',
    idTema: 'celeste',
    redes: crearRedes(perfiles.maximo),
    proyectos: [proyectoEvita],
  },
  {
    ...presentaciones.ramiro,
    ubicacion: 'Argentina',
    especialidades: ['Contenedores', 'Integración continua', 'Análisis de datos'],
    herramientas: ['Docker', 'GitHub Actions', 'Python'],
    foto: fotoRamiro,
    encuadreFoto: '50% 20%',
    idTema: 'azul',
    redes: crearRedes(perfiles.ramiro),
    proyectos: [proyectoEvita, ...proyectosRamiro],
  },
  {
    ...presentaciones.lucas,
    ubicacion: 'Argentina',
    especialidades: ['Interfaces web', 'Apps móviles', 'Experiencia de usuario'],
    herramientas: ['React', 'Next.js', 'React Native', 'TypeScript'],
    foto: fotoLucas,
    encuadreFoto: '50% 30%',
    idTema: 'morado',
    redes: crearRedes(perfiles.lucas),
    proyectos: [proyectoEvita, ...proyectosLucas],
  },
]
