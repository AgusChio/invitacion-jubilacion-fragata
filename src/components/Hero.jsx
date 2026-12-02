import { MapPin, PartyPopper } from 'lucide-react'
import Countdown from './Countdown'
import Globos from './Globos'
import Horario from './Horario'
import Olas from './Olas'
import { EVENTO, LOGO } from '../data'
import { explosion } from '../confeti'

export default function Hero() {
  return (
    <header className="hero">
      <Globos />
      <div className="hero-contenido">
        <div className="hero-logo">
          <img src={LOGO} alt="Escuela de Comercio N° 5012 Fragata Libertad" />
        </div>

        <p className="hero-escuela">
          {EVENTO.escuela} · {EVENTO.colegio}
        </p>
        <p className="hero-invita">te invita a celebrar la</p>

        <h1 className="hero-titulo">
          <span className="hero-fiesta">¡Gran Fiesta de</span>
          <span className="hero-jubilacion">Jubilación!</span>
        </h1>

        <div className="hero-nombres">
          <span>Prof. Juan Villalba</span>
          <span className="hero-y">&amp;</span>
          <span>Prof. Alejandro García</span>
        </div>

        <div className="hero-fecha">
          <span className="hero-fecha-dia">{EVENTO.diaTexto}</span>
          <Horario variante="oscuro" />
          <span className="hero-fecha-lugar">Colegio {EVENTO.colegio} · {EVENTO.localidad}</span>
        </div>

        <Countdown fecha={EVENTO.fecha} />

        <div className="hero-botones">
          <button className="btn btn-fiesta" onClick={explosion}>
            <PartyPopper size={20} strokeWidth={2.2} /> ¡A festejar!
          </button>
          <a className="btn btn-borde" href="#ubicacion">
            <MapPin size={20} strokeWidth={2.2} /> Ver ubicación
          </a>
        </div>
      </div>
      <a className="hero-scroll" href="#homenajeados" aria-label="Bajar">
        <span />
      </a>
      <Olas />
    </header>
  )
}
