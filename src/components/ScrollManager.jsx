import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import AOS from 'aos'


export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  
  useEffect(() => {
    const t = setTimeout(() => AOS.refreshHard(), 120)
    return () => clearTimeout(t)
  }, [pathname])

  return null
}
