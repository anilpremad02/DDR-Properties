import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projectList, projectUrl } from '../data/projects'
import { socials } from '../data/site'


export default function Footer() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState({ type: '', text: '', done: false })
  const [sending, setSending] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return setState({ type: 'error', text: 'Enter a valid email address.', done: false })
    }
    setSending(true)
    const res = await subscribeNewsletter(email.trim())
    setSending(false)
    const ok = res.ok && res.success !== false
    setState({ type: ok ? 'ok' : 'error', text: res.message, done: ok })
    if (ok) setEmail('')
  }

  const linkCls = 'text-[#bbb] transition-colors hover:text-[#096CBB]'

  return (
    <footer
      id="contact"
      className="flex flex-col bg-[#0b0f14] pt-12 text-white"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,.55)), url(${('footer.png')})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto w-full max-w-[1320px] px-4">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          
          <div className="col-span-2 lg:col-span-1 lg:-mt-12">
            <Link to="/" className="mb-3 inline-block rounded-b-xl bg-white px-3 py-3">
              <img src="/Vector.png" alt="Dream Dwell Realty" className="w-[100px]" />
            </Link>
            <ul className="list-none space-y-0.5 p-0">
              <li className="mt-2 text-sm font-semibold sm:text-base">Contact</li>
              <li className="text-[10px] text-[#bbb] sm:text-sm"><a href={`tel:+91-9898983332`}>+91-9898983332</a></li>
              <li className="text-[10px] text-[#bbb] sm:text-sm"><a href={`mailto:DDR@gmail.com`}>DDR@gmail.com</a></li>
              <li className="text-[10px] text-[#bbb] sm:text-sm">New Delhi</li>
            </ul>
          </div>

          <div>
            <h5 className="mb-3.5 text-base font-semibold sm:text-xl">Links</h5>
            <ul className="space-y-2 text-xs sm:text-base">
              <li><Link to="/" className={linkCls}>Home</Link></li>
              <li><Link to="/#projects" className={linkCls}>Projects</Link></li>
              <li><Link to="/#about" className={linkCls}>About</Link></li>
              <li><Link to="/#testimonial" className={linkCls}>Testimonials</Link></li>
              <li><Link to="/inquiry" className={linkCls}>Inquiry</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="mb-3.5 text-base font-semibold sm:text-xl">Projects</h5>
            <ul className="space-y-2 text-xs sm:text-base">
              {projectList.map((p) => (
                <li key={p.id}><Link to={projectUrl(p)} className={linkCls}>{p.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h5 className="mb-3.5 text-base font-semibold sm:text-xl">Newsletters</h5>
            <p className="text-[10px] text-[#bbb] sm:text-sm">Join &amp; Get Important News Regularly</p>

            {!state.done && (
              <form onSubmit={submit} noValidate className="mt-3 flex overflow-hidden rounded-full border border-[#444]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  aria-label="Email address"
                  className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-400"
                />
                <button type="submit" disabled={sending} className="m-1 cursor-pointer rounded-full bg-[#096CBB] px-5 text-sm text-white transition hover:bg-[#7579a] disabled:opacity-70">
                  {sending ? '...' : 'Send'}
                </button>
              </form>
            )}
            <p role="status" className={`mt-2 min-h-5 text-sm ${state.type === 'error' ? 'text-red-400' : 'text-green-400'}`}>{state.text}</p>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="text-sm">Follow Us</span>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="text-base transition-colors hover:text-[#096CBB]"
                >
                  <i className={`bi ${s.icon}`} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-[#096CBB] py-2.5 text-center text-sm">
        <p>Copyright &copy;2026 Dream Dwell Realty</p>
      </div>
    </footer>
  )
}
