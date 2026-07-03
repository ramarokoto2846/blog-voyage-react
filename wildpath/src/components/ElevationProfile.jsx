const camps = [
  { label: 'Départ', alt: '1 035 m', x: 40, y: 260 },
  { label: 'Refuge Bonatti', alt: '2 025 m', x: 260, y: 110 },
  { label: 'Col Fenêtre', alt: '2 665 m', x: 480, y: 40 },
  { label: 'Rifugio Elena', alt: '2 062 m', x: 700, y: 105 },
  { label: 'Grand Col Ferret', alt: '2 537 m', x: 900, y: 55 },
  { label: 'Arrivée', alt: '1 350 m', x: 1120, y: 225 },
]

const path = camps.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x} ${c.y}`).join(' ')

export default function ElevationProfile() {
  return (
    <section id="profil" className="section elevation">
      <div className="container">
        <span className="tag">// dénivelé — Tour du Mont Blanc, jour 4 à 7</span>
        <h2 className="section-title">Chaque trek, mesuré au mètre près.</h2>
        <p className="section-lede">
          Avant de partir, vous recevez le profil altimétrique complet de votre itinéraire —
          refuges, cols, dénivelé cumulé — pour préparer votre rythme, pas votre stress.
        </p>

        <div className="elevation__chart">
          <svg viewBox="0 0 1160 300" preserveAspectRatio="none" className="elevation__svg">
            <defs>
              <linearGradient id="elevFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E8875A" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#E8875A" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[70, 130, 190].map((y) => (
              <line key={y} x1="0" y1={y} x2="1160" y2={y} stroke="#2C3541" strokeWidth="1" />
            ))}
            <path d={`${path} L1120 300 L40 300 Z`} fill="url(#elevFill)" />
            <path d={path} fill="none" stroke="#E8875A" strokeWidth="2" />
            {camps.map((c) => (
              <circle key={c.label} cx={c.x} cy={c.y} r="4.5" fill="#12161B" stroke="#F2B79B" strokeWidth="2" />
            ))}
          </svg>
          <div className="elevation__labels mono">
            {camps.map((c) => (
              <div key={c.label} className="elevation__label">
                <p className="elevation__label-name">{c.label}</p>
                <p className="elevation__label-alt">{c.alt}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
