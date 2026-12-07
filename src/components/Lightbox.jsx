import { useEffect } from 'react'


export default function Lightbox({ images, index, onClose, onChange }) {
  const open = index !== null
  const count = images.length

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange((index + 1) % count)
      if (e.key === 'ArrowLeft') onChange((index - 1 + count) % count)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, index, count, onClose, onChange])

  if (!open) return null

  const btn = 'absolute top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-xl text-white transition hover:bg-white/30'

  return (
    <div className="fixed inset-0 z-[110] grid place-items-center bg-black/90 p-4" role="dialog" aria-modal="true" onClick={onClose}>
      <button type="button" aria-label="Close" onClick={onClose} className="absolute right-4 top-4 grid h-11 w-11 cursor-pointer place-items-center text-2xl text-white"><i className="bi bi-x-lg" /></button>
      <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); onChange((index - 1 + count) % count) }} className={`${btn} left-3`}><i className="bi bi-chevron-left" /></button>
      <img src={images[index]} alt={`Gallery ${index + 1}`} className="max-h-[88vh] max-w-full rounded-lg" onClick={(e) => e.stopPropagation()} />
      <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); onChange((index + 1) % count) }} className={`${btn} right-3`}><i className="bi bi-chevron-right" /></button>
    </div>
  )
}
