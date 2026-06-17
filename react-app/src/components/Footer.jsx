import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <>
      <footer className="heritage-footer text-md-start">
        <div className="container py-5">
          <div className="row gy-5 align-items-start">

            {/* Brand & Story */}
            <div className="col-lg-6 col-md-6">
              <span className="footer-logo">The Calcutta Heritage</span>
              <p className="footer-quote">
                More than just a travel service — we are storytellers of the old city,
                where tram bells, book markets, and colonial charm live on.
                Our mission is to make you not just see Kolkata, but <em>feel</em> it.
              </p>
              <p className="footer-mini">
                From the ghats of the Hooghly to the echoes of Howrah Bridge,
                let every step be a memory painted in sepia.
              </p>
            </div>

            {/* Explore Links */}
            <div className="col-lg-2 col-md-6">
              <h5 className="footer-heading">Explore</h5>
              <ul className="footer-links list-unstyled mt-3">
                <li><Link to="/about">About</Link></li>
                <li><Link to="/tours">Tours</Link></li>
                <li><Link to="/gallery">Gallery</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/booking">Book Now</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="col-lg-4 col-md-12">
              <h5 className="footer-heading">Reach Us</h5>
              <ul className="footer-contact-info list-unstyled mt-3">
                <li><i className="fas fa-map-marker-alt" /> 12, Sudder Street, Kolkata – 700016, India</li>
                <li><i className="fas fa-phone-alt" /> +91 98765 43210</li>
                <li><i className="fas fa-envelope" /> info@calcuttaheritage.com</li>
              </ul>
              <div className="social-icons">
                <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
                <a href="#" aria-label="Instagram"><i className="fab fa-instagram" /></a>
                <a href="#" aria-label="Twitter"><i className="fab fa-twitter" /></a>
                <a href="#" aria-label="YouTube"><i className="fab fa-youtube" /></a>
              </div>
            </div>

          </div>
        </div>

        <div className="footer-bottom">
          <p className="mb-0">&copy; 2025 The Calcutta Heritage — Crafted with timeless love for the City of Joy.</p>
        </div>
      </footer>

      {/* Back to Top */}
      <button
        className={`back-to-top-btn ${showTop ? 'show' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <i className="fas fa-arrow-up" />
      </button>
    </>
  )
}
