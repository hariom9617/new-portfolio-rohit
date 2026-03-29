const GPLAY = (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="22" shapeRendering="geometricPrecision" textRendering="geometricPrecision" imageRendering="optimizeQuality" fillRule="evenodd" clipRule="evenodd" viewBox="0 0 466 511.98">
    <path fill="#EA4335" fillRule="nonzero" d="M199.9 237.8l-198.5 232.37c7.22,24.57 30.16,41.81 55.8,41.81 11.16,0 20.93,-2.79 29.3,-8.37l0 0 244.16 -139.46 -130.76 -126.35z"/>
    <path fill="#FBBC04" fillRule="nonzero" d="M433.91 205.1l0 0 -104.65 -60 -111.61 110.22 113.01 108.83 104.64 -58.6c18.14,-9.77 30.7,-29.3 30.7,-50.23 -1.4,-20.93 -13.95,-40.46 -32.09,-50.22z"/>
    <path fill="#34A853" fillRule="nonzero" d="M199.42 273.45l129.85 -128.35 -241.37 -136.73c-8.37,-5.58 -19.54,-8.37 -30.7,-8.37 -26.5,0 -50.22,18.14 -55.8,41.86 0,0 0,0 0,0l198.02 231.59z"/>
    <path fill="#4285F4" fillRule="nonzero" d="M1.39 41.86c-1.39,4.18 -1.39,9.77 -1.39,15.34l0 397.64c0,5.57 0,9.76 1.4,15.34l216.27 -214.86 -216.28 -213.46z"/>
  </svg>
)

const APPLE = (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 333334 332780" shapeRendering="geometricPrecision" textRendering="geometricPrecision" imageRendering="optimizeQuality" fillRule="evenodd" clipRule="evenodd">
    <rect width="333334" height="332780" rx="67387" ry="67387" fill="#fff"/>
    <path fill="#0D96F6" d="M67387 0h198559c37063 0 67387 30324 67387 67387v198005c0 37063-30324 67387-67387 67387H67387C30324 332779 0 302455 0 265392V67387C0 30324 30324 0 67387 0zm192804 188911c8471 0 15339 6868 15339 15339 0 8472-6868 15339-15339 15339h-13707l12369 21361c4186 7375 1601 16748-5774 20934-7376 4186-16748 1600-20933-5775l-21148-36520h-292l-18180-30679h707l-17948-30995 17460-31129 35974 62123h31472zM137016 91830c-4186-7376-1601-16748 5775-20934 7375-4186 16748-1601 20933 5774l3533 6102 3041-5232c4186-7375 13559-9960 20934-5774s9960 13559 5775 20933l-12043 20650 35 60-9218 15688-34881 59815h36634l17798 30678-71907 1-19809 34780c-4186 7375-13559 9960-20933 5774-7375-4186-9961-13558-5774-20934l11175-19619H73143c-8471 0-15339-6868-15339-15340 0-8471 6868-15339 15339-15339h32415l43922-75559-12464-21524z"/>
  </svg>
)

function Stars({ rating }) {
  const full = Math.floor(rating)
  return (
    <div className="star-row">
      <span className="stars">
        {[1, 2, 3, 4, 5].map(i => (
          <span key={i} className={`star${i <= full ? ' filled' : ''}`}>★</span>
        ))}
      </span>
      <span className="star-val">{rating}</span>
    </div>
  )
}

function StoreBtn({ type, label, name }) {
  return (
    <a href="#" className="store-btn">
      <span className="store-btn-icon">{type === 'gplay' ? GPLAY : APPLE}</span>
      <span className="store-btn-text">
        <span className="store-btn-label">{label}</span>
        <span className="store-btn-name">{name}</span>
      </span>
    </a>
  )
}

