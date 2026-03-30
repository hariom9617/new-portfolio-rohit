import { useState, useEffect, useRef } from 'react'
import heroImg from '../assets/hero.jpg'

const ROLES = [
  'Senior Mobile App Developer',
  'Native Android Developer',
  'Native iOS Developer',
  'Flutter Developer',
  'Mobile Team Lead',
]

const TYPE_SPEED = 70
const DELETE_SPEED = 40
const PAUSE_AFTER_TYPE = 1600
const PAUSE_AFTER_DELETE = 400

export default function Hero() {
  const [displayed, setDisplayed] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [phase, setPhase] = useState('typing') // 'typing' | 'pausing' | 'deleting' | 'waiting'
  const charIdx = useRef(0)

  useEffect(() => {
    const target = ROLES[roleIdx]

    if (phase === 'typing') {
      if (charIdx.current < target.length) {
        const t = setTimeout(() => {
          charIdx.current += 1
          setDisplayed(target.slice(0, charIdx.current))
        }, TYPE_SPEED)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('deleting'), PAUSE_AFTER_TYPE)
        return () => clearTimeout(t)
      }
    }

    if (phase === 'deleting') {
      if (charIdx.current > 0) {
        const t = setTimeout(() => {
          charIdx.current -= 1
          setDisplayed(target.slice(0, charIdx.current))
        }, DELETE_SPEED)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => {
          setRoleIdx(i => (i + 1) % ROLES.length)
          setPhase('typing')
        }, PAUSE_AFTER_DELETE)
        return () => clearTimeout(t)
      }
    }
  }, [phase, displayed, roleIdx])

  return (
    <section id="hero">
      <div className="hero-mesh" />
      <div className="hero-glow" />
      <div className="hero-glow2" />
      <div>
        {/* <div className="hero-badge hero-enter hero-enter-1">
          <span className="badge-dot" />
          Available for Work
        </div> */}
        <h1 className="hero-name hero-enter hero-enter-2">Rohit Yadav</h1>
        <div className="hero-role-wrap hero-enter hero-enter-3">
          <span className="hero-role-text">{displayed}</span>
          <span className="typewriter-cursor" />
        </div>
        <p className="hero-years hero-enter hero-enter-4">6+ Years of Experience</p>
        <p className="hero-desc hero-enter hero-enter-5">
          Senior Mobile Application Developer with 6+ years of experience building scalable,
          production-grade Native Android, Native iOS, and Flutter applications, delivering
          high-impact consumer and enterprise solutions across Ed-Tech, Transportation, NGO,
          IoT, B2B, E-Commerce, and Lifestyle domains on Google Play and App Store. Specialized
          in mobile architecture, real-time communication, offline-first systems, and
          cross-platform development, with a proven track record of leading mobile teams,
          driving key technical decisions, and shipping robust apps across the full SDLC in
          Agile environments.
        </p>
        <div className="hero-buttons hero-enter hero-enter-6" style={{ marginTop: '32px' }}>
          <a href="#projects" className="btn-primary">View My Projects</a>
          <a href="#contact" className="btn-secondary">Get In Touch</a>
        </div>
        {/* <div className="hero-stats hero-enter hero-enter-6">
          <div className="hero-stat">
            <div className="hero-stat-num">6+</div>
            <div className="hero-stat-label">Years Experience</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">500K+</div>
            <div className="hero-stat-label">App Downloads</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">4</div>
            <div className="hero-stat-label">Apps on Stores</div>
          </div>
        </div> */}
      </div>
      <div className="hero-visual">
        <img src={heroImg} alt="Android and iOS Development" />
      </div>
    </section>
  )
}
