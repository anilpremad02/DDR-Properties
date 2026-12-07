import { useEffect } from 'react'
import { useInquiry } from '../context/InquiryContext'
import EnquiryForm from './EnquiryForm'
import SmartImg from './SmartImg'


export default function EnquiryModal() {
  const { open, projectId, closeInquiry } = useInquiry()

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && closeInquiry()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, closeInquiry])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[99] grid place-items-center bg-black/65 p-3" role="dialog" aria-modal="true" aria-labelledby="enquiryTitle" onClick={closeInquiry}>
      <div className="relative grid max-h-[94vh] w-[900px] max-w-full overflow-y-auto rounded-2xl bg-white lg:grid-cols-2" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={closeInquiry} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-7 w-7 cursor-pointer place-items-center rounded-full bg-[#0d6efd] text-sm text-white hover:bg-blue-700">
          <i className="bi bi-x-lg" />
        </button>

        <div className="hidden lg:block">
          <SmartImg src="/form.png" fallback={('form.png')} alt="Property" className="h-full w-full object-cover" />
        </div>

        <div className="p-5 sm:p-8">
          <h5 id="enquiryTitle" className="mb-4 pr-8 text-xl font-bold">Enquire About Your Ideal Property</h5>
          
          <EnquiryForm key={projectId} defaultProject={projectId} showProject={!!projectId} onDone={closeInquiry} />
        </div>
      </div>
    </div>
  )
}
