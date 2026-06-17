import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { FeaturedEvent, GallerySection, VoicesSection, HeritageCTA } from '../components/Sections'

export default function Home() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
    window.scrollTo(0, 0)

    // Parallax hover on experience cards
    const cards = document.querySelectorAll('.experience-card')
    const handlers = []
    cards.forEach(card => {
      const img = card.querySelector('.parallax-img')
      if (!img) return
      const onMove = (e) => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const moveX = (x - rect.width / 2) / 20
        const moveY = (y - rect.height / 2) / 20
        img.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`
      }
      const onLeave = () => { img.style.transform = 'scale(1.1) translate(0, 0)' }
      card.addEventListener('mousemove', onMove)
      card.addEventListener('mouseleave', onLeave)
      handlers.push({ card, onMove, onLeave })
    })

    return () => {
      handlers.forEach(({ card, onMove, onLeave }) => {
        card.removeEventListener('mousemove', onMove)
        card.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  const experiences = [
    { img: '/img/tour-heritage.jpg', title: 'Colonial Heritage Walk', desc: 'Walk the cobbled paths of old Calcutta — a journey through time and tales of the Raj.', cta: 'Explore' },
    { img: '/img/exp-food.jpg', title: 'The Street Food Safari', desc: 'Discover Kolkata through its flavors — spicy rolls, sweet rosogollas, and soulful tea.', cta: 'Taste Now' },
    { img: '/img/exp-river.jpg', title: 'Sunset River Cruise', desc: 'Glide across the Hooghly as golden hues paint the skyline in timeless beauty.', cta: 'Sail Away' },
  ]

  return (
    <main>
      {/* Hero */}
      <section className="vintage-hero d-flex align-items-center justify-content-center text-center">
        <div className="hero-slideshow">
          <div className="slide slide1" />
          <div className="slide slide2" />
          <div className="slide slide3" />
          <div className="slide slide4" />
        </div>
        <div className="hero-overlay" />
        <div className="vignette" />
        <div className="hero-content position-relative">
          <h1 className="fade-in-up">Step Into the Timeless Charm of Kolkata</h1>
          <p className="fade-in-up delay-1">Where every street tells a story — and every dawn feels like poetry on old paper.</p>
          <Link to="/booking" className="vintage-btn fade-in-up delay-2">Begin Your Journey</Link>
        </div>
      </section>

      {/* Why Kolkata */}
      <section className="why-kolkata-section py-5">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-lg-6 p-0">
              <div className="why-img-wrapper" data-aos="fade-right">
                <img src="/img/about.jpg" alt="Vintage Kolkata" className="img-fluid w-100" />
                <div className="why-img-overlay" />
              </div>
            </div>
            <div className="col-lg-6 px-5 py-5" data-aos="fade-left">
              <div className="why-content">
                <h2 className="vintage-title mb-3">Why Kolkata?</h2>
                <p className="vintage-intro mb-4">
                  Kolkata — The City of Joy, where time slows down, trams still whisper stories, and every corner breathes poetry.
                  It's not just a city; it's a mood — a collage of old-world grace, spiritual energy, and everyday warmth.
                  Here, the past doesn't fade — it lives on through art, conversation, and the rhythm of daily life.
                </p>
                <div className="why-highlights">
                  {[
                    { title: 'Colonial Heritage', desc: <>Stroll through the streets where history still lingers — from the grand <strong>Victoria Memorial</strong> to the rustic lanes of <strong>North Kolkata</strong>.</> },
                    { title: 'Culture, Literature & Creativity', desc: 'Kolkata has always been an intellectual and artistic capital — from Tagore to Ray and thriving festivals.' },
                    { title: 'People, Tea & Timeless Conversations', desc: 'Share a cup of cha with locals — conversations here are warm, witty, and welcoming.' },
                    { title: 'The Soul of the City', desc: 'At dusk, the Hooghly softens the city; Kolkata becomes a feeling you take with you.' },
                  ].map((h, i) => (
                    <div key={i} className="highlight mb-4">
                      <h5>{h.title}</h5>
                      <p>{h.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Event */}
      <FeaturedEvent />

      {/* Experiences */}
      <section className="experiences-section py-5">
        <div className="container text-center mb-5">
          <h2 className="vintage-title">Experiences That Define Kolkata</h2>
          <p className="vintage-intro">Explore the stories, flavors, and emotions that shape this timeless city. Every experience is a chapter in Kolkata's living diary.</p>
        </div>
        <div className="container-fluid">
          <div className="row g-4">
            {experiences.map((exp, i) => (
              <div key={i} className="col-lg-4 col-md-6">
                <div className="experience-card" data-aos="zoom-in" data-aos-delay={i * 100}>
                  <div className="parallax-wrapper">
                    <img src={exp.img} alt={exp.title} className="img-fluid parallax-img" />
                  </div>
                  <div className="overlay">
                    <div className="overlay-content">
                      <h5>{exp.title}</h5>
                      <p>{exp.desc}</p>
                      <Link to="/booking" className="btn vintage-btn-sm mt-2">{exp.cta}</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <GallerySection />

      {/* CTA */}
      <HeritageCTA />

      {/* Voices */}
      <VoicesSection />
    </main>
  )
}
