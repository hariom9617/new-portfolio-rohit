export default function Achievements() {
  return (
    <section id="achievements" style={{ background: 'var(--bg2)' }}>
      <div className="ach-top-grid">
        <div className="achievement-card fade-up">
          <div className="ach-number">500K+</div>
          <div className="ach-title">Downloads</div>
          <div className="ach-sub">All Rounder BSS</div>
        </div>
        <div className="achievement-card fade-up">
          <div className="ach-number">80%</div>
          <div className="ach-title">Faster Deploys</div>
          <div className="ach-sub">CI/CD Automation</div>
        </div>
        <div className="achievement-card fade-up">
          <div className="ach-number">30%</div>
          <div className="ach-title">Faster Features</div>
          <div className="ach-sub">MVVM Architecture</div>
        </div>
        <div className="achievement-card fade-up">
          <div className="ach-number">35%</div>
          <div className="ach-title">Bug Reduction</div>
          <div className="ach-sub">Team Leadership</div>
        </div>
      </div>
      <div className="ach-bottom-grid" style={{ marginTop: '16px' }}>
        <div className="specialty-card fade-up">
          <div className="specialty-title">Real-Time Systems</div>
          <div className="specialty-sub">Socket.IO • MQTT • GPS</div>
        </div>
        <div className="specialty-card fade-up">
          <div className="specialty-title">Offline-First</div>
          <div className="specialty-sub">Room • WorkManager</div>
        </div>
        <div className="specialty-card fade-up">
          <div className="specialty-title">Mobile Architecture</div>
          <div className="specialty-sub">MVVM • MVI • Modular</div>
        </div>
        <div className="specialty-card fade-up">
          <div className="specialty-title">Team Leadership</div>
          <div className="specialty-sub">Mentor • Code Review</div>
        </div>
      </div>
    </section>
  )
}
