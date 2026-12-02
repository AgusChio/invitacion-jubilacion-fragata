import { CalendarPlus, MapPin, Navigation, School, Ship } from 'lucide-react'
import Horario from './Horario'
import { DOCENTES, EVENTO } from '../data'
import { useReveal } from '../useReveal'

const linkCalendario =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' + encodeURIComponent('Fiesta de Jubilación · Prof. Villalba y Prof. García') +
  '&dates=20261211T230000Z/20261212T030000Z' +
  '&details=' + encodeURIComponent('Homenaje y despedida en el Colegio Fragata Libertad.') +
  '&location=' + encodeURIComponent(`Colegio Fragata Libertad, ${EVENTO.direccion}, ${EVENTO.localidad}`)

const linkComoLlegar = `https://www.google.com/maps/dir/?api=1&destination=${EVENTO.lat},${EVENTO.lng}`

function Dato({ icono: Icono, etiqueta, titulo, detalle }) {
  return (
    <div className="pase-dato">
      <span className="pase-dato-icono">
        <Icono size={22} strokeWidth={1.9} />
      </span>
      <div>
        <p className="pase-dato-etiqueta">{etiqueta}</p>
        <p className="pase-dato-titulo">{titulo}</p>
        <p className="pase-dato-detalle">{detalle}</p>
      </div>
    </div>
  )
}

export default function Detalles() {
  const ref = useReveal()
  return (
    <section className="seccion seccion-oscura detalles">
      <p className="seccion-pre">Agendá la fecha</p>
      <h2 className="seccion-titulo">¿Cuándo y dónde?</h2>

      <div ref={ref} className="pase reveal">
        <div className="pase-talon">
          <p className="pase-talon-dia">Viernes</p>
          <p className="pase-talon-numero">11</p>
          <p className="pase-talon-mes">Diciembre</p>
          <p className="pase-talon-anio">2026</p>
          <div className="pase-talon-hora">
            <Horario variante="claro" />
          </div>
        </div>

        <div className="pase-corte" aria-hidden="true" />

        <div className="pase-cuerpo">
          <div className="pase-encabezado">
            <Ship size={20} strokeWidth={2} />
            <span>Pase de abordar · Fiesta de Jubilación</span>
          </div>

          <div className="pase-datos">
            <Dato
              icono={School}
              etiqueta="Lugar"
              titulo={`Colegio ${EVENTO.colegio}`}
              detalle={EVENTO.escuela}
            />
            <Dato
              icono={MapPin}
              etiqueta="Dirección"
              titulo="Conscripto Zabala S/N"
              detalle={`B° 40 Viviendas · ${EVENTO.localidad}`}
            />
          </div>

          <div className="pase-pasajeros">
            <span className="pase-dato-etiqueta">Homenajeados</span>
            <div className="pase-pasajeros-lista">
              {DOCENTES.map((d) => (
                <span key={d.apellido} className="pase-pasajero">
                  <span className="pase-pasajeros-nombres">
                    Prof. {d.nombre} {d.apellido}
                  </span>
                  <small>{d.materia}</small>
                </span>
              ))}
            </div>
          </div>

          <div className="pase-botones">
            <a className="btn btn-pase" href={linkCalendario} target="_blank" rel="noopener noreferrer">
              <CalendarPlus size={19} strokeWidth={2.2} /> Agendar
            </a>
            <a className="btn btn-pase-borde" href={linkComoLlegar} target="_blank" rel="noopener noreferrer">
              <Navigation size={19} strokeWidth={2.2} /> Cómo llegar
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
