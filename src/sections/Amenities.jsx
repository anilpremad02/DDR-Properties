import { amenities } from '../data/site'


export default function Amenities({ aos = null, wrapAos = true }) {
  return (
    <section
      className="relative bg-black py-[60px] sm:py-20"
      {...(aos || {})}
      style={{ backgroundImage: 'url(/amities.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 z-[1] bg-black/55" />

      <div className="relative z-[2] mx-auto w-full max-w-[1320px] px-4" {...(wrapAos ? { 'data-aos': 'fade-right' } : {})}>
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block cursor-default rounded bg-[#0d6efd] px-4 py-1.5 text-[13px] font-semibold tracking-wider text-white transition-transform hover:-translate-y-1.5">AMENITIES</span>
          <h2 className="text-2xl font-bold text-white sm:text-[28px] md:text-[34px]">Facilities That You Will Get</h2>
        </div>

        
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-10">
          {amenities.map((a) => (
            <div key={a.label} className="w-[calc((100%_-_1rem)/2)] md:w-[calc((100%_-_3rem)/4)] lg:w-[calc((100%_-_5rem)/6)]">
              <div className="relative mx-auto h-full max-w-[180px] rounded-[10px] bg-white px-2.5 pb-[18px] pt-[22px] text-center transition-transform duration-300 hover:-translate-y-1.5">
                <img src={a.icon} alt="" className="absolute -top-6 left-1/2 h-[42px] w-[42px] -translate-x-1/2 md:h-14 md:w-14" />
                <p className="mt-2.5 p-1.5 text-[13px] font-semibold text-black md:text-lg">{a.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
