import { useEffect, useRef, useState } from 'react'
import downloadIcon from '../assets/download-square-icon.svg'
import clockIcon from '../assets/clock-icon.svg'
import rocketIcon from '../assets/rocket-launch-line-icon.svg'
import decreaseIcon from '../assets/decrease-down-loss-icon.svg'
import realtimeIcon from '../assets/real-time-icon.svg'
import cellPhoneIcon from '../assets/cell-phone-icon.svg'
import businessTeamIcon from '../assets/business-team-icon.svg'
import projectManagerIcon from '../assets/project-manager-icon.svg'

function useCountUp(target, duration = 1600) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1)
          const ease = 1 - Math.pow(1 - progress, 3)
          setCount(Math.round(ease * target))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [target, duration])

  return [count, ref]
}

function AchCard({ icon, targetNum, suffix, title, sub }) {
  const [count, ref] = useCountUp(targetNum)
  return (
    <div className="achievement-card fade-up" ref={ref}>
      <span className="ach-icon"><img src={icon} alt={title} style={{ width: '1.8rem', height: '1.8rem', filter: 'invert(1)' }} /></span>
      <div className="ach-number">{count}{suffix}</div>
      <div className="ach-title">{title}</div>
      <div className="ach-sub">{sub}</div>
    </div>
  )
}

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="ach-top-grid">
        <AchCard icon={downloadIcon} targetNum={500} suffix="K+" title="Downloads" sub="All Rounder BSS" />
        <AchCard icon={rocketIcon} targetNum={80} suffix="%" title="Faster Deploys" sub="CI/CD Automation" />
        <AchCard icon={clockIcon} targetNum={30} suffix="%" title="Faster Features" sub="MVVM Architecture" />
        <AchCard icon={decreaseIcon} targetNum={35} suffix="%" title="Bug Reduction" sub="Team Leadership" />
      </div>
      <div className="ach-bottom-grid">
        <div className="achievement-card fade-up">
          <span className="ach-icon"><img src={realtimeIcon} alt="Real-Time Systems" style={{ width: '1.8rem', height: '1.8rem', filter: 'invert(1)' }} /></span>
          <div className="ach-title">Real-Time Systems</div>
          <div className="ach-sub">Socket.IO • MQTT • GPS</div>
        </div>
        <div className="achievement-card fade-up">
          <span className="ach-icon"><img src={projectManagerIcon} alt="Offline-First" style={{ width: '1.8rem', height: '1.8rem', filter: 'invert(1)' }} /></span>
          <div className="ach-title">Offline-First</div>
          <div className="ach-sub">Room • WorkManager</div>
        </div>
        <div className="achievement-card fade-up">
          <span className="ach-icon"><img src={cellPhoneIcon} alt="Mobile Architecture" style={{ width: '1.8rem', height: '1.8rem', filter: 'invert(1)' }} /></span>
          <div className="ach-title">Mobile Architecture</div>
          <div className="ach-sub">MVVM • MVI • Modular • Clean Architecture • Use Case • Repository • Domain</div>
        </div>
        <div className="achievement-card fade-up">
          <span className="ach-icon"><img src={businessTeamIcon} alt="Team Leadership" style={{ width: '1.8rem', height: '1.8rem', filter: 'invert(1)' }} /></span>
          <div className="ach-title">Team Leadership</div>
          <div className="ach-sub">Mentor • Code Review</div>
        </div>
      </div>
    </section>
  )
}
