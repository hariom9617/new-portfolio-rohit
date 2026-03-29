export default function Contact() {
  return (
    <section id="contact">
      <div>
        <div className="section-label">Contact</div>
        <h2 className="section-title">Let's Work Together</h2>
        <p className="section-sub" style={{ marginBottom: '30px' }}>
          Open to senior roles, freelance projects, and exciting mobile opportunities.
        </p>
        <div className="contact-info">
          <a href="mailto:rohityadavsolutions@gmail.com" className="contact-link">
            <div className="contact-icon">✉️</div>
            rohityadavsolutions@gmail.com
          </a>
          <a href="tel:+917898680304" className="contact-link">
            <div className="contact-icon">📞</div>
            +91 7898680304
          </a>
          <a href="https://linkedin.com/in/rohityadavsolutions" target="_blank" rel="noreferrer" className="contact-link">
            <div className="contact-icon">💼</div>
            linkedin.com/in/rohityadavsolutions
          </a>
          <a href="https://github.com/rohityadavsolutions" target="_blank" rel="noreferrer" className="contact-link">
            <div className="contact-icon">🐙</div>
            github.com/rohityadavsolutions
          </a>
          <a href="https://rohityadavsolutions.github.io" target="_blank" rel="noreferrer" className="contact-link">
            <div className="contact-icon">🌐</div>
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
          <button className="btn-send">Send Message →</button>
        </div>
      </div>
    </section>
  )
}
