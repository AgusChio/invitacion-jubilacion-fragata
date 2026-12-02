import { Clock } from 'lucide-react'
import { EVENTO } from '../data'

export default function Horario({ variante = 'claro' }) {
  return (
    <span className={`horario horario--${variante}`}>
      <Clock className="horario-icono" strokeWidth={2.4} />
      <span className="horario-numero">{EVENTO.hora}</span>
      <span className="horario-hs">hs</span>
    </span>
  )
}
