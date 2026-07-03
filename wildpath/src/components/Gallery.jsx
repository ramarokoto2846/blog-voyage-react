const scenes = [
  { name: 'Lever de soleil, Col Fenêtre', tint: '#E8875A' },
  { name: 'Glacier de Bionnassay', tint: '#6FA8B5' },
  { name: 'Bivouac, Val Ferret', tint: '#A9CBD1' },
  { name: 'Torres del Paine, aube', tint: '#F2B79B' },
]

function Scene({ tint }) {
  return (
    <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice">
      <rect width="300" height="220" fill="#1A2029" />
      <circle cx="230" cy="55" r="26" fill={tint} opacity="0.5" />
      <path d="M0 190 L60 90 L100 140 L150 60 L190 130 L230 95 L300 190 Z" fill="#232B35" />
      <path d="M0 210 L80 130 L130 170 L190 110 L240 160 L300 130 L300 220 L0 220 Z" fill="#12161B" />
    </svg>
  )
}

export default function Gallery() {
  return (
    <section id="galerie" className="section section--raised">
      <div className="container">
        <span className="tag">// carnet de route</span>
        <h2 className="section-title">Quelques images du terrain.</h2>
        <div className="gallery-grid">
          {scenes.map((s) => (
            <figure key={s.name} className="gallery-card">
              <Scene tint={s.tint} />
              <figcaption className="mono">{s.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
