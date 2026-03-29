const skillGroups = [
  {
    title: 'Programming Languages',
    chips: ['Java', 'Kotlin', 'Swift', 'Dart'],
  },
  {
    title: 'Android',
    chips: [
      'XML Layouts (ConstraintLayout)', 'Jetpack Compose', 'ViewModel', 'LiveData',
      'DataBinding', 'ViewBinding', 'Navigation', 'WorkManager', 'Paging 3', 'Hilt',
      'Room', 'DataStore', 'Media3', 'Glide', 'Coil', 'Retrofit', 'OkHttp', 'Gson',
      'Moshi', 'KotlinX Serialization', 'RxJava', 'RxKotlin', 'Coroutines & Flow',
      'Koin', 'SharedPreferences', 'CameraX', 'Fused Location Provider', 'ML Kit',
      'ARCore', 'App Links', 'IPC (AIDL, Binder)',
    ],
  },
  {
    title: 'iOS',
    chips: [
      'UIKit (Auto Layout)', 'Storyboard', 'XIB', 'SwiftUI', 'SwiftUI Property Wrappers',
      'UINavigationController', 'TabBarController', 'NavigationStack', 'URLSession',
      'Alamofire', 'Codable', 'JSONDecoder', 'GCD', 'Combine', 'async/await',
      'CoreData', 'SwiftData', 'UserDefaults', 'Keychain', 'AVFoundation',
      'CoreLocation', 'MapKit', 'Vision', 'VisionKit', 'ARKit', 'Universal Links', 'EventKit',
    ],
  },
  {
    title: 'Flutter',
    chips: [
      'Material Widgets', 'Cupertino Widgets', 'GoRouter', 'CachedNetworkImage',
      'http', 'Dio', 'json_serializable', 'Dart Async (async/await)', 'Future',
      'Stream', 'Isolates', 'BLoC', 'Provider', 'GetX', 'Riverpod', 'Hive', 'Isar',
      'SharedPreferences', 'SecureStorage', 'Flutter Camera', 'Google Maps Flutter',
      'Platform Channels',
    ],
  },
  {
    title: 'Architecture & Engineering Practices',
    chips: [
      'MVVM', 'MVI', 'Clean Architecture', 'Modularization (Multi-Module)',
      'Offline-First Systems', 'Performance Optimization', 'Security Best Practices',
      'Material Design', 'Human Interface Guidelines', 'Code Review', 'Technical Mentorship',
    ],
  },
  {
    title: 'APIs & Services',
    chips: [
      'REST APIs', 'GraphQL', 'Firebase Authentication', 'Firestore',
      'Firebase Realtime Database', 'FCM', 'Firebase Analytics', 'Firebase Crashlytics',
      'Google Maps Platform', 'Places API', 'Geocoding API', 'Directions API',
      'Distance Matrix API', 'YouTube Data API v3', 'YouTube IFrame Player API',
    ],
  },
  {
    title: 'Real-time Communication',
    chips: ['WebSockets', 'Socket.IO', 'MQTT'],
  },
  {
    title: 'Payments',
    chips: [
      'Stripe', 'Razorpay', 'Google Play Billing',
      'StoreKit (Apple In-App Purchases)', 'Apple Pay', 'Google Pay',
    ],
  },
  {
    title: 'Testing',
    chips: ['JUnit', 'Robolectric', 'XCTest', 'Flutter Test', 'Espresso', 'XCUITest', 'Mockito', 'MockK'],
  },
  {
    title: 'Version Control & CI/CD',
    chips: ['Git', 'GitHub', 'Fastlane', 'GitHub Actions'],
  },
]

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-label">Skills</div>
      <h2 className="section-title">My Tech Stack</h2>
      <p className="section-sub">6 years across Android, iOS, Flutter and beyond.</p>
      <div className="skills-grid">
        {skillGroups.map((group, i) => (
          <div className="skill-group fade-up" key={i}>
            <div className="skill-group-title">{group.title}</div>
            <div className="skill-chips">
              {group.chips.map((chip, j) => (
                <span className="skill-chip" key={j}>{chip}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
