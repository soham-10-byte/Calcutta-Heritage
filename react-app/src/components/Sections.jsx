import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'

// Reusable sections used across pages
export function PageHero({ title, subtitle, bg = '/img/vintage2.jpg' }) {
  return (
    <section
      className="about-page-hero d-flex align-items-center justify-content-center text-center"
      style={{ backgroundImage: `url('${bg}')`, paddingTop: '80px' }}
    >
      <div className="about-hero-overlay" />
      <div className="about-hero-vignette" />
      <div className="about-hero-content position-relative">
        <h1 className="fade-in-up">{title}</h1>
        <p className="fade-in-up delay-1">{subtitle}</p>
      </div>
    </section>
  )
}

export function FeaturedEvent() {
  return (
    <section className="featured-event-section" style={{ backgroundImage: "url('/img/vintage3.jpg')" }}>
      <div className="featured-event-overlay" />
      <div className="container">
        <div className="event-box" data-aos="fade-up">
          <span className="event-date-badge">October 2025</span>
          <h2 className="event-title">Durga Puja — The Soul of Kolkata</h2>
          <p className="event-description">
            Step into Kolkata's most spectacular celebration.<br />
            Experience dazzling pandals, traditional rituals, cultural performances,<br />
            and the unique warmth that makes Durga Puja unforgettable.
          </p>
          <Link to="/booking" className="btn event-btn">Book Early</Link>
        </div>
      </div>
    </section>
  )
}

