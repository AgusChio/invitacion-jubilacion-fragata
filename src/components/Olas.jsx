export default function Olas({ invertidas = false }) {
  return (
    <div className={`olas ${invertidas ? 'olas--arriba' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none">
        <path className="ola ola-1" d="M0,80 C240,20 480,140 720,80 C960,20 1200,140 1440,80 L1440,160 L0,160 Z" />
        <path className="ola ola-2" d="M0,105 C240,55 480,155 720,105 C960,55 1200,155 1440,105 L1440,160 L0,160 Z" />
        <path className="ola ola-3" d="M0,130 C240,95 480,165 720,130 C960,95 1200,165 1440,130 L1440,160 L0,160 Z" />
      </svg>
    </div>
  )
}
