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
import { useFlag } from './flags.jsx'
import { QuestionnaireProvider } from './questionnaire.jsx'

export default function App() {
  useReveal()
  const forBusinesses = useFlag('for_businesses', true)
  const forFreelancers = useFlag('for_freelancers', true)

  return (
    <QuestionnaireProvider>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        {forBusinesses && <Business />}
        <Services />
        <StartProject />
        <Portfolio />
        <Studio />
        {forFreelancers && <Careers />}
        <Location />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </QuestionnaireProvider>
  )
}
