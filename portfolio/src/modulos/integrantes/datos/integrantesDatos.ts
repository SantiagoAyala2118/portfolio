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
 * Fuente de datos estática. Roles, descripciones y herramientas son
 * MARCADORES DE POSICIÓN a confirmar por cada integrante (ver DUDAS.md).
 */
export const integrantesDatos: Integrante[] = [
  {
    slug: 'santiago-ayala',
    nombre: 'Santiago',
    apellido: 'Ayala',
    rol: 'Desarrollo Full Stack',
    descripcion:
      'Diseña la arquitectura de cada proyecto y la lleva de punta a punta: desde la base de datos hasta la última animación de la interfaz.',
    ubicacion: 'Argentina',
    especialidades: ['Arquitectura', 'Frontend', 'Backend'],
    herramientas: ['React', 'TypeScript', 'Node.js'],
    foto: fotoSanti,
    encuadreFoto: '50% 30%',
    idTema: 'grafito',
    proyectos: crearProyectosPendientes('santiago'),
  },
  {
    slug: 'maximo-colman',
    nombre: 'Máximo',
    apellido: 'Colman',
    rol: 'Diseño UI / UX',
    descripcion:
      'Transforma ideas en interfaces claras y agradables, cuidando cada detalle de la experiencia de quien las usa.',
    ubicacion: 'Argentina',
    especialidades: ['Interfaces', 'Prototipado', 'Sistemas de diseño'],
    herramientas: ['Figma', 'React', 'CSS'],
    foto: fotoMaximo,
    encuadreFoto: '50% 25%',
    idTema: 'celeste',
    proyectos: crearProyectosPendientes('maximo'),
  },
  {
    slug: 'ramiro-pereyra',
    nombre: 'Ramiro',
    apellido: 'Pereyra',
    rol: 'Desarrollo Frontend',
    descripcion:
      'Construye interfaces rápidas, accesibles y fluidas, con foco en el rendimiento y la calidad del código.',
    ubicacion: 'Argentina',
    especialidades: ['Frontend', 'Accesibilidad', 'Rendimiento'],
    herramientas: ['React', 'TypeScript', 'Vite'],
    foto: fotoRamiro,
    encuadreFoto: '50% 20%',
    idTema: 'azul',
    proyectos: crearProyectosPendientes('ramiro'),
  },
  {
    slug: 'lucas-zigaran',
    nombre: 'Lucas',
    apellido: 'Zigaran',
    rol: 'Desarrollo Backend',
    descripcion:
      'Diseña servicios sólidos y escalables: APIs, datos e integraciones que sostienen cada producto.',
    ubicacion: 'Argentina',
    especialidades: ['APIs', 'Bases de datos', 'Integraciones'],
    herramientas: ['Node.js', 'SQL', 'Docker'],
    foto: fotoLucas,
    encuadreFoto: '50% 30%',
    idTema: 'morado',
    proyectos: crearProyectosPendientes('lucas'),
  },
]
