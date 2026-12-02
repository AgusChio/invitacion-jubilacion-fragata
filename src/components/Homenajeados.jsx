import { Anchor, Award } from 'lucide-react'
import { DOCENTES } from '../data'
import { useReveal } from '../useReveal'

const TOTAL_ANIOS = DOCENTES.reduce((suma, d) => suma + d.anios, 0)

function Docente({ docente, indice }) {
  const ref = useReveal()
  return (
    <article ref={ref} className="docente reveal" style={{ transitionDelay: `${indice * 0.15}s` }}>
      <div className={`docente-foto ${docente.clase}`}>
        <img src={docente.foto} alt={`Prof. ${docente.nombre} ${docente.apellido}`} />
        <span className="docente-medalla">
          <Anchor size={24} strokeWidth={2.2} />
        </span>
      </div>
      <p className="docente-prof">Prof.</p>
      <h3 className="docente-nombre">
        {docente.nombre} <strong>{docente.apellido}</strong>
      </h3>

      <div className="docente-servicio">
        <span className="docente-servicio-numero">{docente.anios}</span>
        <span className="docente-servicio-texto">
          <strong>años de servicio</strong>
          {docente.trayectoria}
        </span>
      </div>

      <p className="docente-mensaje">{docente.mensaje}</p>
    </article>
  )
}

export default function Homenajeados() {
  const ref = useReveal()
  return (
    <section id="homenajeados" className="seccion seccion-clara">
      <div ref={ref} className="reveal">
        <p className="seccion-pre">Nuestros homenajeados</p>
        <h2 className="seccion-titulo">Dos capitanes de la Fragata</h2>
        <p className="seccion-intro">
          Después de tantos años navegando juntos, despedimos a dos docentes que guiaron con{' '}
          <strong>vocación, paciencia y cariño</strong> a generaciones enteras de alumnos. Hoy
          inician una nueva travesía, ¡y queremos festejarlo a lo grande!
        </p>
        <div className="total-servicio">
          <Award size={26} strokeWidth={1.8} />
          <span>
            <strong>{TOTAL_ANIOS} años</strong> de enseñanza entre los dos en la Fragata Libertad
          </span>
        </div>
      </div>
      <div className="docentes">
        {DOCENTES.map((d, i) => (
          <Docente key={d.apellido} docente={d} indice={i} />
        ))}
      </div>
    </section>
  )
}
