import heroImg from '../assets/hero.jpg'

export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-glow"></div>
      <div className="hero-glow2"></div>
      <div>
        <h1 className="hero-name">Rohit Yadav</h1>
        <p className="hero-role">Senior Mobile Application Developer</p>
        <p className="hero-years">6+ Years of Experience</p>
        <p className="hero-desc">
          Senior Mobile Application Developer with 6+ years of experience building scalable, production-grade
          Native Android, Native iOS, and Flutter applications, delivering high-impact consumer and enterprise
          solutions across Ed-Tech, Transportation, NGO, IoT, B2B, E-Commerce, and Lifestyle domains on Google
          Play and App Store. Specialized in mobile architecture, real-time communication, offline-first systems,
          and cross-platform development, with a proven track record of leading mobile teams, driving key technical
          decisions, and shipping robust apps across the full SDLC in Agile environments.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">View My Projects →</a>
          <a href="#contact" className="btn-secondary">Get In Touch</a>
        </div>
      </div>
      <div className="hero-visual">
        <img src={heroImg} alt="Android and iOS Development" />
      </div>
    </section>
  )
}
