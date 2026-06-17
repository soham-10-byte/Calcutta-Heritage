import { useEffect, useState } from 'react'

const tourOptions = [
  'Old Kolkata Heritage Walk',
  'Durga Puja Special Tour',
  'Hooghly River Sunset Cruise',
  'Food & Culture Trail',
  'Tram Heritage Ride',
]

export default function Booking() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    tour: '',
    date: '',
    guests: 1,
    requests: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => { window.scrollTo(0, 0) }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main>
      <section className="heritage-booking">
        <div className="container">
          <div className="booking-head text-center mb-5">
            <h2 className="booking-title">Plan Your Journey With Us</h2>
            <p className="booking-subtitle">
              Book a heritage walk, cultural experience, or curated tour —
              crafted with the soul of Kolkata.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              {submitted ? (
                <div className="booking-form-card text-center" style={{ padding: '3rem' }}>
                  <i className="fas fa-check-circle" style={{ fontSize: '4rem', color: 'var(--muted-gold)', marginBottom: '1.5rem', display: 'block' }} />
                  <h3 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--burnt-brown)', marginBottom: '1rem' }}>
                    Booking Confirmed!
                  </h3>
                  <p style={{ color: 'var(--charcoal-ink)', fontSize: '1.05rem', marginBottom: '0.5rem' }}>
                    Thank you, <strong>{form.name}</strong>! Your journey to Kolkata is being crafted.
                  </p>
                  <p style={{ color: 'var(--charcoal-ink)', fontSize: '0.95rem', fontStyle: 'italic', marginBottom: '2rem' }}>
                    We'll reach out to you at <strong>{form.email}</strong> within 24 hours to confirm details.
                  </p>
                  <button
                    className="heritage-btn"
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', tour: '', date: '', guests: 1, requests: '' }) }}
                  >
                    Book Another Tour
                  </button>
                </div>
              ) : (
                <form className="booking-form-card shadow-lg" onSubmit={handleSubmit}>
                  <div className="row g-3">

                    {/* Name */}
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="booking-name">Full Name</label>
                      <input
                        id="booking-name"
                        type="text"
                        name="name"
                        className="heritage-input"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Email */}
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="booking-email">Email Address</label>
                      <input
                        id="booking-email"
                        type="email"
                        name="email"
                        className="heritage-input"
                        placeholder="example@gmail.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Phone */}
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="booking-phone">Phone Number</label>
                      <input
                        id="booking-phone"
                        type="tel"
                        name="phone"
                        className="heritage-input"
                        placeholder="+91 XXXXX XXXXX"
                        value={form.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Tour */}
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="booking-tour">Select Experience</label>
                      <select
                        id="booking-tour"
                        name="tour"
                        className="heritage-input"
                        value={form.tour}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>Select a Tour</option>
                        {tourOptions.map((t, i) => (
                          <option key={i} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    {/* Date */}
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="booking-date">Preferred Date</label>
                      <input
                        id="booking-date"
                        type="date"
                        name="date"
                        className="heritage-input"
                        value={form.date}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Guests */}
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="booking-guests">Number of Guests</label>
                      <input
                        id="booking-guests"
                        type="number"
                        name="guests"
                        className="heritage-input"
                        min="1"
                        max="50"
                        value={form.guests}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Message */}
                    <div className="col-12">
                      <label className="form-label" htmlFor="booking-requests">Special Requests</label>
                      <textarea
                        id="booking-requests"
                        name="requests"
                        className="heritage-input"
                        rows="4"
                        placeholder="Tell us if you have any special requirements..."
                        value={form.requests}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Submit */}
                    <div className="col-12 text-center mt-3">
                      <button type="submit" className="heritage-btn">Confirm Booking</button>
                    </div>

                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
