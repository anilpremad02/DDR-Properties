import Hero from '../sections/Hero'
import Stats from '../sections/Stats'
import Projects from '../sections/Projects'
import Amenities from '../sections/Amenities'
import Directors from '../sections/Directors'
import Testimonials from '../sections/Testimonials'
import Gallery from '../sections/Gallery'
import About from '../sections/About'
import InquiryCta from '../sections/InquiryCta'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Projects />
      <Amenities />
      <Directors />
      <Testimonials />
      <Gallery />
      <About />
      <InquiryCta />
    </>
  )
}
