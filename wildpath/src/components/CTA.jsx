export default function CTA() {
  return (
    <section id="contact" className="section cta">
      <div className="container cta__inner">
        <div>
          <span className="tag">// prochain départ</span>
          <h2 className="section-title cta__title">Le sommet ne partira pas sans vous prévenir.</h2>
          <p className="section-lede">
            Places limitées à 8 personnes par groupe. Écrivez-nous pour recevoir le carnet
            de préparation et les dates disponibles.
          </p>
        </div>
        <form className="cta__form" onSubmit={(e) => e.preventDefault()}>
          <label className="mono" htmlFor="email">Votre e-mail</label>
          <div className="cta__form-row">
            <input id="email" type="email" placeholder="vous@exemple.com" required />
            <button type="submit" className="btn btn-primary">envoyer →</button>
          </div>
        </form>
      </div>
    </section>
  )
}
