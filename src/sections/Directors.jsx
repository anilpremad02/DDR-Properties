import { directors } from '../data/site'

export default function Directors() {
  return (
    <section className="py-12" data-aos="fade-down">
      <div className="mx-auto w-full max-w-[1320px] px-4 text-center">
        <span className="inline-block cursor-default rounded bg-[#0d6efd] px-[18px] py-1.5 text-[13px] font-semibold text-white transition-transform hover:-translate-y-1.5">Our Directors</span>

        <div className="mt-6 flex flex-wrap justify-center gap-6">
          {directors.map((d) => (
            <div key={d.name} className="w-full md:w-[calc((100%_-_1.5rem)/2)] lg:w-[calc((100%_-_3rem)/3)]">
              <img src={d.img} alt={d.name} loading="lazy" className="mx-auto mb-3 h-[260px] w-full max-w-[200px] rounded-[14px] object-cover transition-transform duration-300 hover:-translate-y-1.5 sm:h-[300px] sm:max-w-[260px] md:h-80" />
              <h6 className="text-[13px] font-semibold sm:text-sm">{d.name}</h6>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
