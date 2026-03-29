import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav>
        <a href="#hero" className="nav-logo">RY.</a>
        <ul className="nav-links">
          <li><a href="#experience">Experience</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#casestudy">Case Study</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <a href="#contact" className="btn-hire">Hire Me</a>
        <button className="nav-hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </nav>
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <a href="#experience" onClick={closeMenu}>Experience</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#casestudy" onClick={closeMenu}>Case Study</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
        <a href="#contact" onClick={closeMenu} style={{ color: 'var(--purple2)', fontWeight: 700, borderBottom: 'none' }}>Hire Me →</a>
      </div>
    </>
  )
}
