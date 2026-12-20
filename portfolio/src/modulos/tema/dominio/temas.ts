import type { IdTema, Tema } from './tipos'

/**
 * Catálogo de temas.
 *
 * `base` deriva directamente de la paleta de referencia
 * (FC946D · 100F11 · 191B20 · 2E333A · 3D434A · 60666D · 9A9DA1).
 * Los temas de cada integrante son variaciones LIGERAS del mismo sistema:
 * se desplaza el matiz del fondo y del acento, pero se mantienen los
 * contrastes y la estética metálica.
 */
export const temas: Record<IdTema, Tema> = {
  base: {
    id: 'base',
    nombre: 'Plata',
    paleta: {
      fondo: '#100f11',
      superficie: '#191b20',
      superficieElevada: '#2e333a',
      linea: 'rgba(154, 157, 161, 0.18)',
      acento: '#fc946d',
      acentoTenue: 'rgba(252, 148, 109, 0.14)',
      texto: '#e9eaec',
      textoSecundario: '#9a9da1',
      metalClaro: '#eef0f2',
      metalOscuro: '#60666d',
    },
  },
  /*
   * Naranja: mismo coral de la marca pero más encendido, con fondos
   * cálidos, para que el perfil se distinga del inicio.
   */
  naranja: {
    id: 'naranja',
    nombre: 'Naranja',
    paleta: {
      fondo: '#130d0b',
      superficie: '#1d1411',
      superficieElevada: '#35241c',
      linea: 'rgba(255, 140, 90, 0.17)',
      acento: '#ff8c5a',
      acentoTenue: 'rgba(255, 140, 90, 0.16)',
      texto: '#f3ece8',
      textoSecundario: '#ab9b93',
      metalClaro: '#fbf0ea',
      metalOscuro: '#73594d',
    },
  },
  /* Grafito: el negro original de Santiago, disponible para volver a usarlo */
  grafito: {
    id: 'grafito',
    nombre: 'Negro grafito',
    paleta: {
      fondo: '#09090a',
      superficie: '#131315',
      superficieElevada: '#232428',
      linea: 'rgba(200, 203, 208, 0.16)',
      acento: '#d4d7dc',
      acentoTenue: 'rgba(212, 215, 220, 0.12)',
      texto: '#f1f2f4',
      textoSecundario: '#8e9196',
      metalClaro: '#f7f8f9',
      metalOscuro: '#4a4d52',
    },
  },
  celeste: {
    id: 'celeste',
    nombre: 'Celeste',
    paleta: {
      fondo: '#0c1216',
      superficie: '#131c22',
      superficieElevada: '#223039',
      linea: 'rgba(142, 209, 242, 0.16)',
      acento: '#8ed1f2',
      acentoTenue: 'rgba(142, 209, 242, 0.14)',
      texto: '#e8eef1',
      textoSecundario: '#93a3ac',
      metalClaro: '#eef6fa',
      metalOscuro: '#566a75',
    },
  },
  azul: {
    id: 'azul',
    nombre: 'Azul',
    paleta: {
      fondo: '#0b0e18',
      superficie: '#121725',
      superficieElevada: '#1f2840',
      linea: 'rgba(110, 145, 255, 0.18)',
      acento: '#6e91ff',
      acentoTenue: 'rgba(110, 145, 255, 0.15)',
      texto: '#e8ebf3',
      textoSecundario: '#9299ad',
      metalClaro: '#eef1fb',
      metalOscuro: '#4f5a78',
    },
  },
  morado: {
    id: 'morado',
    nombre: 'Morado',
    paleta: {
      fondo: '#100d16',
      superficie: '#181421',
      superficieElevada: '#2a2338',
      linea: 'rgba(170, 141, 250, 0.17)',
      acento: '#aa8dfa',
      acentoTenue: 'rgba(170, 141, 250, 0.15)',
      texto: '#ece9f2',
      textoSecundario: '#9d97aa',
      metalClaro: '#f3f0fa',
      metalOscuro: '#5e5672',
    },
  },
}

export const obtenerTema = (id: IdTema): Tema => temas[id]
