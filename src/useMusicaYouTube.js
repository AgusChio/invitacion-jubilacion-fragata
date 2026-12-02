import { useCallback, useEffect, useRef, useState } from 'react'

let promesaApi

function cargarApiYouTube() {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (!promesaApi) {
    promesaApi = new Promise((resolve) => {
      const anterior = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        anterior?.()
        resolve(window.YT)
      }
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      document.head.appendChild(script)
    })
  }
  return promesaApi
}

export function useMusicaYouTube(videoId) {
  const contenedorRef = useRef(null)
  const playerRef = useRef(null)
  const listoRef = useRef(false)
  const quiereSonarRef = useRef(false)
  const pausadaPorFondoRef = useRef(false)
  const [sonando, setSonando] = useState(false)

  useEffect(() => {
    let cancelado = false
    const host = document.createElement('div')
    contenedorRef.current?.appendChild(host)

    cargarApiYouTube().then((YT) => {
      if (cancelado) return
      playerRef.current = new YT.Player(host, {
        videoId,
        width: 200,
        height: 200,
        playerVars: { autoplay: 0, controls: 0, disablekb: 1, playsinline: 1, rel: 0 },
        events: {
          onReady: (e) => {
            listoRef.current = true
            e.target.setVolume(85)
            if (quiereSonarRef.current) e.target.playVideo()
          },
          onStateChange: (e) => {
            const { PLAYING, BUFFERING, ENDED } = YT.PlayerState
            setSonando(e.data === PLAYING || e.data === BUFFERING)
            if (e.data === ENDED) quiereSonarRef.current = false
          },
        },
      })
    })

    return () => {
      cancelado = true
      listoRef.current = false
      playerRef.current?.destroy?.()
      playerRef.current = null
      host.remove()
    }
  }, [videoId])

  useEffect(() => {
    const alCambiarVisibilidad = () => {
      const player = playerRef.current
      if (!player || !listoRef.current) return
      if (document.hidden) {
        if (quiereSonarRef.current) {
          pausadaPorFondoRef.current = true
          player.pauseVideo()
        }
      } else if (pausadaPorFondoRef.current) {
        pausadaPorFondoRef.current = false
        if (quiereSonarRef.current) player.playVideo()
      }
    }
    document.addEventListener('visibilitychange', alCambiarVisibilidad)
    return () => document.removeEventListener('visibilitychange', alCambiarVisibilidad)
  }, [])

  const reproducir = useCallback(() => {
    quiereSonarRef.current = true
    pausadaPorFondoRef.current = false
    if (listoRef.current) playerRef.current.playVideo()
  }, [])

  const pausar = useCallback(() => {
    quiereSonarRef.current = false
    pausadaPorFondoRef.current = false
    if (listoRef.current) playerRef.current.pauseVideo()
  }, [])

  return { contenedorRef, sonando, reproducir, pausar }
}
