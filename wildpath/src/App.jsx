import Nav from './components/Nav'
import Hero from './components/Hero'
import Treks from './components/Treks'
import ElevationProfile from './components/ElevationProfile'
import Gallery from './components/Gallery'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Treks />
        <ElevationProfile />
        <Gallery />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
