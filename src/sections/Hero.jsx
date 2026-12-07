import PillButton from '../components/PillButton'
import { useInquiry } from '../context/InquiryContext'


export default function Hero() {
  const { openInquiry } = useInquiry()

  return (
    <section
      id="home"
      className="bg-contain bg-left-top bg-no-repeat"
      style={{ backgroundImage: `url(/hero.png)` }}
    >
      <div className="relative w-full">
        <div className="grid items-stretch md:grid-cols-2">
          
          <div className="order-2 md:order-1" data-aos="zoom-in" data-aos-duration="1500">
            <div className="flex h-full flex-col justify-center px-6 py-8 md:py-14">
              
              <div className="mb-3 flex items-center justify-center gap-2 md:hidden">
                <img src="/jda.png" alt="JDA Approved" className="max-w-[100px]" />
                <img src="/rera-2.png" alt="RERA Approved" className="max-w-[100px] align-item-left" />
              </div>

              <h1 className="text-center text-[26px] font-bold leading-tight sm:text-[32px] md:text-left lg:text-[52px] lg:leading-[1.15]">
                Crafting <span className="text-[#096CBB]">Landmark Projects</span> That Redefine Living
              </h1>

              <p className="py-3 text-center text-sm text-ink/90 sm:text-base md:text-left">
                Each project reflects our commitment to quality, thoughtful design, and timely execution. From concept to completion, we focus on creating spaces that deliver lasting value and stand as benchmarks of excellence.
              </p>

              <div className="text-center md:text-left">
                <PillButton onClick={() => openInquiry()}>Inquiry Now</PillButton>
              </div>
            </div>
          </div>

          
          <div className="relative order-1 md:order-2">
            <img src="/hero-img.png" alt="Dream Dwell villa project" className="h-full max-h-[260px] w-full object-cover sm:max-h-[340px] md:max-h-none" />
          </div>
        </div>

        
        <div className="pointer-events-none absolute left-1/2 top-5 hidden -translate-x-1/2 md:flex">
          <img src="/jda.png" alt="JDA Approved" className="pointer-events-auto ml-[100px] w-[130px] transition-transform hover:-translate-y-1.5 lg:w-[180px]" />
        </div>
        <div className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 md:flex">
          <img src="/rera-2.png" alt="RERA Approved" className="pointer-events-auto -ml-20 w-[130px] transition-transform hover:-translate-y-1.5 lg:w-[180px]" />
        </div>
      </div>
    </section>
  )
}
