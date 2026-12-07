import PillButton from '../components/PillButton'
import { useInquiry } from '../context/InquiryContext'


export default function InquiryCta({ rightAos = true }) {
  const { openInquiry } = useInquiry()

  return (
    <section className="overflow-hidden bg-[#e8f1fa]" style={{ backgroundImage: 'url(/enquiry-bg.png)', backgroundSize: 'cover', backgroundPosition: 'left top' }}>
      <div className="mx-auto grid w-full max-w-[1320px] items-center px-4 md:grid-cols-2">
        <div className="order-2 px-4 py-12 text-center md:order-1 md:px-8 md:py-[60px] md:text-left lg:px-[60px] lg:py-20" data-aos="fade-up-right">
          <h2 className="mb-6 text-2xl font-bold leading-[1.3] sm:text-3xl lg:text-4xl">
            Any Inquiry? Feel free<br />To contact Us.
          </h2>
          <PillButton onClick={() => openInquiry()}>Inquiry Now</PillButton>
        </div>

        <div className="relative order-1 md:order-2 md:[clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)]">
          <img src="/enquiry.png" alt="Dream Dwell project entrance" loading="lazy" className="h-full w-full object-cover" {...(rightAos ? { 'data-aos': 'fade-up-left' } : {})} />
          <img src="/toodle.png" alt="" className="absolute right-0 top-2.5 hidden w-8 md:block" />
        </div>
      </div>
    </section>
  )
}
