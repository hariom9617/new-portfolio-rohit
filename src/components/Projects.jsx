const GPLAY = (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 512 512">
    <path fill="#4CAF50" d="M48 59l265 197L48 453a28 28 0 01-8-20V79a28 28 0 018-20z"/>
    <path fill="#F44336" d="M392 222l-79 58L48 83l7-5 293 165 44-21z"/>
    <path fill="#FFC107" d="M464 256c0 18-10 34-26 43l-46 27-86-70 86-70 46 27c16 9 26 25 26 43z"/>
    <path fill="#2196F3" d="M313 280L48 453l7 5 293-165 44 21-79-58-10 24z"/>
  </svg>
)

const APPLE = (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="20" viewBox="0 0 814 1000">
    <path fill="#fff" d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-37.3-146.6-99.5C168.3 740.6 106 637.4 106 534.1 106 337.8 233.9 228 354.2 228c61.6 0 113 40.8 150.8 40.8 36.3 0 94.9-43.2 165.9-43.2 26.2 0 96.7 2.6 148.1 39.3zm-20.2-220.3c31.4-37.6 53.2-90 53.2-142.4 0-7.7-.6-15.5-1.9-22.6-50.7 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 84.9-55.1 139 0 8.3 1.3 16.6 1.9 19.2 3.2.6 8.3 1.3 13.6 1.3 45.4 0 102.5-30.4 135.4-70.3z"/>
  </svg>
)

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

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-label">Projects</div>
      <h2 className="section-title">Apps I've Shipped</h2>
      <p className="section-sub">Real products. Real users. Real impact.</p>
      <div className="projects-grid">

        {/* All Rounder BSS */}
        <div className="project-card fade-up">
          <div className="project-icon" style={{ background: 'rgba(61,220,132,.08)' }}>📚</div>
          <div className="project-platforms">
            <span className="platform-chip chip-android">Android</span>
          </div>
          <div className="project-domain">Ed-Tech</div>
          <div className="project-name">All Rounder BSS</div>
          <p className="project-desc">Complete exam prep platform for JNVST, AISSEE, RMS &amp; CHS with NCERT Class 6–12 coverage, mock tests, video lectures, e-books and All India Weekly Test Series.</p>
          <div className="project-metrics">
            <span className="metric">500K+ Downloads</span>
            <span className="metric">4.6★ Rating</span>
            <span className="metric">7,580+ Reviews</span>
          </div>
          <div className="store-section">
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" />
            </div>
          </div>
        </div>

        {/* Care•e•On */}
        <div className="project-card fade-up">
          <div className="project-icon" style={{ background: 'rgba(108,99,255,.1)' }}>🚗</div>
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
        <div className="project-card fade-up">
          <div className="project-icon" style={{ background: 'rgba(34,211,238,.08)' }}>🌍</div>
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
        <div className="project-card fade-up">
          <div className="project-icon" style={{ background: 'rgba(251,191,36,.08)' }}>🏠</div>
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
        <div className="project-card fade-up">
          <div className="project-icon" style={{ background: 'rgba(239,68,68,.08)' }}>🔩</div>
          <div className="project-platforms">
            <span className="platform-chip chip-android">Android</span>
          </div>
          <div className="project-domain">B2B · E-Commerce</div>
          <div className="project-name">RAB — Hardware Catalogue</div>
          <p className="project-desc">Digital product catalogue for hardware dealers with AR 3D product visualization, bulk ordering, and server-driven dynamic forms — eliminating app releases for form changes.</p>
          <div className="project-metrics">
            <span className="metric">1,000+ Downloads</span>
            <span className="metric">4.5★ Rating</span>
            <span className="metric">25–30% Fewer Returns</span>
          </div>
          <div className="store-section">
            <div className="store-row">
              <StoreBtn type="gplay" label="Get it on" name="Google Play" />
            </div>
          </div>
        </div>

        {/* LiebesKlee */}
        <div className="project-card fade-up">
          <div className="project-icon" style={{ background: 'rgba(168,85,247,.08)' }}>⭐</div>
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
              <StoreBtn type="gplay" label="Get it on" name="Google Play" />
              <StoreBtn type="apple" label="Download on" name="App Store" />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
