import gplayIcon from '../assets/google-play-store-icon (1).svg'
import appleIcon from '../assets/apple-black-logo-svgrepo-com.svg'

const GPLAY = <img src={gplayIcon} alt="Google Play" style={{ width: '20px', height: '20px' }} />
const APPLE = <img src={appleIcon} alt="App Store" style={{ width: '20px', height: '20px', filter: 'invert(1)' }} />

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

function StoreBtn({ type, label, name, href }) {
  return (
    <a href={href || '#'} target="_blank" rel="noreferrer" className="store-btn">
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
          {/* <div className="project-icon" style={{ background: 'rgba(16,185,129,.1)' }}>📚</div> */}
          <div className="project-platforms">
            <span className="platform-chip chip-android">Android</span>
          </div>
          <div className="project-domain">Ed-Tech</div>
          <div className="project-name">All Rounder BSS</div>
          <p className="project-desc">Complete exam prep platform for JNVST, AISSEE, RMS &amp; CHS with NCERT Class 6–12 coverage, mock tests, video lectures, e-books and All India Weekly Test Series.</p>
          <Stars rating={4.6} />
          <div className="project-metrics">
            <span className="metric">500K+ Downloads</span>
            <span className="metric">7,580+ Reviews</span>
          </div>
          <div className="store-section">
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" href="https://play.google.com/store/apps/details?id=com.allrounderbss.allrounderbss_navodaya&pcampaignid=web_share" />
            </div>
          </div>
        </div>

        {/* Care•e•On */}
        <div className="project-card fade-up" style={{ borderColor: 'rgba(108,99,255,.15)' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: ACCENTS.transport }} />
          {/* <div className="project-icon" style={{ background: 'rgba(108,99,255,.1)' }}>🚗</div> */}
          <div className="project-platforms">
            <span className="platform-chip chip-android">Android</span>
            <span className="platform-chip chip-ios">iOS</span>
          </div>
          <div className="project-domain">Transportation</div>
          <div className="project-name">Care•e•On</div>
          <p className="project-desc">Full ride-hailing platform with real-time GPS tracking, live chat between rider and driver, and accurate ETA updates — built natively for both Android and iOS.</p>
          <div className="project-metrics">
            <span className="metric">30% Faster Delivery</span>
            <span className="metric">Sub-second Chat</span>
            <span className="metric">Zero Data Loss</span>
          </div>
          <div className="store-section">
            <div className="store-app-label">Rider App</div>
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" href="https://play.google.com/store/apps/details?id=com.timothy.pax.rider&pcampaignid=web_share" />
              <StoreBtn type="apple" label="Download on the" name="App Store" href="https://apps.apple.com/us/app/care-e-on-rider/id6738891942" />
            </div>
            <div className="store-app-label" style={{ marginTop: '10px' }}>Driver App</div>
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" href="https://play.google.com/store/apps/details?id=com.timothy.pax.driver&pcampaignid=web_share" />
              <StoreBtn type="apple" label="Download on the" name="App Store" href="https://apps.apple.com/us/app/care-e-on-driver/id6738925323" />
            </div>
          </div>
        </div>

        {/* International Care Ministries */}
        <div className="project-card fade-up" style={{ borderColor: 'rgba(34,211,238,.12)' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: ACCENTS.ngo }} />
          {/* <div className="project-icon" style={{ background: 'rgba(34,211,238,.08)' }}>🌍</div> */}
          <div className="project-platforms">
            <span className="platform-chip chip-android">Android</span>
          </div>
          <div className="project-domain">NGO · Offline-First</div>
          <div className="project-name">International Care Ministries</div>
          <p className="project-desc">Field data collection app for Philippines NGO workers across 12 role-based access roles — works fully offline and auto-syncs when internet is restored.</p>
          <div className="project-metrics">
            <span className="metric">125+ APIs</span>
            <span className="metric">20-Table Room DB</span>
            <span className="metric">12 RBAC Roles</span>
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
          {/* <div className="project-icon" style={{ background: 'rgba(251,191,36,.08)' }}>🏠</div> */}
          <div className="project-platforms">
            <span className="platform-chip chip-iot">IoT</span>
            <span className="platform-chip chip-android">Android</span>
          </div>
          <div className="project-domain">IoT · Home Automation</div>
          <div className="project-name">Smart Home App</div>
          <p className="project-desc">Smart home controller for fans, lights and ACs via Bluetooth within 10m and MQTT over Wi-Fi remotely — with Firebase real-time dashboard and offline caching.</p>
          <div className="project-metrics">
            <span className="metric">&lt;100ms Bluetooth</span>
            <span className="metric">&lt;500ms MQTT Remote</span>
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
          {/* <div className="project-icon" style={{ background: 'rgba(239,68,68,.08)' }}>🔩</div> */}
          <div className="project-platforms">
            <span className="platform-chip chip-android">Android</span>
          </div>
          <div className="project-domain">B2B · E-Commerce</div>
          <div className="project-name">RAB — Hardware Catalogue</div>
          <p className="project-desc">Digital product catalogue for hardware dealers with AR 3D product visualization, bulk ordering, and server-driven dynamic forms — eliminating app releases for form changes.</p>
          <Stars rating={4.5} />
          <div className="project-metrics">
            <span className="metric">1,000+ Downloads</span>
            <span className="metric">25–30% Fewer Returns</span>
          </div>
          <div className="store-section">
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" href="https://play.google.com/store/apps/details?id=com.headunite.rabapp&pcampaignid=web_share" />
            </div>
          </div>
        </div>

        {/* LiebesKlee */}
        <div className="project-card fade-up" style={{ borderColor: 'rgba(168,85,247,.12)' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: ACCENTS.lifestyle }} />
          {/* <div className="project-icon" style={{ background: 'rgba(168,85,247,.08)' }}>⭐</div> */}
          <div className="project-platforms">
            <span className="platform-chip chip-android">Android</span>
            <span className="platform-chip chip-ios">iOS</span>
          </div>
          <div className="project-domain">Lifestyle · Astrology</div>
          <div className="project-name">LiebesKlee</div>
          <p className="project-desc">Astrological couple analysis app on Android &amp; iOS, refactored for performance — centralized multilingual data, fixed Google Play Billing and reduced duplicate code by 40%.</p>
          <div className="project-metrics">
            <span className="metric">10,000+ Downloads</span>
            <span className="metric">40% Less Duplicate Code</span>
          </div>
          <div className="store-section">
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" href="https://play.google.com/store/apps/details?id=com.starjourney.astrocompair&pcampaignid=web_share" />
              <StoreBtn type="apple" label="Download on the" name="App Store" href="https://apps.apple.com/us/app/liebesklee-synastry/id1504455407" />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