export function GallerySection() {
  const items = [
    { src: '/img/about.jpg', caption: 'Victoria Memorial', tilt: 'tilt-left' },
    { src: '/img/vintage1.jpg', caption: 'Howrah Bridge at Dusk', tilt: 'tilt-right' },
    { src: '/img/vintage2.jpg', caption: 'Tram Lines, College Street', tilt: 'tilt-left' },
    { src: '/img/vintage3.jpg', caption: 'Kumartuli Artisans', tilt: 'tilt-right' },
    { src: '/img/vintage4.jpg', caption: 'Durga Puja Lights', tilt: 'tilt-left' },
    { src: '/img/cta-bg.jpg', caption: 'Boat Ride on the Hooghly', tilt: 'tilt-right' },
  ]

  const openLightbox = (e, src, caption) => {
    document.getElementById('lb-img').src = src
    document.getElementById('lb-caption').textContent = caption
    document.getElementById('lightbox-overlay').classList.remove('d-none')
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    document.getElementById('lightbox-overlay').classList.add('d-none')
    document.body.style.overflow = 'auto'
  }

  return (
    <>
      <section className="gallery-section py-5">
        <div className="container text-center mb-5">
          <h2 className="vintage-title">Kolkata Through Timeless Frames</h2>
          <p className="vintage-intro">
            A journey through sepia tones and fading sunlight — moments that capture the heart of The City of Joy.
          </p>
        </div>
        <div className="container">
          <div className="gallery-grid">
            {items.map((item, i) => (
              <div
                key={i}
                className={`gallery-item ${item.tilt}`}
                data-caption={item.caption}
                onClick={(e) => openLightbox(e, item.src, item.caption)}
              >
                <img src={item.src} alt={item.caption} />
                <div className="caption">{item.caption}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <div id="lightbox-overlay" className="lightbox d-none" onClick={(e) => { if (e.target === e.currentTarget) closeLightbox() }}>
        <button className="close-lightbox" onClick={closeLightbox}>&times;</button>
        <img id="lb-img" className="lightbox-img" src="" alt="" />
        <div id="lb-caption" className="lightbox-caption" />
        <div className="lightbox-overlay" />
      </div>
    </>
  )
}

export function VoicesSection() {
  const guests = [
    [
      { img: '/img/vintage1.jpg', quote: '"Every lane of Kolkata whispers poetry. The trams, the tea, the people — unforgettable."', name: 'Emily Carter', country: 'United Kingdom' },
      { img: '/img/vintage2.jpg', quote: '"The soul of this city lies in its people — every face tells a story."', name: 'Rafael Costa', country: 'Brazil' },
      { img: '/img/vintage3.jpg', quote: '"The evenings by the Ganga felt magical — as if the city itself was breathing."', name: 'Akira Tanaka', country: 'Japan' },
    ],
    [
      { img: '/img/vintage4.jpg', quote: '"Kolkata\'s warmth is unmatched. It\'s a city that greets you with stories and smiles."', name: 'Marco De Luca', country: 'Italy' },
      { img: '/img/about.jpg', quote: '"I felt like I was walking through living history — a rare and beautiful experience."', name: 'Claire Dubois', country: 'France' },
      { img: '/img/cta-bg.jpg', quote: '"From Howrah Bridge to the Hooghly breeze — Kolkata feels timeless."', name: 'Anna Müller', country: 'Germany' },
    ],
    [
      { img: '/img/exp-river.jpg', quote: '"A city where time stands still and every conversation feels like home."', name: 'Sophia Nguyen', country: 'Vietnam' },
      { img: '/img/tour-heritage.jpg', quote: '"I discovered calm in Kolkata\'s chaos — it\'s pure magic."', name: 'Lucas Romero', country: 'Spain' },
      { img: '/img/exp-food.jpg', quote: '"Every sunrise here felt like a painting — full of hope and color."', name: 'Olivia Smith', country: 'USA' },
    ],
  ]

  return (
    <section className="memory-fade-section py-5">
      <div className="container text-center mb-5">
        <h2 className="vintage-title">Voices of Our Guests</h2>
        <p className="vintage-intro">
          Stories that linger like the scent of rain on old paper — every guest, a verse in Kolkata's poem.
        </p>
      </div>
      <div className="container memory-fade-wrapper">
        {guests.map((slot, si) => (
          <div key={si} className="memory-slot">
            {slot.map((g, gi) => (
              <div key={gi} className={`memory-card fade-sequence ${gi > 0 ? `delay-${gi}` : ''}`}>
                <img src={g.img} alt={g.name} />
                <div className="memory-content">
                  <p>{g.quote}</p>
                  <h5>{g.name}</h5>
                  <span>{g.country}</span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export function WhyChooseUs() {
  const cards = [
    { icon: 'fa-route', title: 'Authentic Local Tours', desc: 'Guided by locals who know Kolkata beyond maps — its stories, hidden lanes, and heritage.' },
    { icon: 'fa-landmark', title: 'Heritage-Driven', desc: "Every tour is rooted in culture, history, and experiences that preserve Kolkata's soul." },
    { icon: 'fa-handshake-angle', title: 'Personalized Experience', desc: "Small groups, personal attention, and journeys crafted to suit each traveler's pace." },
    { icon: 'fa-users', title: 'Community Focused', desc: "We support local artists, guides, and communities to keep Kolkata's culture thriving." },
  ]

  return (
    <section className="why-choose-section py-5">
      <div className="container text-center mb-5">
        <h2 className="why-choose-title">Why Choose Us</h2>
        <p className="why-choose-intro">
          We craft journeys that help travelers feel the real Kolkata — its warmth, culture, and timeless charm.
          With us, you don't just visit the city. You experience it.
        </p>
      </div>
      <div className="container">
        <div className="row g-4">
          {cards.map((c, i) => (
            <div key={i} className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={i * 100}>
              <div className="choose-card">
                <i className={`fa-solid ${c.icon} choose-icon`} />
                <h5>{c.title}</h5>
                <p>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HeritageCTA() {
  return (
    <section className="heritage-cta-section d-flex align-items-center justify-content-center text-center">
      <div className="cta-overlay" />
      <div className="cta-content" data-aos="fade-up">
        <h2 className="cta-heading">Your Kolkata Story Awaits</h2>
        <p className="cta-subtext">
          Watch the sun fade over the Hooghly, feel the hum of the trams, and live the poetry of the city that never forgets.
          Let us craft your perfect journey through heritage and heart.
        </p>
        <Link to="/booking" className="heritage-btn">Start Your Journey</Link>
      </div>
    </section>
  )
}
