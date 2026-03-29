import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Achievements from './components/Achievements'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import CaseStudy from './components/CaseStudy'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    // Scroll animations via IntersectionObserver
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80)
          obs.unobserve(e.target)
        }
      })
    }, { threshold: 0.08 })

    document.querySelectorAll('.fade-up').forEach(el => obs.observe(el))

    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    // Active nav highlight on scroll
    const secs = document.querySelectorAll('section[id]')
    const navAs = document.querySelectorAll('.nav-links a')

    const handleScroll = () => {
      let cur = ''
      secs.forEach(s => { if (window.scrollY >= s.offsetTop - 100) cur = s.id })
      navAs.forEach(a => {
        if (a.getAttribute('href') === '#' + cur) {
          a.classList.add('active')
        } else {
          a.classList.remove('active')
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      <Achievements />
      <Experience />
      <Skills />
      <Projects />
      <CaseStudy />
      <Contact />
      <Footer />
    </>
  )
}
