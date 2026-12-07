import PillButton from '../components/PillButton'
import SmartImg from '../components/SmartImg'
import { useInquiry } from '../context/InquiryContext'


export default function About() {
  const { openInquiry } = useInquiry()

  return (
    <section id="about" className="relative overflow-hidden">
      
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full bg-contain bg-right bg-no-repeat opacity-30 md:w-3/5 md:opacity-60"
        style={{ backgroundImage: `url(${('about-bg.png')})` }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 py-12">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="relative px-2 sm:px-4" data-aos="fade-right">
            <div className="absolute right-0 top-[16%] z-[9] hidden transition-transform hover:-translate-y-1.5 sm:block"><img src="/about-badge.png" alt="Trusted Builder Since 2012" className="w-[170px] md:w-[200px]" data-aos="fade-right" /></div>
            <div className="overflow-hidden pt-3">
              <img src="/about.jpg" alt="Dream Dwell Realty" loading="lazy" className="w-full rounded-[20px] object-contain transition-transform duration-300 hover:-translate-y-1.5" />
            </div>
          </div>

          <div className="flex items-center justify-center" data-aos="fade-down">
            <div>
              <h2 className="text-2xl font-medium text-[#096CBB] md:text-[28px]">About us</h2>
              <h1 className="mt-1 text-3xl font-medium sm:text-4xl">About Our Dream Dwell Realty</h1>
              <p className="py-3 text-sm text-ink/90 sm:text-base">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
              </p>
              <PillButton variant="black" onClick={() => openInquiry()}>Contact Us</PillButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
