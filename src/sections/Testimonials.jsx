import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { reviews } from '../data/site'


const GAP = 24 

export default function Testimonials() {
  
  const items = [reviews[reviews.length - 1], ...reviews, reviews[0]]
  const last = items.length - 1

  const [index, setIndex] = useState(1)
  const [animate, setAnimate] = useState(true)
  const [step, setStep] = useState(344)
  const [paused, setPaused] = useState(false)
  const firstRef = useRef(null)
  const touchX = useRef(null)

  
  useLayoutEffect(() => {
    const measure = () => firstRef.current && setStep(firstRef.current.offsetWidth + GAP)
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const go = (i) => { setAnimate(true); setIndex(i) }

  
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => { setAnimate(true); setIndex((i) => i + 1) }, 4000)
    return () => clearInterval(t)
  }, [paused])

  const onEnd = () => {
    if (index === last) { setAnimate(false); setIndex(1) }
    else if (index === 0) { setAnimate(false); setIndex(last - 1) }
  }

  const activeDot = (index - 1 + reviews.length) % reviews.length

  return (
    <section
      id="testimonial"
      className="relative overflow-hidden bg-[#005ab4] py-5 sm:py-[90px]"
      style={{ backgroundImage: `url(${('testimonial-bg.jpg')})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 z-[1] bg-[rgba(0,90,180,.85)]" />

      <div className="relative z-[2] mx-auto w-full max-w-[1320px] px-4 text-center">
        <p className="mb-1.5 text-sm text-[#e5e5e5]">Clients Feedbacks</p>
        <h2 className="mb-10 text-2xl font-bold text-white md:mb-10 md:text-[28px] lg:text-[34px]">What Our Client Says</h2>

        <div
          className="overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; setPaused(true) }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchX.current
            if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
            setPaused(false)
          }}
        >
          <div
            className="flex"
            style={{ transform: `translateX(-${index * step}px)`, transition: animate ? 'transform .5s ease' : 'none' }}
            onTransitionEnd={onEnd}
          >
            {items.map((r, i) => (
              <article
                key={i}
                ref={i === 0 ? firstRef : null}
                className="m-1.5 mx-3 min-w-[min(320px,calc(100vw-3.5rem))] max-w-[min(320px,calc(100vw-3.5rem))] flex-none rounded-[10px] bg-white px-[22px] py-[26px] text-left transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <img src="/like.png" alt="" className="w-[46px]" />
                  <div>
                    <h6 className="font-semibold">{r.name}</h6>
                    <span className="text-[13px] text-[#777]">{r.role}</span>
                  </div>
                </div>
                <p className="mt-2.5 break-words text-sm text-[#444]">{r.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {reviews.map((r, i) => (
            <button
              key={r.name}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => go(i + 1)}
              className={`h-2 w-2 cursor-pointer rounded-full transition-colors ${i === activeDot ? 'bg-white' : 'bg-[#b5d2ff]'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
