import { useState } from 'react'
import Lightbox from '../components/Lightbox'
import SmartImg from '../components/SmartImg'

import { gallery as defaultImages } from '../data/site'


export default function Gallery({ images = defaultImages, title = 'Our Projects Gallery', columns = 3 }) {
  const [open, setOpen] = useState(null)
  const two = columns === 2

  return (
    <section id="project-gallery" className="relative">
    
      <div className="pointer-events-none absolute -left-[34px] -top-28 z-[-1] opacity-60">
        <SmartImg src={('24c5d4cab427ce765e68ed9f8a8daf3beca40d67.png')} alt="" className="w-[178px]" />
      </div>

      <div className="mx-auto w-full max-w-[1320px] px-4 py-12">
        <h1 className="mb-8 text-center text-2xl font-medium sm:text-[38px] md:text-5xl">{title}</h1>

        <div className={`grid gap-6 ${two ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
          {images.map((src, i) => (
            <div
              key={src}
              className={`flex items-center justify-center ${two ? 'mb-5' : ''}`}
              data-aos="flip-left"
              data-aos-easing="ease-out-cubic"
              data-aos-duration="2000"
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open image ${i + 1}`}
                className={`group relative block w-full cursor-zoom-in overflow-hidden ${two ? 'max-w-[500px] rounded-[10px]' : 'rounded-md'}`}
              >
                <SmartImg
                  src={src}
                  fallback={defaultImages[i % defaultImages.length]}
                  alt={`Gallery ${i + 1}`}
                  loading="lazy"
                  className={`w-full object-cover transition duration-500 group-hover:brightness-[.7] ${
                    two ? 'h-[220px] rounded-[10px] group-hover:scale-105 sm:h-[300px]' : 'h-[220px] group-hover:scale-110 sm:h-[260px]'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  )
}
