export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__contours" aria-hidden="true">
        <svg viewBox="0 0 1200 700" preserveAspectRatio="none">
          <defs>
            <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E8875A" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#E8875A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 620 L120 480 L220 560 L340 380 L430 470 L560 260 L650 400 L760 320 L860 460 L960 300 L1080 440 L1200 380 L1200 700 L0 700 Z" fill="url(#glow)" />
          {[560, 500, 440, 380, 320].map((offset, i) => (
            <path
              key={offset}
              d={`M0 ${620 - i * 20} L120 ${480 - i * 18} L220 ${560 - i * 18} L340 ${380 - i * 16} L430 ${470 - i * 16} L560 ${260 - i * 14} L650 ${400 - i * 14} L760 ${320 - i * 12} L860 ${460 - i * 12} L960 ${300 - i * 10} L1080 ${440 - i * 10} L1200 ${380 - i * 8}`}
              fill="none"
              stroke="#2C3541"
              strokeWidth="1"
            />
          ))}
          <path d="M0 620 L120 480 L220 560 L340 380 L430 470 L560 260 L650 400 L760 320 L860 460 L960 300 L1080 440 L1200 380" fill="none" stroke="#E8875A" strokeWidth="1.6" />
        </svg>
      </div>

      <div className="container hero__content">
        <span className="tag">45.8326°N · Chamonix, France</span>
        <h1 className="hero__title">
          Marcher là où<br />la carte s'arrête.
        </h1>
        <p className="hero__lede">
          Wildpath organise des treks encadrés en haute montagne — Alpes, Patagonie, Himalaya.
          Petits groupes, guides locaux, itinéraires loin des foules.
        </p>
        <div className="hero__actions">
          <a href="#treks" className="btn btn-primary">explorer les itinéraires →</a>
          <a href="#profil" className="btn">voir un dénivelé type</a>
        </div>

        <div className="hero__stats mono">
          <div><span className="hero__stat-num">3</span> massifs</div>
          <div><span className="hero__stat-num">12</span> itinéraires guidés</div>
          <div><span className="hero__stat-num">8</span> pers. max / groupe</div>
        </div>
      </div>
    </section>
  )
}
