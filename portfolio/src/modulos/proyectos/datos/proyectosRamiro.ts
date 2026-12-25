import capturaMenu from '../../../capturas/catan-shinobi/menu.jpg'
import capturaPartida from '../../../capturas/catan-shinobi/partida.jpg'
import capturaTablero from '../../../capturas/catan-shinobi/tablero.jpg'
import capturaTutorial from '../../../capturas/catan-shinobi/tutorial.jpg'
import capturaDashboard from '../../../capturas/infinity-f5/dashboard.jpg'
import capturaEmergencia from '../../../capturas/infinity-f5/emergenciaClimatica.jpg'
import capturaFinanzas from '../../../capturas/infinity-f5/finanzas.jpg'
import capturaPanel from '../../../capturas/infinity-f5/panelOperativo.jpg'
import capturaCalendario from '../../../capturas/lamarled/calendario.jpg'
import capturaEstadisticas from '../../../capturas/lamarled/estadisticas.jpg'
import capturaInicio from '../../../capturas/lamarled/inicio.jpg'
import capturaPiezas from '../../../capturas/lamarled/piezas.jpg'
import type { Proyecto } from '../dominio/tipos'

/** Proyectos reales de Ramiro Román. */
export const proyectosRamiro: Proyecto[] = [
  {
    id: 'ramiro-lamarled',
    titulo: 'LAMARLED',
    resumen: 'App móvil interna para gestionar el alquiler de mobiliario LED para eventos.',
    etiquetas: ['App móvil', 'Gestión de reservas', 'Trabajo sin conexión'],
    ilustracion: 'gestion',
    capturas: {
      formato: 'movil',
      imagenes: [capturaPiezas, capturaInicio, capturaCalendario, capturaEstadisticas],
    },
    repositorioPrivado: true,
    detalle: {
      problema: {
        texto:
          'LAMARLED alquila mobiliario LED para eventos, y su equipo de 3 personas trabaja desde el celular, muchas veces en depósitos o salones con mala señal. Gestionar todo entre planillas y documentos separados trae estos problemas:',
        puntos: [
          { titulo: 'Sobre-reservas', texto: 'es difícil saber qué muebles quedan libres en una fecha.' },
          {
            titulo: 'Errores en contratos y cobros',
            texto: 'hay que copiar datos y calcular señas y saldos a mano.',
          },
          { titulo: 'Poco control del mobiliario', texto: 'no queda claro qué pieza volvió dañada o no volvió.' },
          {
            titulo: 'Información desactualizada',
            texto: 'varias personas cargan datos a la vez o sin internet.',
          },
        ],
      },
      solucion: {
        texto: 'Una app móvil interna que reúne toda la operación:',
        puntos: [
          {
            titulo: 'Reservas',
            texto:
              'se cargan paso a paso, con seña del 50% y saldo automáticos. No deja confirmar si falta stock.',
          },
          { titulo: 'Disponibilidad', texto: 'muestra las unidades libres por fecha.' },
          { titulo: 'Contratos', texto: 'se generan en PDF y Word con los datos de la reserva.' },
          {
            titulo: 'Estado del mobiliario',
            texto: 'se registra pieza por pieza, al entregar y al retirar.',
          },
          {
            titulo: 'Trabajo sin conexión',
            texto:
              'guarda los cambios y los envía al volver la señal. Si dos personas modifican lo mismo, el equipo elige qué versión queda.',
          },
          {
            titulo: 'Integración con Google',
            texto: 'actualiza el calendario y la planilla, y hace un respaldo semanal.',
          },
        ],
      },
      arquitectura: {
        texto:
          'App móvil en React Native y Expo, con los datos en Supabase (PostgreSQL). Los cambios se guardan en el dispositivo cuando no hay señal y se sincronizan al recuperarla. El calendario, la planilla y el respaldo se conectan mediante las APIs de Google.',
      },
      tecnologias: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'APIs de Google'],
    },
  },
  {
    id: 'ramiro-infinity-f5',
    titulo: 'Infinity F5',
    resumen: 'Plataforma web que reúne toda la operación de un complejo de fútbol 5 y pádel.',
    etiquetas: ['Plataforma web', 'Reservas', 'Pagos en línea'],
    ilustracion: 'datos',
    capturas: {
      formato: 'web',
      imagenes: [capturaDashboard, capturaEmergencia, capturaFinanzas, capturaPanel],
    },
    repositorioPrivado: true,
    detalle: {
      problema: {
        texto:
          'Muchos complejos de fútbol 5 y pádel manejan sus turnos por WhatsApp, llamadas y anotaciones a mano. Eso trae varios problemas:',
        puntos: [
          {
            titulo: 'Turnos superpuestos',
            texto: 'los clientes no saben qué horarios hay libres sin preguntar.',
          },
          {
            titulo: 'Ausencias sin aviso',
            texto: 'sin una seña, el turno queda vacío y esa plata se pierde.',
          },
          {
            titulo: 'Pagos difíciles de controlar',
            texto: 'hay que revisar los comprobantes de transferencia uno por uno.',
          },
          {
            titulo: 'Suspensiones por lluvia',
            texto: 'hay que avisar y devolver la seña a cada cliente por separado.',
          },
          {
            titulo: 'Falta de números claros',
            texto:
              'canchas, turnos fijos, kiosco y gastos se anotan por separado, y no se sabe cuánto se ganó en el mes.',
          },
        ],
      },
      solucion: {
        texto: 'Una plataforma web que reúne toda la operación del complejo, con una vista para cada rol:',
        puntos: [
          {
            titulo: 'Cliente (desde el celular)',
            texto:
              've los horarios libres, reserva y paga la seña con Mercado Pago. También puede pedir en el kiosco y retirar con un código.',
          },
          {
            titulo: 'Staff',
            texto: 'gestiona las reservas del día, prepara los pedidos y aprueba o rechaza comprobantes.',
          },
          {
            titulo: 'Administración',
            texto:
              'controla canchas, precios, turnos fijos, gastos y finanzas mensuales. Ante una lluvia, cancela toda una franja y las señas pagadas por Mercado Pago se devuelven solas.',
          },
        ],
      },
      arquitectura: {
        texto:
          'Aplicación web en Next.js con una API en Node.js y Express, y los datos en PostgreSQL (Supabase). Mercado Pago procesa el cobro y la devolución de las señas, y se integran los servicios de Cloudinary y Brevo.',
      },
      tecnologias: [
        'Next.js',
        'Node.js',
        'Express',
        'TypeScript',
        'PostgreSQL',
        'Supabase',
        'Mercado Pago',
        'Cloudinary',
        'Brevo',
      ],
    },
  },
  {
    id: 'ramiro-catan-shinobi',
    titulo: 'Catán Shinobi',
    resumen: 'Juego de Catán multijugador en tiempo real para el navegador, con un estilo ninja propio.',
    etiquetas: ['Aplicación web', 'Multijugador', 'Tablero 3D'],
    ilustracion: 'interfaz',
    capturas: {
      formato: 'web',
      imagenes: [capturaPartida, capturaMenu, capturaTutorial, capturaTablero],
    },
    sitio: 'https://catan-jqnb.onrender.com/',
    repositorio: 'https://github.com/ramirorn/catan',
    detalle: {
      problema: {
        texto: 'Catán es un juego de mesa de 3 o 4 personas, y tiene varias barreras:',
        puntos: [
          {
            titulo: 'Presencialidad',
            texto: 'hay que estar en el mismo lugar, con el tablero físico.',
          },
          {
            titulo: 'Cuesta empezar',
            texto:
              'las reglas (producción, ladrón, puertos, cartas de desarrollo) son complicadas para quien nunca jugó.',
          },
          {
            titulo: 'Conteo manual',
            texto: 'llevar la cuenta a mano de recursos, puntos y turnos lleva a errores y discusiones.',
          },
          {
            titulo: 'Versiones digitales limitadas',
            texto: 'suelen ser de pago, exigen instalar algo o no se adaptan bien al celular.',
          },
        ],
      },
      solucion: {
        texto:
          'Catán Shinobi es una aplicación web multijugador en tiempo real, con un estilo ninja propio:',
        puntos: [
          {
            titulo: 'Salas con código',
            texto:
              'cualquiera entra desde el navegador, como invitado o con cuenta, sin instalar nada (también se puede instalar como app).',
          },
          {
            titulo: 'El servidor aplica todas las reglas',
            texto:
              'valida cada jugada, reparte recursos y lleva la cuenta de turnos y puntos. No hay trampas ni errores de conteo.',
          },
          { titulo: 'Tutorial interactivo', texto: '13 lecciones para aprender a jugar.' },
          {
            titulo: 'Tablero en 2D o 3D',
            texto:
              'con animaciones de dados, resaltado de las casillas que producen, ladrón, comercio, pactos de paz y sonidos originales.',
          },
          {
            titulo: 'Cuentas y tienda',
            texto:
              'se gana moneda del juego (Ryō) para comprar fichas y tableros, hay ranking, y un panel de administración.',
          },
          {
            titulo: 'Diseño adaptable',
            texto: 'funciona en computadora, tablet y celular, también en horizontal.',
          },
        ],
      },
      arquitectura: {
        texto:
          'Cliente en React y Vite, con el tablero 3D en Three.js, y servidor en Node.js con Express. Ambos se comunican en tiempo real con Socket.IO, y las cuentas y los resultados se guardan en PostgreSQL (Neon).',
      },
      tecnologias: [
        'React',
        'Vite',
        'Three.js',
        'Tailwind CSS',
        'Node.js',
        'Express',
        'Socket.IO',
        'PostgreSQL',
      ],
    },
  },
]
