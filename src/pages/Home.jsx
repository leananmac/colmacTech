import { Hero } from '../components/home/Hero.jsx'
import { Services } from '../components/home/Services.jsx'
import { Stats } from '../components/home/Stats.jsx'
import { WhyChoose } from '../components/home/WhyChoose.jsx'
import { Process } from '../components/home/Process.jsx'
import { Portfolio } from '../components/home/Portfolio.jsx'
import { Testimonials } from '../components/home/Testimonials.jsx'
import { AboutSection } from '../components/home/About.jsx'
import { TechStack } from '../components/home/TechStack.jsx'
import { FAQ } from '../components/home/FAQ.jsx'
import { ContactCTA } from '../components/home/ContactCTA.jsx'

const HomePage = () => {
  return (
    <>
      <Hero /> 
      <Services />
      <Stats />
      <WhyChoose />
      <Process />
      <Portfolio />
      <Testimonials />
      <AboutSection />
      <TechStack />
      <FAQ />
      <ContactCTA />
    </>
  )
}

export default HomePage


