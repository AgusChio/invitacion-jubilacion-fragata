import { useEffect, useState } from 'react'
import Bienvenida from './components/Bienvenida'
import Hero from './components/Hero'
import Homenajeados from './components/Homenajeados'
import Frase from './components/Frase'
import Detalles from './components/Detalles'
import Ubicacion from './components/Ubicacion'
import Cierre from './components/Cierre'
import Reproductor from './components/Reproductor'
import { CANCION } from './data'
import { lluviaDeConfeti } from './confeti'
import { useMusicaYouTube } from './useMusicaYouTube'

export default function App() {
  const [abierta, setAbierta] = useState(false)
  const { contenedorRef, sonando, reproducir, pausar } = useMusicaYouTube(CANCION.videoId)

  useEffect(() => {
    document.body.style.overflow = abierta ? '' : 'hidden'
  }, [abierta])

  const abrir = (conMusica) => {
    if (conMusica) reproducir()
    setAbierta(true)
    window.scrollTo(0, 0)
    setTimeout(lluviaDeConfeti, 500)
  }

  return (
    <>
      <Bienvenida abierta={abierta} onAbrir={abrir} />
      <Hero />
      <Homenajeados />
      <Frase />
      <Detalles />
      <Ubicacion />
      <Cierre />
      <Reproductor visible={abierta} sonando={sonando} onReproducir={reproducir} onPausar={pausar} />
      <div ref={contenedorRef} className="musica-yt" aria-hidden="true" />
    </>
  )
}