// Unique top-border accent per domain
const ACCENTS = {
  edtech:      'linear-gradient(90deg,#10b981,#34d399)',
  transport:   'linear-gradient(90deg,#6c63ff,#22d3ee)',
  ngo:         'linear-gradient(90deg,#22d3ee,#0ea5e9)',
  iot:         'linear-gradient(90deg,#fbbf24,#f97316)',
  b2b:         'linear-gradient(90deg,#ef4444,#f97316)',
  lifestyle:   'linear-gradient(90deg,#a855f7,#ec4899)',
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-label">Projects</div>
      <h2 className="section-title">Apps I've Shipped</h2>
      <p className="section-sub">Real products. Real users. Real impact.</p>
      <div className="projects-grid">

        {/* All Rounder BSS */}
        <div className="project-card fade-up" style={{ borderColor: 'rgba(16,185,129,.15)' }}>
          <div className="project-card-accent" style={{ '--accent': ACCENTS.edtech, position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: ACCENTS.edtech }} />
          <div className="project-icon" style={{ background: 'rgba(16,185,129,.1)' }}>📚</div>
          <div className="project-platforms">
            <span className="platform-chip chip-android">Android</span>
          </div>
          <div className="project-domain">Ed-Tech</div>
          <div className="project-name">All Rounder BSS</div>
          <p className="project-desc">Complete exam prep platform for JNVST, AISSEE, RMS &amp; CHS with NCERT Class 6–12 coverage, mock tests, video lectures, e-books and All India Weekly Test Series.</p>
          <Stars rating={4.6} />
          <div className="project-metrics">
            <span className="metric">📦 500K+ Downloads</span>
            <span className="metric">💬 7,580+ Reviews</span>
          </div>
          <div className="store-section">
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" />
            </div>
          </div>
        </div>

        {/* Care•e•On */}
        <div className="project-card fade-up" style={{ borderColor: 'rgba(108,99,255,.15)' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: ACCENTS.transport }} />
          <div className="project-icon" style={{ background: 'rgba(108,99,255,.1)' }}>🚗</div>
          <div className="project-platforms">
            <span className="platform-chip chip-android">Android</span>
            <span className="platform-chip chip-ios">iOS</span>
          </div>
          <div className="project-domain">Transportation</div>
          <div className="project-name">Care•e•On</div>
          <p className="project-desc">Full ride-hailing platform with real-time GPS tracking, live chat between rider and driver, and accurate ETA updates — built natively for both Android and iOS.</p>
          <div className="project-metrics">
            <span className="metric">⚡ 30% Faster Delivery</span>
            <span className="metric">💬 Sub-second Chat</span>
            <span className="metric">✅ Zero Data Loss</span>
          </div>
          <div className="store-section">
            <div className="store-app-label">🧑 Rider App</div>
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" />
              <StoreBtn type="apple" label="Download on" name="App Store" />
            </div>
            <div className="store-app-label" style={{ marginTop: '10px' }}>🚙 Driver App</div>
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" />
              <StoreBtn type="apple" label="Download on" name="App Store" />
            </div>
          </div>
        </div>

        {/* International Care Ministries */}
        <div className="project-card fade-up" style={{ borderColor: 'rgba(34,211,238,.12)' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: ACCENTS.ngo }} />
          <div className="project-icon" style={{ background: 'rgba(34,211,238,.08)' }}>🌍</div>
          <div className="project-platforms">
            <span className="platform-chip chip-android">Android</span>
          </div>
          <div className="project-domain">NGO · Offline-First</div>
          <div className="project-name">International Care Ministries</div>
          <p className="project-desc">Field data collection app for Philippines NGO workers across 12 role-based access roles — works fully offline and auto-syncs when internet is restored.</p>
          <div className="project-metrics">
            <span className="metric">🔗 125+ APIs</span>
            <span className="metric">🗄 20-Table Room DB</span>
            <span className="metric">🔐 12 RBAC Roles</span>
          </div>
          <div className="store-section">
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" />
            </div>
          </div>
        </div>

        {/* Smart Home App */}
        <div className="project-card fade-up" style={{ borderColor: 'rgba(251,191,36,.12)' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: ACCENTS.iot }} />
          <div className="project-icon" style={{ background: 'rgba(251,191,36,.08)' }}>🏠</div>
          <div className="project-platforms">
            <span className="platform-chip chip-iot">IoT</span>
            <span className="platform-chip chip-android">Android</span>
          </div>
          <div className="project-domain">IoT · Home Automation</div>
          <div className="project-name">Smart Home App</div>
          <p className="project-desc">Smart home controller for fans, lights and ACs via Bluetooth within 10m and MQTT over Wi-Fi remotely — with Firebase real-time dashboard and offline caching.</p>
          <div className="project-metrics">
            <span className="metric">⚡ &lt;100ms Bluetooth</span>
            <span className="metric">📡 &lt;500ms MQTT Remote</span>
          </div>
          <div className="store-section">
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" />
            </div>
          </div>
        </div>

        {/* RAB */}
        <div className="project-card fade-up" style={{ borderColor: 'rgba(239,68,68,.12)' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: ACCENTS.b2b }} />
          <div className="project-icon" style={{ background: 'rgba(239,68,68,.08)' }}>🔩</div>
          <div className="project-platforms">
            <span className="platform-chip chip-android">Android</span>
          </div>
          <div className="project-domain">B2B · E-Commerce</div>
          <div className="project-name">RAB — Hardware Catalogue</div>
          <p className="project-desc">Digital product catalogue for hardware dealers with AR 3D product visualization, bulk ordering, and server-driven dynamic forms — eliminating app releases for form changes.</p>
          <Stars rating={4.5} />
          <div className="project-metrics">
            <span className="metric">📦 1,000+ Downloads</span>
            <span className="metric">↩ 25–30% Fewer Returns</span>
          </div>
          <div className="store-section">
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" />
            </div>
          </div>
        </div>

        {/* LiebesKlee */}
        <div className="project-card fade-up" style={{ borderColor: 'rgba(168,85,247,.12)' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: ACCENTS.lifestyle }} />
          <div className="project-icon" style={{ background: 'rgba(168,85,247,.08)' }}>⭐</div>
          <div className="project-platforms">
            <span className="platform-chip chip-android">Android</span>
            <span className="platform-chip chip-ios">iOS</span>
          </div>
          <div className="project-domain">Lifestyle · Astrology</div>
          <div className="project-name">LiebesKlee</div>
          <p className="project-desc">Astrological couple analysis app on Android &amp; iOS, refactored for performance — centralized multilingual data, fixed Google Play Billing and reduced duplicate code by 40%.</p>
          <div className="project-metrics">
            <span className="metric">📦 10,000+ Downloads</span>
            <span className="metric">✂ 40% Less Duplicate Code</span>
          </div>
          <div className="store-section">
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" />
              <StoreBtn type="apple" label="Download on" name="App Store" />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
