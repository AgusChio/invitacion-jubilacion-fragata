import { useState } from 'react'
import { Anchor, Check, Copy, Link2 } from 'lucide-react'
import Olas from './Olas'
import { LOGO } from '../data'

export default function Compartir() {
  const [copiado, setCopiado] = useState(false)
  const url = typeof window !== 'undefined' ? window.location.href.split('#')[0] : ''
  const urlCorta = url.replace(/^https?:\/\//, '').replace(/\/$/, '')

  const copiar = async () => {
    await navigator.clipboard.writeText(url)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <footer className="final">
      <Olas invertidas />
      <div className="final-contenido">
        <h2 className="final-titulo">¡Los esperamos para celebrar juntos!</h2>
        <p className="final-texto">
          Vení a compartir un momento lleno de emoción, recuerdos y alegría.
          <br />
          ¡Buen viaje, capitanes, y mares en calma!
        </p>
        <Anchor className="final-ancla" size={30} strokeWidth={1.6} />

        <div className="compartir">
          <p className="compartir-titulo">Compartí la invitación</p>

          <div className="compartir-link">
            <Link2 className="compartir-link-icono" size={20} strokeWidth={2} />
            <span className="compartir-url">{urlCorta}</span>
            <button className={copiado ? 'copiado' : ''} onClick={copiar}>
              {copiado ? <Check size={17} strokeWidth={2.6} /> : <Copy size={17} strokeWidth={2.2} />}
              {copiado ? 'Copiado' : 'Copiar'}
            </button>
          </div>
        </div>

        <img className="final-logo" src={LOGO} alt="" />
        <p className="final-firma">
          Escuela de Comercio N° 5012 “Fragata Libertad” · Hipólito Yrigoyen, Salta
        </p>
      </div>
    </footer>
  )
}
