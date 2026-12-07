import Counter from '../components/Counter'
import { stats } from '../data/site'

export default function Stats() {
  return (
    <section>
      <div
        className="overflow-hidden bg-[#096CBB] py-6 text-white lg:py-[50px]"
        data-aos="fade-up"
        style={{ backgroundImage: 'url(/bg-count.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-2 gap-y-5 px-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <Counter value={s.value} className="text-[28px] font-semibold sm:text-5xl" />
              <h6 className="mt-1 text-sm sm:text-base">{s.label}</h6>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
