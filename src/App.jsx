import { useEffect } from 'react'
import Hero from './components/Hero'
import Homenajeados from './components/Homenajeados'
import Frase from './components/Frase'
import Detalles from './components/Detalles'
import Ubicacion from './components/Ubicacion'
import Compartir from './components/Compartir'
import { lluviaDeConfeti } from './confeti'

export default function App() {
  useEffect(() => {
    const id = setTimeout(lluviaDeConfeti, 600)
    return () => clearTimeout(id)
  }, [])

  return (
    <>
      <Hero />
      <Homenajeados />
      <Frase />
      <Detalles />
      <Ubicacion />
      <Compartir />
    </>
  )
}
