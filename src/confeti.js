import confetti from 'canvas-confetti'

const COLORES = ['#0b1d4a', '#1f4fc1', '#6f9cf0', '#ffffff', '#d9dee8', '#ffd76a']

export function lluviaDeConfeti() {
  const fin = Date.now() + 2200
  ;(function cuadro() {
    confetti({ particleCount: 6, angle: 60, spread: 70, origin: { x: 0, y: 0.7 }, colors: COLORES })
    confetti({ particleCount: 6, angle: 120, spread: 70, origin: { x: 1, y: 0.7 }, colors: COLORES })
    if (Date.now() < fin) requestAnimationFrame(cuadro)
  })()
}

export function explosion() {
  confetti({ particleCount: 160, spread: 110, startVelocity: 45, origin: { y: 0.55 }, colors: COLORES })
}
