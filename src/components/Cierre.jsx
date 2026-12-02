import { Anchor } from 'lucide-react'
import Olas from './Olas'
import { LOGO } from '../data'

export default function Cierre() {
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

        <img className="final-logo" src={LOGO} alt="" />
        <p className="final-firma">
          Escuela de Comercio N° 5012 “Fragata Libertad” · Hipólito Yrigoyen, Salta
        </p>
      </div>
    </footer>
  )
}
