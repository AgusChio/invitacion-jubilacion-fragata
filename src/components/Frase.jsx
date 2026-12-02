import { useEffect, useState } from 'react'
import { FRASES } from '../data'

export default function Frase() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % FRASES.length), 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="frase">
      <span className="frase-comillas">“</span>
      <p key={i} className="frase-texto">
        {FRASES[i]}
      </p>
      <div className="frase-puntos">
        {FRASES.map((_, n) => (
          <button
            key={n}
            className={n === i ? 'activo' : ''}
            onClick={() => setI(n)}
            aria-label={`Frase ${n + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
