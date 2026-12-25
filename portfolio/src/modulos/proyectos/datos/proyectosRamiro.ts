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
]
