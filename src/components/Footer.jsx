const IconLinkedIn = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

const IconGitHub = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
)

const IconEmail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

const IconDownload = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
)

export default function Footer() {
  return (
    <footer>
      <div className="footer-left">
        <div className="footer-logo">RY.</div>
        <div className="footer-copy">© 2026 Rohit Yadav · Senior Mobile Application Developer · Indore, India</div>
      </div>
      <div className="footer-right">
        <div className="footer-social">
          <a href="https://linkedin.com/in/rohityadavsolutions" target="_blank" rel="noreferrer" className="footer-social-btn social-linkedin" aria-label="LinkedIn">
            <IconLinkedIn />
          </a>
          <a href="https://github.com/rohityadavsolutions" target="_blank" rel="noreferrer" className="footer-social-btn social-github" aria-label="GitHub">
            <IconGitHub />
          </a>
          <a href="mailto:rohityadavsolutions@gmail.com" className="footer-social-btn social-email" aria-label="Email">
            <IconEmail />
          </a>
        </div>
        <a href="#" className="footer-resume">
          <IconDownload /> Download CV
        </a>
      </div>
    </footer>
  )
}
