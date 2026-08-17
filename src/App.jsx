import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Problem from './components/Problem.jsx'
import Services from './components/Services.jsx'
import Portfolio from './components/Portfolio.jsx'
import Studio from './components/Studio.jsx'
import Careers from './components/Careers.jsx'
import Location from './components/Location.jsx'
import Contact from './components/Contact.jsx'
import FinalCta from './components/FinalCta.jsx'
import Footer from './components/Footer.jsx'
import useReveal from './hooks/useReveal.js'

export default function App() {
  useReveal()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Services />
        <Portfolio />
        <Studio />
        <Careers />
        <Location />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
