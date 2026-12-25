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
]
