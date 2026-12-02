const GLOBOS = [
  { left: '4%', color: '#1f4fc1', delay: '0s', dur: '13s', size: 1 },
  { left: '13%', color: '#ffffff', delay: '3s', dur: '16s', size: 0.8 },
  { left: '24%', color: '#6f9cf0', delay: '6s', dur: '14s', size: 0.9 },
  { left: '72%', color: '#d9dee8', delay: '1.5s', dur: '15s', size: 0.85 },
  { left: '83%', color: '#1f4fc1', delay: '4.5s', dur: '12s', size: 1.1 },
  { left: '93%', color: '#6f9cf0', delay: '8s', dur: '17s', size: 0.75 },
]

export default function Globos() {
  return (
    <div className="globos" aria-hidden="true">
      {GLOBOS.map((g, i) => (
        <span
          key={i}
          className="globo"
          style={{
            left: g.left,
            '--color': g.color,
            '--escala': g.size,
            animationDelay: g.delay,
            animationDuration: g.dur,
          }}
        />
      ))}
    </div>
  )
}
