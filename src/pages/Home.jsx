import { Contact } from '../components/sections/Contact'
import { Faq } from '../components/sections/Faq'
import { Hero } from '../components/sections/Hero'
import { Process, Testimonials } from '../components/sections/Process'
import { Services } from '../components/sections/Services'
import { Stats } from '../components/sections/Stats'
import { Tagline } from '../components/sections/Tagline'

export function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Tagline />
      <Process />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  )
}
