import capturaInicio from '../../../capturas/portfolio/inicio.jpg'
import capturaLucas from '../../../capturas/portfolio/lucas.jpg'
import capturaMaximo from '../../../capturas/portfolio/maximo.jpg'
import capturaRamiro from '../../../capturas/portfolio/ramiro.jpg'
import capturaSantiago from '../../../capturas/portfolio/santiago.jpg'
import capturaFunciones from '../../../capturas/ragnar/funciones.jpg'
import capturaInforme from '../../../capturas/ragnar/informe.jpg'
import capturaPortada from '../../../capturas/ragnar/portada.jpg'
import capturaCierre from '../../../capturas/rotiseria/cierreDelDia.png'
import capturaDashboard from '../../../capturas/rotiseria/dashboard.png'
import capturaVenta from '../../../capturas/rotiseria/registrarVenta.png'
import { datosEstudio } from '../../../compartido'
import type { Proyecto } from '../dominio/tipos'

/**
 * Proyectos reales de Santiago Ayala. Los textos de Ragnar y de la rotisería
 * se basan en el README de cada repositorio.
 */
export const proyectosSantiago: Proyecto[] = [
  {
    id: 'santiago-ragnar',
    titulo: 'Ragnar',
    resumen: 'Agente de IA que compara precios con la competencia y arma informes con fuentes verificables.',
    etiquetas: ['Inteligencia artificial', 'Backend', 'Proyecto académico'],
    ilustracion: 'datos',
    capturas: { formato: 'web', imagenes: [capturaPortada, capturaInforme, capturaFunciones] },
    repositorio: 'https://github.com/SantiagoAyala2118/ragnar-bussiness-agent',
    detalle: {
      problema: {
        texto:
          'Una cadena de supermercados necesita saber cómo se posicionan sus precios frente a la competencia. A mano, implica buscar cada producto en cada sitio, copiarlo en una planilla y compararlo.',
      },
      solucion: {
        texto:
          'Un agente que recibe pedidos en lenguaje natural e investiga por su cuenta. Fue un trabajo en equipo con Lucas Zigaran y Axel Gaona:',
        puntos: [
          {
            titulo: 'Investigación',
            texto: 'busca el producto en Jumbo, Disco, Vea, Día y Changomás, y obtiene su precio.',
          },
          {
            titulo: 'Verificación',
            texto: 'confirma que sea el mismo artículo: marca, contenido, unidad y variante.',
          },
          {
            titulo: 'Comparación',
            texto: 'calcula las diferencias por kilo, litro o unidad con código, nunca con el modelo de lenguaje.',
          },
          { titulo: 'Informes', texto: 'incluyen tabla, promociones, fuentes y fecha de cada consulta.' },
          {
            titulo: 'Historial',
            texto: 'guarda cada investigación para consultarla más adelante.',
          },
          {
            titulo: 'Seguridad',
            texto:
              'un filtro bloquea intentos de manipular al agente y reemplaza las cifras que no provienen de una fuente.',
          },
        ],
      },
      arquitectura: {
        texto:
          'Interfaz en React conectada a una API en FastAPI, que ejecuta el agente construido con Google ADK. El agente dispone de 11 herramientas para consultar el catálogo, los sitios de la competencia y el historial, guardado en una base vectorial (RAG). El filtro de seguridad actúa antes y después del modelo.',
      },
      tecnologias: ['Python', 'Google ADK', 'FastAPI', 'Ollama', 'Chroma', 'pandas', 'React', 'Tailwind CSS'],
    },
  },
  {
    id: 'santiago-rotiseria',
    titulo: 'Gestión Rotisería',
    resumen: 'Ventas, stock y cierre de caja para un comercio gastronómico real, en una sola aplicación web.',
    etiquetas: ['Aplicación web', 'Cliente real', 'Ventas y stock'],
    ilustracion: 'gestion',
    capturas: { formato: 'web', imagenes: [capturaCierre, capturaDashboard, capturaVenta] },
    repositorio: 'https://github.com/SantiagoAyala2118/sistema-de-gestion-inteligente-rotiseria-app',
    detalle: {
      problema: {
        texto: 'Una rotisería llevaba sus ventas y su stock a mano, con tres dificultades diarias:',
        puntos: [
          {
            titulo: 'Ventas',
            texto: 'había que sumar tickets para saber cuánto se vendió y por qué medio de pago.',
          },
          { titulo: 'Stock', texto: 'los faltantes se descubrían cuando el producto ya se había agotado.' },
          { titulo: 'Cierre de caja', texto: 'el resumen del día se armaba manualmente.' },
        ],
      },
      solucion: {
        texto:
          'Un sistema desarrollado de forma individual, por entregas que el cliente validaba antes de definir la siguiente:',
        puntos: [
          {
            titulo: 'Ventas',
            texto: 'carrito con varios productos y medio de pago, que valida el stock antes de confirmar.',
          },
          {
            titulo: 'Inventario',
            texto: 'umbral mínimo por producto, reposición e historial de cada movimiento.',
          },
          {
            titulo: 'Métricas del día',
            texto: 'total vendido, ticket promedio, productos más vendidos y alertas de stock bajo.',
          },
          { titulo: 'Cierre del día', texto: 'genera y guarda el resumen, y evita cierres duplicados.' },
          {
            titulo: 'Roles',
            texto: 'el administrador gestiona productos, usuarios y cierres; el operador vende y repone.',
          },
        ],
      },
      arquitectura: {
        texto:
          'Cliente en React y API en Express organizada por capas, con PostgreSQL y acceso mediante JWT. Cada venta es una única transacción: se registra y descuenta el stock, o no se guarda nada. El precio queda fijo en cada venta para que los reportes históricos no cambien.',
      },
      tecnologias: ['TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'JWT', 'React', 'Tailwind CSS'],
    },
  },
  {
    id: 'santiago-portfolio',
    titulo: 'Portfolio del equipo',
    resumen: 'Este mismo sitio: la presentación del equipo y de los proyectos de cada integrante.',
    etiquetas: ['Sitio web', 'Arquitectura modular', 'Trabajo en equipo'],
    ilustracion: 'interfaz',
    capturas: {
      formato: 'web',
      imagenes: [capturaInicio, capturaRamiro, capturaSantiago, capturaLucas, capturaMaximo],
    },
    repositorio: 'https://github.com/SantiagoAyala2118/portfolio',
    sitio: datosEstudio.direccion,
    enEquipo: true,
    detalle: {
      problema: {
        texto:
          'Cuatro perfiles distintos, con experiencias y proyectos propios, necesitaban presentarse como un solo equipo sin perder la identidad de cada uno.',
      },
      solucion: {
        texto: 'Un sitio que reúne lo aprendido en los proyectos anteriores y suma desafíos nuevos:',
        puntos: [
          {
            titulo: 'Identidad por integrante',
            texto: 'cada perfil tiene su propio color, que tiñe toda la interfaz con una transición suave.',
          },
          {
            titulo: 'Proyectos en detalle',
            texto: 'cada caso explica el problema, la solución, la arquitectura y las tecnologías.',
          },
          {
            titulo: 'Fácil de ampliar',
            texto: 'sumar un integrante o un proyecto solo requiere cargar sus datos.',
          },
          {
            titulo: 'Preparado para la nube',
            texto: 'la configuración para publicarlo en Cloudflare Workers fue parte del aprendizaje.',
          },
        ],
      },
      arquitectura: {
        texto:
          'Monolito modular en React y TypeScript: cada módulo expone solo su interfaz pública y las capas dependen en un único sentido. Las imágenes se optimizan al compilar, y GitHub Actions controla cada cambio.',
      },
      tecnologias: ['React', 'TypeScript', 'Vite', 'React Router', 'Motion', 'CSS Modules', 'GitHub Actions', 'Cloudflare Workers'],
    },
  },
]
