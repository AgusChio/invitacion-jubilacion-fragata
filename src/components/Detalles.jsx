import { CalendarDays, CalendarPlus, MapPin, School } from 'lucide-react'
import { EVENTO } from '../data'
import { useReveal } from '../useReveal'

const linkCalendario =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' + encodeURIComponent('Fiesta de Jubilación · Prof. García y Prof. Villalba') +
  '&dates=20261211/20261212' +
  '&details=' + encodeURIComponent('Homenaje y despedida en el Colegio Fragata Libertad.') +
  '&location=' + encodeURIComponent(`Colegio Fragata Libertad, ${EVENTO.direccion}, ${EVENTO.localidad}`)

export default function Detalles() {
  const ref = useReveal()
  return (
    <section className="seccion seccion-oscura">
      <div ref={ref} className="reveal">
        <p className="seccion-pre">Agendá la fecha</p>
        <h2 className="seccion-titulo">¿Cuándo y dónde?</h2>

        <div className="tarjetas">
          <div className="tarjeta">
            <span className="tarjeta-icono"><CalendarDays size={30} strokeWidth={1.8} /></span>
            <h3>Fecha</h3>
            <p className="tarjeta-grande">Viernes 11</p>
            <p>de diciembre de 2026</p>
          </div>
          <div className="tarjeta">
            <span className="tarjeta-icono"><School size={30} strokeWidth={1.8} /></span>
            <h3>Lugar</h3>
            <p className="tarjeta-grande">Colegio {EVENTO.colegio}</p>
            <p>{EVENTO.escuela}</p>
          </div>
          <div className="tarjeta">
            <span className="tarjeta-icono"><MapPin size={30} strokeWidth={1.8} /></span>
            <h3>Dirección</h3>
            <p className="tarjeta-grande">Conscripto Zabala S/N</p>
            <p>B° 40 Viviendas · {EVENTO.localidad}</p>
          </div>
        </div>

        <a className="btn btn-fiesta" href={linkCalendario} target="_blank" rel="noopener noreferrer">
          <CalendarPlus size={20} strokeWidth={2.2} /> Agendar en mi calendario
        </a>
      </div>
    </section>
  )
}
