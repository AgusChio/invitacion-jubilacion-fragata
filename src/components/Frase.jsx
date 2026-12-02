import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, ShipWheel } from 'lucide-react'
import { FRASES } from '../data'
import { useReveal } from '../useReveal'

const DURACION = 6000

export default function Frase() {
  const [i, setI] = useState(0)
  const [pausa, setPausa] = useState(false)
  const ref = useReveal()

  useEffect(() => {
    if (pausa) return
    const id = setTimeout(() => setI((n) => (n + 1) % FRASES.length), DURACION)
    return () => clearTimeout(id)
  }, [i, pausa])

  const mover = (paso) => setI((n) => (n + paso + FRASES.length) % FRASES.length)

  return (
    <section className="frase">
      <div
        ref={ref}
        className="frase-placa reveal"
        onMouseEnter={() => setPausa(true)}
        onMouseLeave={() => setPausa(false)}
      >
        <span className="frase-timon">
          <ShipWheel size={34} strokeWidth={1.6} />
        </span>
        <span className="frase-esquina tl" />
        <span className="frase-esquina tr" />
        <span className="frase-esquina bl" />
        <span className="frase-esquina br" />

        <p className="frase-pre">Palabras para nuestros capitanes</p>
        <Quote className="frase-comillas" size={42} strokeWidth={1.4} />

        <p key={i} className="frase-texto">
          {FRASES[i]}
        </p>

        <div className="frase-firma">
          <span />
          Comunidad Fragata Libertad
          <span />
        </div>

        <div className="frase-controles">
          <button className="frase-flecha" onClick={() => mover(-1)} aria-label="Frase anterior">
            <ChevronLeft size={20} strokeWidth={2.2} />
          </button>
          <div className="frase-puntos">
            {FRASES.map((_, n) => (
              <button
                key={n}
                className={n === i ? 'activo' : ''}
                onClick={() => setI(n)}
                aria-label={`Frase ${n + 1}`}
              >
                {n === i && (
                  <span
                    key={`${i}-${pausa}`}
                    className="frase-progreso"
                    style={{ animationDuration: `${DURACION}ms`, animationPlayState: pausa ? 'paused' : 'running' }}
                  />
                )}
              </button>
            ))}
          </div>
          <button className="frase-flecha" onClick={() => mover(1)} aria-label="Frase siguiente">
            <ChevronRight size={20} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </section>
  )
}
