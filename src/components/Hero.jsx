import { useState, useEffect, useCallback, useRef } from 'react'

const slides = [
  {
    image: 'https://www.leavittcranes.com/images/default-source/home-page-slider/jekko-spx312-slider-homepage.jpg?sfvrsn=ebe60040_1',
    title: 'SPX312 Available at a Special Rate',
    subtitle: 'Max load 1200kg | Max height 10.7m | 60m wired rope',
    cta: 'Get a Quote',
    link: '/used-equipment/email-us',
  },
  {
    image: 'https://www.leavittcranes.com/images/default-source/home-page-slider/cranes-homepage-slider-february-2025.png?sfvrsn=192697b0_1',
    title: 'Jekko SPX328 On Special',
    subtitle: 'Starting at $149,900 CAD or lease for $2,799/month',
    cta: 'Learn More',
    link: '/rentals/rental-requests',
  },
  {
    image: 'https://www.leavittcranes.com/images/default-source/home-page-slider/butti-slider.jpg?sfvrsn=a20bdaef_1',
    title: 'BUTTI Attachments',
    subtitle: 'Buckets, man baskets, crane forks and custom solutions',
    cta: 'View Products',
    link: '/new-equipment/by-brand/butti-crane-attachments',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const hasTransitioned = useRef(false)

  const next = useCallback(() => {
    hasTransitioned.current = true
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 7000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="hero">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`hero-slide ${i === current ? 'active' : ''} ${i === 0 && !hasTransitioned.current ? 'no-transition' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-tag">Crane Sales & Service Since 2015</p>
        <h1 className="hero-title">{slides[current].title}</h1>
        <p className="hero-subtitle">{slides[current].subtitle}</p>
        <div className="hero-buttons">
          <a href={slides[current].link} className="btn btn-primary">{slides[current].cta}</a>
          <a href="tel:1-844-662-7263" className="btn btn-outline">Call 1-844-662-7263</a>
        </div>
      </div>
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
