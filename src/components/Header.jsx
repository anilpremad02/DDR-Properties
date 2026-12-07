import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navLinks } from '../data/site'


function CallBtn({ className = '' }) {
  return (
    <a href={`tel:+91-9898983332`} className={`items-center bg-black px-3 py-2 leading-tight text-white transition-colors hover:bg-[#181818d9] ${className}`}>
      <i className="bi bi-telephone-fill mr-2" />
      <span className="flex flex-col">
        <small className="text-[13px] font-normal">Call Us</small>
        <strong className="font-bold">+91-9898983332</strong>
      </span>
    </a>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 0)
      if (pathname !== '/') return
      const y = window.scrollY + 160
      let current = 'home'
      ;['projects', 'about', 'testimonial'].forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) current = id
      })
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  const isActive = (l) => (pathname === '/' ? active === l.id : false)

  const linkCls = (l) =>
    `block py-2 text-base font-semibold transition-colors hover:text-[#096CBB] lg:py-2 ${isActive(l) ? 'text-[#096CBB]' : 'text-black'}`

  return (
    <header className={`sticky top-0 z-40 bg-[#f8f9fa] transition-shadow ${scrolled ? 'shadow-[0_2px_8px_rgba(0,0,0,.15)]' : ''}`}>
      <nav className="mx-auto flex w-full flex-wrap items-center justify-between px-4 py-2 lg:px-6" aria-label="Main navigation">
        <Link to="/" onClick={() => setOpen(false)} className="shrink-0">
          <img src="/Vector.png" alt="Dream Dwell Realty logo" className="w-[50px] sm:w-[78px] lg:w-[92px]" />
        </Link>

        
        <CallBtn className="ml-auto mr-3 hidden sm:flex lg:hidden" />

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="grid h-10 w-12 cursor-pointer place-items-center rounded-md border border-black/15 text-2xl lg:hidden"
        >
          <i className={`bi ${open ? 'bi-x-lg text-xl' : 'bi-list'}`} />
        </button>
        

        
        <div className={`grid basis-full transition-[grid-template-rows] duration-300 lg:ml-auto lg:mr-4 lg:block lg:basis-auto ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'} lg:grid-rows-none`}>
          <ul className="flex min-h-0 flex-col overflow-hidden text-center lg:flex-row lg:gap-3 lg:overflow-visible">
            {navLinks.map((l) => (
              <li key={l.id}>
                {l.to.startsWith('#') ? (
                  <a href={l.to} onClick={() => setOpen(false)} className={linkCls(l)}>{l.label}</a>
                ) : (
                  <Link to={l.to} onClick={() => setOpen(false)} className={linkCls(l)}>{l.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        
        <CallBtn className="mt-2 flex basis-full justify-center sm:hidden lg:mt-0 lg:flex lg:basis-auto" />
      </nav>
    </header>
  )
}
