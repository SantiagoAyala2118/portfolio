import capturaBuscador from '../../../capturas/biblioteca-ipf/buscador.png'
import capturaCatalogo from '../../../capturas/biblioteca-ipf/catalogo.png'
import capturaMisReservas from '../../../capturas/biblioteca-ipf/misReservas.png'
import capturaReserva from '../../../capturas/biblioteca-ipf/reserva.png'
import type { Proyecto } from '../dominio/tipos'

/**
 * Proyectos reales de Lucas Zigaran. Los textos se basan en el README de
 * biblioteca-ipf y en lo que muestra el sitio público de AnimaForge.
 */
export const proyectosLucas: Proyecto[] = [
  {
    id: 'lucas-anima-forge',
    titulo: 'AnimaForge',
    resumen: 'Gestor web de partidas y personajes para el juego de rol Anima: Beyond Fantasy.',
    etiquetas: ['Aplicación web', 'Frontend', 'Juegos de rol'],
    ilustracion: 'interfaz',
    sitio: 'https://anima-forge.vercel.app/',
    detalle: {
      problema: {
        texto:
          'Organizar las partidas y los personajes del juego de rol Anima: Beyond Fantasy.',
      },
      solucion: {
        texto:
          'Una aplicación web que reúne la gestión de partidas y personajes en un solo lugar, con una cuenta propia para cada usuario.',
      },
      arquitectura: {
        texto:
          'Aplicación desarrollada con Next.js y publicada en Vercel, con registro e inicio de sesión.',
      },
      tecnologias: ['Next.js', 'React', 'Vercel'],
    },
  },
  {
    id: 'lucas-biblioteca-ipf',
    titulo: 'Biblioteca IPF',
    resumen: 'App móvil para la biblioteca del Instituto Politécnico Formosa.',
    etiquetas: ['App móvil', 'React Native', 'Proyecto académico'],
    ilustracion: 'gestion',
    capturas: {
      formato: 'movil',
      imagenes: [capturaMisReservas, capturaCatalogo, capturaBuscador, capturaReserva],
    },
    repositorio: 'https://github.com/Simetriq/biblioteca-ipf',
    detalle: {
      problema: {
        texto:
          'Consultar el catálogo, reservar libros y recordar cuándo devolverlos, y que el personal entregue cada ejemplar respetando el orden de las listas de espera.',
      },
      solucion: {
        texto:
          'Una app con catálogo, buscador, reservas y recordatorios de devolución. Permite abrir un libro escaneando su código de barras y suma un mostrador para el personal. Si se niega el permiso de cámara o de notificaciones, siempre hay una alternativa.',
      },
      arquitectura: {
        texto:
          'Rutas basadas en archivos con Expo Router y rutas protegidas para el personal. El estado se comparte con Context y se guarda en el dispositivo con AsyncStorage. Las listas de espera usan una estructura Cola propia, con tests.',
      },
      tecnologias: ['React Native', 'Expo', 'TypeScript', 'Expo Router', 'AsyncStorage', 'Jest'],
    },
  },
]
