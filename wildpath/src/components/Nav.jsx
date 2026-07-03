export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="#top" className="nav__brand">
          <span className="nav__mark" aria-hidden="true">
            <svg viewBox="0 0 24 18" width="22" height="16">
              <path d="M1 17 L8 4 L12 11 L15 6 L23 17 Z" fill="none" stroke="var(--amber)" strokeWidth="1.6" />
            </svg>
          </span>
          Wildpath
        </a>
        <nav className="nav__links mono">
          <a href="#treks">Itinéraires</a>
          <a href="#profil">Dénivelé</a>
          <a href="#galerie">Galerie</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#contact" className="btn btn-primary nav__cta">Réserver un trek</a>
      </div>
    </header>
  )
}
