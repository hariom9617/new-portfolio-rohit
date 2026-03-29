import { useState } from 'react'

const ChevronIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

function ExpCard({ company, role, duration, bullets, techChips, avatarLetter, avatarStyle, isPulse }) {
  const [shownCount, setShownCount] = useState(0)
  const extras = bullets.slice(1)
  const allShown = shownCount === extras.length

  const handleReadMore = () => {
    if (allShown) setShownCount(0)
    else setShownCount(c => c + 1)
  }

  return (
    <div className="exp-card fade-up">
      <div className="exp-top">
        <div className="exp-top-left">
          <div className="exp-avatar" style={avatarStyle}>{avatarLetter}</div>
          <div>
            <div className="exp-company">{company}</div>
            <div className="exp-role-tag">{role}</div>
          </div>
        </div>
        <div className="exp-duration">{duration}</div>
      </div>
      <ul className="exp-bullets">
        <li>{bullets[0]}</li>
        {extras.map((bullet, i) => (
          <li key={i} className={`exp-extra${i < shownCount ? ' shown' : ''}`}>{bullet}</li>
        ))}
      </ul>
      {extras.length > 0 && (
        <button
          className={`read-more-btn${allShown ? ' all-shown' : ''}`}
          onClick={handleReadMore}
        >
          {allShown ? 'Show Less ' : 'Read More '}
          <span className="btn-chevron"><ChevronIcon /></span>
        </button>
      )}
      <div className="exp-tech-chips">
        {techChips.map((chip, i) => (
          <span className="exp-tech-chip" key={i}>{chip}</span>
        ))}
      </div>
    </div>
  )
}

