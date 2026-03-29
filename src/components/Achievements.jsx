import { useEffect, useRef, useState } from 'react'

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
      <span className="ach-icon">{icon}</span>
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
        <AchCard icon="📦" targetNum={500} suffix="K+" title="Downloads" sub="All Rounder BSS" />
        <AchCard icon="⚡" targetNum={80} suffix="%" title="Faster Deploys" sub="CI/CD Automation" />
        <AchCard icon="🚀" targetNum={30} suffix="%" title="Faster Features" sub="MVVM Architecture" />
        <AchCard icon="🐛" targetNum={35} suffix="%" title="Bug Reduction" sub="Team Leadership" />
      </div>
      <div className="ach-bottom-grid">
        <div className="specialty-card fade-up">
          <span className="specialty-icon">🔌</span>
          <div>
            <div className="specialty-title">Real-Time Systems</div>
            <div className="specialty-sub">Socket.IO • MQTT • GPS</div>
          </div>
        </div>
        <div className="specialty-card fade-up">
          <span className="specialty-icon">📴</span>
          <div>
            <div className="specialty-title">Offline-First</div>
            <div className="specialty-sub">Room • WorkManager</div>
          </div>
        </div>
        <div className="specialty-card fade-up">
          <span className="specialty-icon">🏗</span>
          <div>
            <div className="specialty-title">Mobile Architecture</div>
            <div className="specialty-sub">MVVM • MVI • Modular</div>
          </div>
        </div>
        <div className="specialty-card fade-up">
          <span className="specialty-icon">👥</span>
          <div>
            <div className="specialty-title">Team Leadership</div>
            <div className="specialty-sub">Mentor • Code Review</div>
          </div>
        </div>
      </div>
    </section>
  )
}
