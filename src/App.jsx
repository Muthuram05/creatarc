import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Problem from './components/Problem.jsx'
import Business from './components/Business.jsx'
import Services from './components/Services.jsx'
import StartProject from './components/StartProject.jsx'
import Portfolio from './components/Portfolio.jsx'
import Studio from './components/Studio.jsx'
import Careers from './components/Careers.jsx'
import Location from './components/Location.jsx'
import Contact from './components/Contact.jsx'
import FinalCta from './components/FinalCta.jsx'
import Footer from './components/Footer.jsx'
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx'
import useReveal from './hooks/useReveal.js'
import { FEATURES } from './config/features.js'

export default function App() {
  useReveal()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        {FEATURES.forBusinesses && <Business />}
        <Services />
        <StartProject />
        <Portfolio />
        <Studio />
        {FEATURES.forFreelancers && <Careers />}
        <Location />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
