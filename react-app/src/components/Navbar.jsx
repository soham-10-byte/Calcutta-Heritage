import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [panelOpen, setPanelOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  const isActive = (path) =>
    location.pathname === path ? 'nav-link active' : 'nav-link'

  return (
    <>
      <nav className={`vintage-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="navbar-inner">
            <Link className="vintage-logo" to="/">The Calcutta Heritage</Link>

            {/* Desktop Nav */}
            <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
              <li><Link className={isActive('/')} to="/">Home</Link></li>
              <li><Link className={isActive('/about')} to="/about">About</Link></li>
              <li><Link className={isActive('/tours')} to="/tours">Tours</Link></li>
              <li><Link className={isActive('/gallery')} to="/gallery">Gallery</Link></li>
              <li><Link className={isActive('/contact')} to="/contact">Contact</Link></li>
            </ul>

            {/* Hamburger */}
            <button
              className={`navbar-toggler ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
            >
              <span className="toggler-bar" />
              <span className="toggler-bar" />
              <span className="toggler-bar" />
            </button>
          </div>
        </div>
      </nav>

      {/* Social Bookmark Panel */}
      <div className="right-bookmark-wrapper">
        <div
          className={`right-bookmark-toggle ${panelOpen ? 'active' : ''}`}
          onClick={() => setPanelOpen(!panelOpen)}
          role="button"
          aria-label="Toggle social links"
        >
          <i className="arrow-icon" />
        </div>
        <div className={`right-bookmark-panel ${panelOpen ? 'open' : ''}`}>
          <a href="#" className="rb-item" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
          <a href="#" className="rb-item" aria-label="Instagram"><i className="fab fa-instagram" /></a>
          <a href="#" className="rb-item" aria-label="YouTube"><i className="fab fa-youtube" /></a>
          <a href="#" className="rb-item" aria-label="WhatsApp"><i className="fab fa-whatsapp" /></a>
        </div>
      </div>
    </>
  )
}
