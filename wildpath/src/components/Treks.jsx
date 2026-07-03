import { treks } from '../data/treks'

export default function Treks() {
  return (
    <section id="treks" className="section">
      <div className="container">
        <span className="tag">// itinéraires guidés</span>
        <h2 className="section-title">Trois massifs, trois manières de grimper.</h2>

        <div className="trek-grid">
          {treks.map((t) => (
            <article key={t.name} className="trek-card">
              <div className="trek-card__peak" aria-hidden="true">
                <svg viewBox="0 0 200 90" preserveAspectRatio="none">
                  <path d="M0 90 L35 30 L55 55 L90 10 L120 50 L150 25 L200 90 Z" fill="none" stroke="#E8875A" strokeWidth="1.4" />
                </svg>
              </div>
              <p className="mono trek-card__coords">{t.coords}</p>
              <h3 className="trek-card__name">{t.name}</h3>
              <p className="trek-card__region">{t.region}</p>
              <div className="trek-card__stats mono">
                <div><span>{t.distance}</span><small>distance</small></div>
                <div><span>{t.elevation}</span><small>dénivelé</small></div>
                <div><span>{t.days}</span><small>durée</small></div>
              </div>
              <div className="trek-card__foot">
                <span className="mono trek-card__difficulty">{t.difficulty}</span>
                <a href="#contact" className="trek-card__link">réserver →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