const experiences = [
  {
    company: 'Arbutus Infotech Private Limited',
    role: 'Senior Mobile Application Developer',
    duration: 'March 2023 – Present · 3 yrs 1 mo',
    avatarLetter: 'A',
    avatarStyle: { background: 'linear-gradient(135deg,#6c63ff,#8b7fff)' },
    isPulse: true,
    techChips: ['Kotlin', 'Jetpack Compose', 'Swift', 'SwiftUI', 'Socket.IO', 'Room', 'WorkManager', 'GitHub Actions', 'Fastlane', 'MVVM', 'Clean Architecture'],
    bullets: [
      'Accelerated feature delivery by 30% across Care•e•On\'s Rider & Driver apps by architecting a modular MVVM Clean Architecture (SOLID) on Android (Kotlin/Jetpack Compose) and iOS (Swift/SwiftUI), designing a 3-layer Data–Domain–Presentation structure that maximized code reusability, scalability, and testability across both native platforms.',
      'Engineered an offline-first architecture for ICM (International Care Ministries, Philippines) by integrating 125+ APIs with a 20-table Room database and WorkManager-powered background sync, enabling field employees across 12 Role-Based Access Control (RBAC) roles to collect data without internet and automatically sync when connectivity was restored.',
      'Implemented real-time driver location tracking for Care•e•On across Android (Foreground Service, Fused Location Provider) and iOS (CoreLocation, ObservableObject), streaming live GPS updates every 10 seconds or 50 meters via Socket.IO and delivering accurate ETA and distance updates to riders across all active ride states — with Google Directions API throttled to 2-minute intervals for optimal performance.',
      'Built real-time chat between Riders and Drivers for Care•e•On using Socket.IO with bi-directional event handling and Room database for local message storage, ensuring zero message loss and sub-second response time across all active rides — automatically syncing undelivered messages when network connectivity was restored.',
      'Mentored and led a cross-functional mobile team of 3 developers, conducting rigorous code reviews and enforcing coding best practices that reduced bug reports by 35% and improved code maintainability across all active projects.',
      'Orchestrated end-to-end SDLC and release pipeline across 5 environments (DEV, QA, UAT, STAGING, PROD) using Asana to plan sprints, prioritize tasks, and give clients real-time visibility into project progress — managing Git branching strategies for version control and ensuring zero critical production incidents while delivering every release on time with client roadmaps.',
      'Automated CI/CD pipelines for Google Play Console and App Store Connect using GitHub Actions and Fastlane, reducing deployment time by 80% (from 30 minutes to 5 minutes) and increasing release frequency from bi-monthly to weekly — improving code reliability by 40% through automated unit testing and static code analysis.',
    ],
  },
  {
    company: 'Vedansh Technovision Private Limited',
    role: 'Android and Flutter Developer',
    duration: 'September 2021 – February 2023 · 1 yr 6 mos',
    avatarLetter: 'V',
    avatarStyle: { background: 'linear-gradient(135deg,#10b981,#34d399)' },
    isPulse: false,
    techChips: ['Kotlin', 'XML', 'Flutter', 'YouTube API', 'Room', 'Google Play Billing', 'MethodChannel', 'EventChannel'],
    bullets: [
      'Bootstrapped All Rounder BSS, an educational technology (ed-tech) platform for JNVST, AISSEE, RMS and CHS entrance exams with complete NCERT Class 6–12 coverage on Android Native (Kotlin/XML), integrating YouTube Data API v3 and YouTube IFrame Player API for live and recorded video lectures, mock tests, E-Books, PDF resources, practice MCQs, and All India Weekly Test Series — achieving 500,000+ downloads, 4.6★ rating, and 7,580+ reviews on Google Play.',
      'Refactored LiebesKlee, an astrological couple analysis app on Android (Kotlin/XML), centralizing duplicate code into reusable components, migrating multilingual JSON assets into a centralized Room database, and fixing Google Play Billing logic with queryPurchases() for automatic purchase restoration — reducing duplicate code by 40% across an app with 10,000+ downloads.',
      'Solved the absence of an official Vonage Flutter SDK by architecting custom native modules in Android (Kotlin) and iOS (Swift) using MethodChannel and EventChannel, enabling secure low-latency real-time video calling in a Flutter production app.',
    ],
  },
  {
    company: 'Bluewebspark Technologies Private Limited',
    role: 'Android and Flutter Developer',
    duration: 'October 2019 – April 2021 · 1 yr 7 mos',
    avatarLetter: 'B',
    avatarStyle: { background: 'linear-gradient(135deg,#3b82f6,#60a5fa)' },
    isPulse: false,
    techChips: ['Java', 'XML', 'ARCore', 'SceneView', 'Firebase', 'REST APIs', 'Retrofit', 'OkHttp'],
    bullets: [
      'Single-handedly built RAB, a B2B digital catalogue app for hardware dealers on Android (Java/XML), enabling product browsing, comparison, and bulk order placement for handles, hinges, locks and accessories — achieving 1,000+ downloads and 4.5★ rating on Google Play.',
      'Optimized REST API performance for RAB by collaborating with backend engineers to implement request batching, response caching, and pagination — reducing API response time by 40% and cutting redundant network calls by 60% across the B2B application.',
      'Delivered real-time augmented reality product visualization for RAB using ARCore and SceneView, rendering GLTF/GLB 3D models of handles, hinges, and locks directly in customers\' physical environments — reducing product return rate by 25–30% through immersive pre-purchase interaction.',
      'Designed a server-driven form architecture for RAB using JSON-configured form fields and interactions, enabling dealers to place manual orders through dynamically rendered forms — eliminating app store releases for form structure changes and reducing deployment dependency by 100%.',
      'Integrated Firebase Crashlytics and Firebase Analytics into RAB to monitor crash reports and analyze user engagement patterns — identifying and resolving runtime issues, driving data-driven feature improvements that increased user retention by 20%.',
    ],
  },
  {
    company: 'REOFT Technologies Private Limited',
    role: 'Android Developer',
    duration: 'January 2019 – September 2019 · 9 mos',
    avatarLetter: 'R',
    avatarStyle: { background: 'linear-gradient(135deg,#f97316,#fb923c)' },
    isPulse: false,
    techChips: ['Java', 'MQTT', 'Bluetooth API', 'Firebase Auth', 'Firebase Realtime DB', 'ESP32', 'CloudMQTT'],
    bullets: [
      'Pioneered an IoT-based Home Automation app on Android (Java/XML) integrated with ESP32 DevKit V1 and a 16-channel relay board, enabling dual-mode appliance control (fans, lights, ACs) via Android Bluetooth API within 10 metres and MQTT over Wi-Fi through CloudMQTT broker for remote operation — achieving sub-100ms response locally via Bluetooth and sub-500ms remotely via MQTT.',
      'Established a Bluetooth-based hardware setup flow for ESP32 by transmitting JSON-configured Wi-Fi credentials, Firebase UID, and GPIO pin mappings over Bluetooth — enabling ESP32 to auto-connect to home Wi-Fi, subscribe to the correct MQTT topic, and persist all settings to flash memory so configuration survives power cuts.',
      'Powered secure login and cloud-synced appliance state using Firebase Authentication and Firebase Realtime Database, building a real-time dashboard that displays live ON/OFF status across all family devices — with Room local caching enabling offline Bluetooth control and automatic sync to Firebase when internet was restored.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-label">Experience</div>
      <h2 className="section-title">Where I've Worked</h2>
      <p className="section-sub">From junior dev to leading cross-platform mobile teams.</p>
      <div className="timeline">
        {experiences.map((exp, i) => (
          <div className="timeline-item" key={i}>
            <ExpCard {...exp} />
          </div>
        ))}
      </div>
    </section>
  )
}
