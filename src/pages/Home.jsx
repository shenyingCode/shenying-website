import { useEffect } from 'react'
import Hero from '../components/Hero.jsx'
import Stats from '../components/Stats.jsx'
import About from '../components/About.jsx'
import Products from '../components/Products.jsx'
import Solutions from '../components/Solutions.jsx'
import VideoSection from '../components/VideoSection.jsx'
import Contact from '../components/Contact.jsx'

export default function Home() {
  useEffect(() => {
    document.title = 'SHENYING Việt Nam | Giải pháp xử lý nước toàn diện'
  }, [])
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Products />
      <Solutions />
      <VideoSection />
      <Contact />
    </>
  )
}
