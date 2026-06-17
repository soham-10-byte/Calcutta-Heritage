import { useEffect, useState } from 'react'

const galleryItems = [
  { src: '/img/about.jpg', caption: 'Victoria Memorial', tilt: 'tilt-left' },
  { src: '/img/vintage1.jpg', caption: 'Howrah Bridge at Dusk', tilt: 'tilt-right' },
  { src: '/img/vintage2.jpg', caption: 'Tram Lines, College Street', tilt: 'tilt-left' },
  { src: '/img/vintage3.jpg', caption: 'Kumartuli Artisans', tilt: 'tilt-right' },
  { src: '/img/vintage4.jpg', caption: 'Durga Puja Lights', tilt: 'tilt-left' },
  { src: '/img/cta-bg.jpg', caption: 'Boat Ride on the Hooghly', tilt: 'tilt-right' },
  { src: '/img/tour-heritage.jpg', caption: 'Colonial Heritage Walk', tilt: 'tilt-left' },
  { src: '/img/exp-food.jpg', caption: 'Street Food Safari', tilt: 'tilt-right' },
  { src: '/img/exp-river.jpg', caption: 'Sunset River Cruise', tilt: 'tilt-left' },
]

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    document.body.style.overflow = lightbox ? 'hidden' : 'auto'
    return () => { document.body.style.overflow = 'auto' }
  }, [lightbox])

  return (
    <main>
      {/* Hero */}
      <section
        className="about-page-hero d-flex align-items-center justify-content-center text-center"
        style={{ backgroundImage: "url('/img/vintage1.jpg')", paddingTop: '80px' }}
      >
        <div className="about-hero-overlay" />
        <div className="about-hero-vignette" />
        <div className="about-hero-content position-relative">
          <h1 className="fade-in-up">Kolkata Through Timeless Frames</h1>
          <p className="fade-in-up delay-1">
            A journey through sepia tones and fading sunlight — moments that capture the heart of The City of Joy.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="gallery-section py-5">
        <div className="container text-center mb-5">
          <h2 className="vintage-title">Our Photo Gallery</h2>
          <p className="vintage-intro">Click any image to view it in full — each frame tells a story of Kolkata's timeless soul.</p>
        </div>
        <div className="container">
          <div className="gallery-grid">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className={`gallery-item ${item.tilt}`}
                data-caption={item.caption}
                onClick={() => setLightbox(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setLightbox(item)}
              >
                <img src={item.src} alt={item.caption} loading="lazy" />
                <div className="caption">{item.caption}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" onClick={(e) => e.target === e.currentTarget && setLightbox(null)}>
          <button className="close-lightbox" onClick={() => setLightbox(null)} aria-label="Close lightbox">&times;</button>
          <img className="lightbox-img" src={lightbox.src} alt={lightbox.caption} />
          <div className="lightbox-caption">{lightbox.caption}</div>
          <div className="lightbox-overlay" />
        </div>
      )}
    </main>
  )
}
