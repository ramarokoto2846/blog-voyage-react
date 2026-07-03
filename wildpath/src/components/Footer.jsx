export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="footer__brand">Wildpath</span>
        <p className="mono footer__coords">45.8326°N, 6.8652°E — Chamonix</p>
        <ul className="footer__links mono">
          <li><a href="#">Instagram</a></li>
          <li><a href="#">Strava</a></li>
          <li><a href="mailto:bonjour@wildpath.co">bonjour@wildpath.co</a></li>
        </ul>
      </div>
    </footer>
  )
}
