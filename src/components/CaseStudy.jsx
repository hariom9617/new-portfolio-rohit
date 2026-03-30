export default function CaseStudy() {
  return (
    <section id="casestudy">
      <div className="section-label">Case Study</div>
      <h2 className="section-title">Behind the Build</h2>
      <p className="section-sub">Deep dives into how I solve hard engineering problems.</p>
      <div className="case-list">

        {/* Case Study 1 */}
        <div className="case-card fade-up">
          <div className="case-header">
            <div>
              <div className="case-title">Building a Real-Time Ride Platform</div>
              <div className="case-meta">Care•e•On · Android + iOS · March 2023 – Present</div>
            </div>
            <span className="case-tag">Transportation</span>
          </div>

          {/* Key metric callouts */}
          <div className="case-metrics-row">
            <div className="case-metric-box">
              <div className="case-metric-val">80%</div>
              <div className="case-metric-label">Faster Deploys</div>
            </div>
            <div className="case-metric-box">
              <div className="case-metric-val">30%</div>
              <div className="case-metric-label">Faster Features</div>
            </div>
            <div className="case-metric-box">
              <div className="case-metric-val">35%</div>
              <div className="case-metric-label">Fewer Bugs</div>
            </div>
            <div className="case-metric-box">
              <div className="case-metric-val">0</div>
              <div className="case-metric-label">Prod Incidents</div>
            </div>
          </div>

          <div className="case-grid">
            <div>
              <div className="case-section-title">The Problem</div>
              <p className="case-text">Care•e•On needed a production-grade ride-hailing system where riders and drivers could track each other live, chat in real-time, and never lose data — on both Android and iOS.</p>
              <br />
              <div className="case-section-title">Architecture Decision</div>
              <p className="case-text">Chose native development for full platform-level API access. Built MVVM Clean Architecture: Data → Domain → Presentation across Jetpack Compose (Android) and SwiftUI (iOS).</p>
              <br />
              <div className="case-section-title">Challenges &amp; Solutions</div>
              <div className="challenge-item">
                <div className="challenge-title">Live GPS Tracking</div>
                <div className="challenge-desc">Foreground Service + Fused Location Provider (Android) and CoreLocation (iOS). Streamed GPS every 10s or 50m via Socket.IO. Throttled Google Directions API to 2-min intervals.</div>
              </div>
              <div className="challenge-item">
                <div className="challenge-title">Real-Time Chat with Zero Message Loss</div>
                <div className="challenge-desc">Socket.IO bi-directional chat with Room DB. Undelivered messages auto-sync on reconnect — sub-second response time.</div>
              </div>
              <div className="challenge-item">
                <div className="challenge-title">5-Environment Release Pipeline</div>
                <div className="challenge-desc">DEV → QA → UAT → STAGING → PROD via GitHub Actions + Fastlane with zero production incidents.</div>
              </div>
            </div>
            <div>
              <div className="case-section-title">Results</div>
              <div className="result-list">
                <div className="result-item">30% faster feature delivery via modular MVVM</div>
                <div className="result-item">Sub-second chat response time</div>
                <div className="result-item">80% faster deployments (30 min → 5 min)</div>
                <div className="result-item">Zero critical production incidents</div>
                <div className="result-item">35% fewer bug reports after code reviews</div>
                <div className="result-item">Release frequency: bi-monthly → weekly</div>
              </div>
            </div>
          </div>
        </div>

        {/* Case Study 2 */}
        <div className="case-card fade-up">
          <div className="case-header">
            <div>
              <div className="case-title">Offline-First Field App for a 12-Role NGO</div>
              <div className="case-meta">International Care Ministries, Philippines · Android</div>
            </div>
            <span className="case-tag">NGO · Offline-First</span>
          </div>

          {/* Key metric callouts */}
          <div className="case-metrics-row">
            <div className="case-metric-box">
              <div className="case-metric-val">125+</div>
              <div className="case-metric-label">APIs Integrated</div>
            </div>
            <div className="case-metric-box">
              <div className="case-metric-val">12</div>
              <div className="case-metric-label">RBAC Roles</div>
            </div>
            <div className="case-metric-box">
              <div className="case-metric-val">100%</div>
              <div className="case-metric-label">Data Reliability</div>
            </div>
          </div>

          <div className="case-grid">
            <div>
              <div className="case-section-title">The Problem</div>
              <p className="case-text">Field workers in remote Philippines areas needed to collect sensitive data across 12 roles — without internet — and sync reliably when connectivity was restored.</p>
              <br />
              <div className="case-section-title">Challenges &amp; Solutions</div>
              <div className="challenge-item">
                <div className="challenge-title">No Internet in Field Areas</div>
                <div className="challenge-desc">20-table Room database as single source of truth. Data written locally, synced via WorkManager on reconnect.</div>
              </div>
              <div className="challenge-item">
                <div className="challenge-title">12 Different User Roles (RBAC)</div>
                <div className="challenge-desc">Full Role-Based Access Control — each role sees different screens, forms, and data based on permission level.</div>
              </div>
              <div className="challenge-item">
                <div className="challenge-title">125+ API Integrations</div>
                <div className="challenge-desc">Retrofit + OkHttp with Room caching layer — ensuring data integrity across all network conditions.</div>
              </div>
            </div>
            <div>
              <div className="case-section-title">Results</div>
              <div className="result-list">
                <div className="result-item">100% data reliability — no data loss offline</div>
                <div className="result-item">Auto-sync on reconnect — zero manual action</div>
                <div className="result-item">12 RBAC roles fully implemented and tested</div>
                <div className="result-item">125+ APIs integrated with local caching</div>
                <div className="result-item">Works across full 20-table database schema</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
