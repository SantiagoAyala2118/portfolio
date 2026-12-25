import capturaDisciplinas from '../../../capturas/pgd-evita/disciplinas.jpg'
import capturaEncuesta from '../../../capturas/pgd-evita/encuesta.jpg'
import capturaMapa from '../../../capturas/pgd-evita/mapa.jpg'
import capturaPortada from '../../../capturas/pgd-evita/portada.jpg'
import type { Proyecto } from '../dominio/tipos'

/**
 * Proyecto compartido por los cuatro integrantes: se define una sola vez y
 * cada perfil lo suma a su lista. Los textos se basan en su README.
 */
export const proyectoEvita: Proyecto = {
  id: 'equipo-pgd-evita',
  titulo: 'PGD Evita',
  resumen: 'Plataforma de gestión deportiva para los Juegos Evita de la provincia de Formosa.',
  etiquetas: ['Plataforma web', 'Sector público', 'Trabajo en equipo'],
  ilustracion: 'gestion',
  capturas: {
    formato: 'web',
    imagenes: [capturaPortada, capturaMapa, capturaDisciplinas, capturaEncuesta],
  },
  repositorio: 'https://github.com/ramirorn/pig-evita',
  enEquipo: true,
  detalle: {
    problema: {
      texto:
        'Los Juegos Evita Formoseños reunieron a 22.810 participantes en 2025, en más de 40 disciplinas. Su gestión se apoyaba en planillas impresas y hojas de cálculo aisladas:',
      puntos: [
        {
          titulo: 'Validación manual',
          texto: 'controlar a cada deportista era lento y una misma persona podía quedar inscripta dos veces.',
        },
        {
          titulo: 'Trabajo repetido',
          texto: 'los fixtures y las posiciones se armaban a mano, y las planillas se perdían.',
        },
        { titulo: 'Sin estadísticas', texto: 'no había datos consolidados de participación.' },
        {
          titulo: 'Datos sensibles dispersos',
          texto: 'la información de menores de edad estaba repartida y sin registro de quién la modificaba.',
        },
      ],
    },
    solucion: {
      texto:
        'Un único sistema, desarrollado para la Secretaría de Deportes y Recreación Comunitaria, con un portal público y un panel de gestión por roles:',
      puntos: [
        {
          titulo: 'Inscripciones',
          texto: 'padrón único por DNI, con edad y categoría validadas al cargar cada plantel.',
        },
        {
          titulo: 'Competencias',
          texto: 'fixture automático por etapa y posiciones que se actualizan con cada resultado.',
        },
        {
          titulo: 'Portal público',
          texto: 'disciplinas, sedes, calendario, resultados y noticias, sin necesidad de registrarse.',
        },
        {
          titulo: 'Impacto social',
          texto: 'mapa de participación por localidad y encuesta socioeducativa anónima.',
        },
        {
          titulo: 'Protección de datos',
          texto: 'permisos por rol y territorio, documentos privados y auditoría de cada acción relevante.',
        },
      ],
    },
    arquitectura: {
      texto:
        'Aplicación en React y API en NestJS, con PostgreSQL para los datos, Redis para la caché y MinIO para los archivos. Todo funciona en contenedores, y más de 1.500 pruebas automatizadas acompañan cada cambio. Hoy es un producto mínimo viable que funciona en entorno local, a la espera del despliegue en el servidor provincial.',
    },
    tecnologias: ['React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Redis', 'MinIO', 'Docker', 'GitHub Actions'],
  },
}
