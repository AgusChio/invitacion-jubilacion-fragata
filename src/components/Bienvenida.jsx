import { Music, Sailboat } from 'lucide-react'
import { CANCION, EVENTO, LOGO } from '../data'
import Horario from './Horario'

export default function Bienvenida({ abierta, onAbrir }) {
  return (
    <div className={`bienvenida ${abierta ? 'cerrada' : ''}`} aria-hidden={abierta}>
      <div className="bienvenida-contenido">
        <div className="bienvenida-logo">
          <img src={LOGO} alt="Escuela de Comercio N° 5012 Fragata Libertad" />
        </div>
        <p className="bienvenida-pre">Tenés una invitación especial</p>
        <h1 className="bienvenida-titulo">Fiesta de Jubilación</h1>
        <p className="bienvenida-nombres">
          Prof. Juan Villalba <em>&amp;</em> Prof. Alejandro García
        </p>
        <p className="bienvenida-fecha">{EVENTO.diaTexto}</p>
        <Horario variante="oscuro" />

        <button className="btn btn-fiesta bienvenida-boton" onClick={() => onAbrir(true)}>
          <Sailboat size={22} strokeWidth={2} /> Abrir invitación
        </button>
        <p className="bienvenida-musica">
          <Music size={15} strokeWidth={2} /> Con música: “{CANCION.titulo}” · {CANCION.artista}
        </p>
        <button className="bienvenida-sin-musica" onClick={() => onAbrir(false)}>
          Entrar sin música
        </button>
      </div>
    </div>
  )
}
