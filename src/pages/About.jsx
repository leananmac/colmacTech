import { SectionHeading } from '../components/common/SectionHeading.jsx'
import { AboutSection } from '../components/home/About.jsx'
import { Team } from '../components/about/Team.jsx'
import { Stats } from '../components/home/Stats.jsx'
import { Process } from '../components/home/Process.jsx'
import { Testimonials } from '../components/home/Testimonials.jsx'

const AboutPage = () => {
  return (
    <div className="pb-24">
      <section className="container-gutter pt-28">
        <SectionHeading
          eyebrow="About ColMac Tech"
          title="Engineers obsessed with resilient connectivity."
          copy="We are a collective of architects, programmers, and support specialists headquartered in Kampala and operating globally."
        />
      </section>

      <AboutSection />
      <Team />
      <Stats />
      <Process />
      <Testimonials />
    </div>
  )
}

export default AboutPage


