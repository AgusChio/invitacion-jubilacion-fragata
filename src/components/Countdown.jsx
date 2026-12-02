import { useEffect, useState } from 'react'

function restante(objetivo) {
  const ms = Math.max(0, objetivo - Date.now())
  return {
    total: ms,
    dias: Math.floor(ms / 86400000),
    horas: Math.floor((ms / 3600000) % 24),
    minutos: Math.floor((ms / 60000) % 60),
    segundos: Math.floor((ms / 1000) % 60),
  }
}

export default function Countdown({ fecha }) {
  const [t, setT] = useState(() => restante(fecha))

  useEffect(() => {
    const id = setInterval(() => setT(restante(fecha)), 1000)
    return () => clearInterval(id)
  }, [fecha])

  if (t.total === 0) {
    return <p className="countdown-hoy">¡Hoy es el gran día!</p>
  }

  const items = [
    ['Días', t.dias],
    ['Horas', t.horas],
    ['Min', t.minutos],
    ['Seg', t.segundos],
  ]

  return (
    <div className="countdown">
      {items.map(([label, valor]) => (
        <div className="countdown-item" key={label}>
          <span className="countdown-num">{String(valor).padStart(2, '0')}</span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  )
}
