import { Disc3, Pause, Play } from 'lucide-react'
import { CANCION } from '../data'

export default function Reproductor({ sonando, onReproducir, onPausar, visible }) {
  return (
    <div className={`reproductor ${visible ? 'visible' : ''} ${sonando ? 'sonando' : ''}`}>
      <span className="reproductor-disco">
        <Disc3 size={26} strokeWidth={1.6} />
      </span>
      <span className="reproductor-textos">
        <strong>{CANCION.titulo}</strong>
        <small>{CANCION.artista}</small>
      </span>
      <span className="reproductor-ondas" aria-hidden="true">
        <i /><i /><i /><i />
      </span>
      <button
        className="reproductor-boton"
        onClick={sonando ? onPausar : onReproducir}
        aria-label={sonando ? 'Pausar música' : 'Reproducir música'}
      >
        {sonando ? <Pause size={20} strokeWidth={2.4} /> : <Play size={20} strokeWidth={2.4} />}
      </button>
    </div>
  )
}
