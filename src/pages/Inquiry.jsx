import { Link, useSearchParams } from 'react-router-dom'
import EnquiryForm from '../components/EnquiryForm'
import { findProject } from '../data/projects'



export default function Inquiry() {
  const [params] = useSearchParams()
  const project = findProject(params.get('project') || '')

  const contacts = [
    { icon: 'bi-telephone-fill', label: 'Call Us', value:+91-9898983332, href: `tel:+91-9898983332` },
    { icon: 'bi-envelope-fill', label: 'Email', value: Email, href: `mailto:DDR@gmail.com` },
    { icon: 'bi-geo-alt-fill', label: 'Office', value: 'New Delhi', href: null },
  ]

  return (
    <>
      <title>Inquiry | Dream Dwell Realty</title>

      <section className="overflow-hidden bg-[#e8f1fa] py-10 md:py-16" style={{ backgroundImage: 'url(/enquiry-bg.png)', backgroundSize: 'cover', backgroundPosition: 'left top' }}>
        <div className="mx-auto grid w-full max-w-[1320px] items-center gap-8 px-4 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          
          <div data-aos="fade-right" className="text-center lg:text-left">
            <nav aria-label="Breadcrumb" className="mb-3 text-sm text-[#555]">
              <Link to="/" className="hover:text-[#096CBB]">Home</Link> <i className="bi bi-chevron-right mx-1 text-xs" /> <span className="text-ink">Inquiry</span>
            </nav>
            <h1 className="mb-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Enquire About <span className="text-[#096CBB]">Your Ideal Property</span>
            </h1>
            <p className="mx-auto mb-6 max-w-lg text-sm text-[#555] sm:text-base lg:mx-0">
              {project ? <>Interested in <strong>{project.name}</strong>? </> : null}
              Share your details and our team will get back to you shortly with plots, pricing and site-visit options.
            </p>

            <ul className="mx-auto grid max-w-lg gap-3 lg:mx-0">
              {contacts.map((c) => {
                const body = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#096CBB] text-lg text-white"><i className={`bi ${c.icon}`} /></span>
                    <span className="text-left"><small className="block text-xs text-[#555]">{c.label}</small><strong className="text-sm sm:text-base">{c.value}</strong></span>
                  </>
                )
                return (
                  <li key={c.label}>
                    {c.href
                      ? <a href={c.href} className="flex items-center gap-3 rounded-xl bg-white/80 p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">{body}</a>
                      : <div className="flex items-center gap-3 rounded-xl bg-white/80 p-3 shadow-sm">{body}</div>}
                  </li>
                )
              })}
            </ul>
          </div>

          
          <div className="rounded-2xl bg-white p-5 shadow-xl sm:p-8" data-aos="fade-left">
            <h2 className="mb-4 text-xl font-bold">Send us your inquiry</h2>
            <EnquiryForm key={project?.id || 'none'} defaultProject={project?.id || ''} showProject />
          </div>
        </div>
      </section>
    </>
  )
}
