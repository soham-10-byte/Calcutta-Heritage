import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { PageHero, WhyChooseUs, HeritageCTA } from '../components/Sections'

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
    window.scrollTo(0, 0)
  }, [])

  const values = [
    { icon: 'fa-feather', title: 'Authenticity', desc: "We bring forward real Kolkata — its people, its alleys, its emotions. Every experience is crafted to remain true to the city's heritage." },
    { icon: 'fa-seedling', title: 'Sustainability', desc: 'We collaborate with local artisans, communities, and guides to ensure our tours support the culture we celebrate.' },
    { icon: 'fa-handshake', title: 'Connection', desc: 'Each journey is designed to help visitors build heartfelt connections — with Kolkata, and with the people who define its warmth.' },
  ]

  return (
    <main>
      <PageHero
        title="Our Story — Rooted in Kolkata's Soul"
        subtitle="From narrow lanes to royal architecture — our journey began with a passion to share Kolkata's timeless charm with the world."
      />

      {/* Our Story */}
      <section className="about-our-story-section py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0" data-aos="fade-right">
              <div className="about-story-img-wrapper">
                <img src="/img/about.jpg" alt="Our Story Kolkata" className="img-fluid about-story-img" />
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <div className="about-story-content">
                <h2 className="about-story-title">Our Story</h2>
                <p className="about-story-intro">
                  Born in the heart of Kolkata, our journey began with a simple dream — to let the world experience the soul of this city, not just see it.
                </p>
                <p className="about-story-text">
                  From the scent of fresh morning chai on College Street to the golden glow of evenings near the Hooghly —
                  we have always believed Kolkata is not a destination, it's an emotion.
                </p>
                <p className="about-story-text">
                  With storytellers, heritage lovers, and local culture experts shaping each experience,
                  we bring forward the city's nostalgia, art, and timeless traditions to travelers around the world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Values */}
      <section className="about-values-section py-5">
        <div className="container text-center mb-5">
          <h2 className="about-values-title">Our Vision & Values</h2>
          <p className="about-values-intro">
            At The Calcutta Heritage, we believe a journey is more than a tour —
            it's a connection to the stories, culture, and soul of a timeless city.
          </p>
        </div>
        <div className="container">
          <div className="row g-4">
            {values.map((v, i) => (
              <div key={i} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="about-value-card">
                  <div className="value-icon-wrapper">
                    <i className={`fa-solid ${v.icon} value-icon`} />
                  </div>
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Started */}
      <section className="about-purpose-section py-5">
        <div className="container">
          <div className="row align-items-center flex-column-reverse flex-lg-row">
            <div className="col-lg-6 mt-4 mt-lg-0" data-aos="fade-right">
              <h2 className="purpose-title">Why We Started</h2>
              <p className="purpose-text">
                The Calcutta Heritage was born from a simple realization —
                Kolkata is one of the world's most soulful cities, yet so much of its charm remains untold.
                We wanted to create a space where travelers could feel the heartbeat of the city, not just see its monuments.
              </p>
              <p className="purpose-text">
                What began as a passion for storytelling soon grew into a mission:
                to preserve Kolkata's culture, support local communities,
                and help visitors experience the city the way we do — warmly, authentically, effortlessly.
              </p>
              <p className="purpose-text">
                We're not a big company. We're a small team of locals with big love for our city — and a dream to share Kolkata with the world.
              </p>
              <a href="#" className="purpose-btn mt-3">Explore Our Journey</a>
            </div>
            <div className="col-lg-6 mb-4 mb-lg-0" data-aos="fade-left">
              <div className="purpose-image-wrapper">
                <img src="/img/vintage2.jpg" alt="Kolkata Heritage" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* CTA */}
      <HeritageCTA />
    </main>
  )
}
