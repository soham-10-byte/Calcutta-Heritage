import { useEffect, useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { PageHero } from '../components/Sections'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
    window.scrollTo(0, 0)
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const infoCards = [
    {
      icon: 'fa-map-marker-alt',
      title: 'Our Location',
      content: <p>Princep Ghat, Riverfront Road<br />Kolkata, West Bengal</p>,
    },
    {
      icon: 'fa-envelope',
      title: 'Email Us',
      content: <p>connect@calcuttaheritage.com</p>,
    },
    {
      icon: 'fa-phone-alt',
      title: 'Call / WhatsApp',
      content: <p>+91 98765 43210</p>,
    },
  ]

  return (
    <main>
      <PageHero
        title="Get in Touch — We'd Love to Hear From You"
        subtitle="We're always here to guide you through Kolkata's timeless journeys. Reach out, and let the heritage unfold."
      />

      {/* Info Cards */}
      <section className="contact-info-sec py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="contact-info-sec-title">Get in Touch</h2>
            <p className="contact-info-sec-subtitle">
              We're always here to guide you through Kolkata's timeless journeys. Reach out, and let the heritage unfold.
            </p>
          </div>
          <div className="row g-4 justify-content-center">
            {infoCards.map((card, i) => (
              <div key={i} className="col-md-4" data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="contact-info-sec-card">
                  <div className="contact-info-sec-icon">
                    <i className={`fas ${card.icon}`} />
                  </div>
                  <h5>{card.title}</h5>
                  {card.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="contact-form-map-sec py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="contact-form-map-title">Send Us a Message</h2>
            <p className="contact-form-map-sub">
              We're here to help you plan the perfect heritage experience. Feel free to reach out — we reply within a few hours.
            </p>
          </div>
          <div className="row g-4">
            {/* Form */}
            <div className="col-lg-6">
              <div className="contact-form-card">
                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                    <i className="fas fa-check-circle" style={{ fontSize: '3rem', color: 'var(--muted-gold)', marginBottom: '1rem', display: 'block' }} />
                    <h4 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--burnt-brown)' }}>Message Sent!</h4>
                    <p style={{ color: 'var(--charcoal-ink)', marginTop: '0.5rem' }}>We'll get back to you within a few hours.</p>
                    <button className="contact-submit-btn" style={{ marginTop: '1.5rem' }} onClick={() => setSubmitted(false)}>Send Another</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label" htmlFor="contact-name">Your Name</label>
                      <input id="contact-name" type="text" name="name" className="contact-input" placeholder="Enter your name" value={form.name} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                      <label className="form-label" htmlFor="contact-email">Email Address</label>
                      <input id="contact-email" type="email" name="email" className="contact-input" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                      <label className="form-label" htmlFor="contact-message">Message</label>
                      <textarea id="contact-message" name="message" rows="5" className="contact-input" placeholder="Write your message here" value={form.message} onChange={handleChange} required />
                    </div>
                    <button type="submit" className="contact-submit-btn">Send Message</button>
                  </form>
                )}
              </div>
            </div>

            {/* Map */}
            <div className="col-lg-6">
              <div className="contact-map-card">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.464997811888!2d88.3375!3d22.5463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02771660e0025f%3A0x5de89e4f39d7b0ea!2sPrinsep%20Ghat!5e0!3m2!1sen!2sin!4v1706000000000"
                  title="Prinsep Ghat Kolkata"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
