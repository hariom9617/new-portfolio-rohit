import { useState } from 'react'

const IconEmail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

const IconPhone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l1-1.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 15l.19 1.92z"/>
  </svg>
)

const IconLinkedIn = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
)

const IconGitHub = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
)

const IconGlobe = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
)

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | loading | success

  const handleSend = () => {
    setStatus('loading')
    setTimeout(() => setStatus('success'), 1800)
  }

  return (
    <section id="contact">
      <div>
        <div className="section-label">Contact</div>
        <h2 className="section-title">Let's Work Together</h2>
        <div className="contact-availability">
          <span className="contact-avail-dot" />
          Open to Work — Senior Roles &amp; Freelance
        </div>
        <p className="section-sub" style={{ marginBottom: '24px' }}>
          Open to senior roles, freelance projects, and exciting mobile opportunities.
        </p>
        <div className="contact-info">
          <a href="mailto:rohityadavsolutions@gmail.com" className="contact-link contact-link-email">
            <div className="contact-icon"><IconEmail /></div>
            rohityadavsolutions@gmail.com
          </a>
          <a href="tel:+917898680304" className="contact-link contact-link-phone">
            <div className="contact-icon"><IconPhone /></div>
            +91 7898680304
          </a>
          <a href="https://linkedin.com/in/rohityadavsolutions" target="_blank" rel="noreferrer" className="contact-link contact-link-linkedin">
            <div className="contact-icon"><IconLinkedIn /></div>
            linkedin.com/in/rohityadavsolutions
          </a>
          <a href="https://github.com/rohityadavsolutions" target="_blank" rel="noreferrer" className="contact-link contact-link-github">
            <div className="contact-icon"><IconGitHub /></div>
            github.com/rohityadavsolutions
          </a>
          <a href="https://rohityadavsolutions.github.io" target="_blank" rel="noreferrer" className="contact-link contact-link-website">
            <div className="contact-icon"><IconGlobe /></div>
            rohityadavsolutions.github.io
          </a>
        </div>
      </div>
      <div>
        <div className="contact-form">
          <div className="form-group">
            <label className="form-label">Your Name</label>
            <input type="text" className="form-input" placeholder="John Smith" />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-input" placeholder="john@company.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Subject</label>
            <input type="text" className="form-input" placeholder="Hiring · Freelance · Collaboration" />
          </div>
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea className="form-textarea" placeholder="Tell me about the opportunity or project..."></textarea>
          </div>
          <button
            className={`btn-send${status === 'success' ? ' btn-send-success' : ''}`}
            onClick={handleSend}
            disabled={status === 'loading' || status === 'success'}
          >
            {status === 'idle' && 'Send Message →'}
            {status === 'loading' && <><span className="btn-spinner" /> Sending...</>}
            {status === 'success' && '✓ Message Sent!'}
          </button>
        </div>
      </div>
    </section>
  )
}
