import estilos from './CintaInfinita.module.css'

interface PropiedadesCintaInfinita {
  palabras: readonly string[]
  /** Segundos que tarda en recorrer una vuelta completa. */
  duracion?: number
}

/**
 * Marquesina en CSS puro: se duplica el contenido y se desplaza un 50%,
 * así el bucle es perfecto y no consume JavaScript por cuadro.
 */
export function CintaInfinita({ palabras, duracion = 28 }: PropiedadesCintaInfinita) {
  const secuencia = [...palabras, ...palabras]

  return (
    <div className={estilos.cinta} aria-label={palabras.join(', ')} role="marquee">
      <div className={estilos.pista} style={{ animationDuration: `${duracion}s` }} aria-hidden="true">
        {secuencia.map((palabra, posicion) => (
          <span key={`${palabra}-${posicion}`} className={estilos.elemento}>
            <span className={posicion % 2 === 0 ? 'texto-metalico' : estilos.contorno}>{palabra}</span>
            <span className={estilos.separador} />
          </span>
        ))}
      </div>
    </div>
  )
}
