import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import AOS from 'aos'
import Header from './components/Header'
import Footer from './components/Footer'
import EnquiryModal from './components/EnquiryModal'
import ScrollManager from './components/ScrollManager'
import { InquiryProvider } from './context/InquiryContext'
import Home from './pages/Home'
import ProjectDetails from './pages/ProjectDetails'
import Inquiry from './pages/Inquiry'
import NotFound from './pages/NotFound'

export default function App() {
  
  useEffect(() => {
    AOS.init({
      
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    })
  }, [])

  return (
    <InquiryProvider>
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
          <Route path="/project/:id/:slug" element={<ProjectDetails />} />
          <Route path="/inquiry" element={<Inquiry />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <EnquiryModal />
    </InquiryProvider>
  )
}
