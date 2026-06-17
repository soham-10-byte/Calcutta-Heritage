import { useState, useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { PageHero, FeaturedEvent, GallerySection, VoicesSection, WhyChooseUs } from '../components/Sections'

const videos = [
  { src: 'https://www.youtube.com/embed/ScMzIvxBSi4', caption: 'Durga Puja Walkthrough', hidden: false },
  { src: 'https://www.youtube.com/embed/tgbNymZ7vqY', caption: 'Tram Ride Through Old Kolkata', hidden: false },
  { src: 'https://www.youtube.com/embed/oHg5SJYRHA0', caption: 'Hooghly Sunset Cruise', hidden: false },
  { src: 'https://www.youtube.com/embed/FTQbiNvZqaY', caption: 'Princep Ghat Morning Walk', hidden: true },
  { src: 'https://www.youtube.com/embed/aqz-KE-bpKQ', caption: 'College Street Book Market', hidden: true },
  { src: 'https://www.youtube.com/embed/L_jWHffIx5E', caption: 'Kumartuli Clay Artisans', hidden: true },
]

const journeys = [
  { bg: '/img/tour-heritage.jpg', title: 'The Colonial Streets', desc: 'Walk the paths once taken by poets, freedom fighters, and rulers of the British Raj.' },
  { bg: '/img/exp-river.jpg', title: 'The River Life', desc: 'The Hooghly carries centuries of memories — ferries, prayers, sunsets, and melodies.' },
  { bg: '/img/vintage3.jpg', title: 'The Festival Pulse', desc: 'Kolkata becomes magic during Durga Puja, Dev Deepawali, and Holi.' },
  { bg: '/img/exp-food.jpg', title: 'Old Market Stories', desc: 'Lose yourself in the charm of College Street, Kumartuli, and New Market.' },
]

export default function Tours() {
  const [showMore, setShowMore] = useState(false)

  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
    window.scrollTo(0, 0)
  }, [])

  return (
    <main>
      <PageHero
        title="Explore Our Heritage Tours"
        subtitle="From narrow lanes to royal architecture — our journey began with a passion to share Kolkata's timeless charm with the world."
      />

      <WhyChooseUs />

      {/* Memories Videos */}
      <section className="memories-sec py-5">
        <div className="container text-center mb-4">
          <h2 className="memories-sec-title">Memories We've Created</h2>
          <p className="memories-sec-subtitle">
            A collection of festival moments, heritage walks, and joyful journeys we shared with our travelers.
          </p>
        </div>
        <div className="container">
          <div className="memories-grid">
            {videos.map((v, i) => (
              <div key={i} className={`mem-item ${v.hidden ? `mem-hidden ${showMore ? 'show' : ''}` : ''}`}>
                <div className="mem-video tilt-box">
                  <iframe src={v.src} allowFullScreen title={v.caption} />
                </div>
                <h5 className="mem-caption">{v.caption}</h5>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            {!showMore
              ? <button id="memMore" className="memories-btn" onClick={() => setShowMore(true)}>Show More Memories</button>
              : <button id="memLess" className="memories-btn" onClick={() => { setShowMore(false); document.querySelector('.memories-sec')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>Show Less</button>
            }
          </div>
        </div>
      </section>

      <FeaturedEvent />

      <GallerySection />

      {/* Journeys Through Time */}
      <section className="journeys-modern-sec py-5">
        <div className="container text-center mb-5">
          <h2 className="journeys-modern-title">Journeys Through Time</h2>
          <p className="journeys-modern-subtitle">
            Experience Kolkata through stories, emotions, and timeless frames that define the true soul of the city.
          </p>
        </div>
        <div className="container">
          <div className="journeys-modern-grid">
            {journeys.map((j, i) => (
              <div key={i} className="journey-modern-card">
                <div className="journey-modern-img" style={{ backgroundImage: `url('${j.bg}')` }} />
                <h4>{j.title}</h4>
                <p>{j.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VoicesSection />
    </main>
  )
}
