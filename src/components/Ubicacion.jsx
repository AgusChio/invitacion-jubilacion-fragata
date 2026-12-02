import { Map, Navigation } from 'lucide-react'
import { EVENTO } from '../data'
import { useReveal } from '../useReveal'

export default function Ubicacion() {
  const ref = useReveal()
  const coords = `${EVENTO.lat},${EVENTO.lng}`
  return (
    <section id="ubicacion" className="seccion seccion-clara">
      <div ref={ref} className="reveal">
        <p className="seccion-pre">Cómo llegar</p>
        <h2 className="seccion-titulo">Ubicación</h2>
        <p className="seccion-intro">
          <strong>Colegio Secundario N° 5012 “Fragata Libertad”</strong>
          <br />
          {EVENTO.direccion} · {EVENTO.localidad}
        </p>

        <div className="mapa">
          <iframe
            title="Mapa del Colegio Fragata Libertad"
            src={`https://maps.google.com/maps?q=${coords}&z=16&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="ubicacion-botones">
          <a
            className="btn btn-fiesta"
            href={`https://www.google.com/maps/dir/?api=1&destination=${coords}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Navigation size={19} strokeWidth={2.2} /> Cómo llegar
          </a>
          <a
            className="btn btn-borde-oscuro"
            href={`https://www.google.com/maps/search/?api=1&query=${coords}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Map size={19} strokeWidth={2.2} /> Abrir en Google Maps
          </a>
        </div>
      </div>
    </section>
  )
}
