import { useState, useEffect, useCallback } from 'react'

const slides = [
  {
    image: 'https://www.leavittcranes.com/images/default-source/home-page-slider/butti-slider-material-basket.png?sfvrsn=9e0e3747_1',
    title: 'In Stock and Available- BUTTI 626R Material Basket',
    description: 'The BUTTI 626R Material Basket offers a 2,204 lb load capacity, 112 lb tare weight, and a total full load weight of 2,317 lb. Designed with fork pockets and anchor points for secure handling.',
    category: 'Parts',
    link: '/parts/by-brand/butti-attachments',
  },
  {
    image: 'https://www.leavittcranes.com/images/default-source/home-page-slider/jekko-spx312-slider-homepage.jpg?sfvrsn=ebe60040_1',
    title: 'SPX312 Available at a Special Rate',
    description: 'The Jekko SPX 312 is available for purchase, combining a max load of 1200kg, a max height of 10.7m, a max radius of 9.6m, and 60 meters of wired rope\u2014priced at $132,000 CAD or lease for $2,465 CAD/month.',
    category: 'Used Equipment',
    link: '/used-equipment/email-us',
  },
  {
    image: 'https://www.leavittcranes.com/images/default-source/home-page-slider/smartlift-sl608hle-homepage.jpg?sfvrsn=8f962d54_1',
    title: 'One Unit Left - SL608HLE RT',
    description: 'Only one unit left! The SmartLift SL 608HLE RT offers a max lift capacity of 1340 lbs., 11 ft. max height, 13-inch upper height, and 2120 lbs. curb weight. Available for $64,900 CAD ($44,900 USD) or lease for $1,263 CAD/month ($873 USD/month).',
    category: 'Used Equipment',
    link: '/used-equipment/email-us',
  },
  {
    image: 'https://www.leavittcranes.com/images/default-source/home-page-slider/cranes-homepage-slider-february-2025.png?sfvrsn=192697b0_1',
    title: 'Jekko SPX328 On Special',
    description: 'The Jekko SPX 328 is now available for purchase at $149,900 CAD or lease for $2,799 CAD/month. Offering a max load of 2800kg, max height of 12.8m, max radius of 10.4m, with 60 meters of wired rope and lithium-powered efficiency.',
    category: 'New Equipment',
    link: '/rentals/rental-requests',
  },
  {
    image: 'https://www.leavittcranes.com/images/default-source/home-page-slider/butti-slider.jpg?sfvrsn=a20bdaef_1',
    title: 'BUTTI ATTACHMENTS',
    description: 'We carry a variety of Butti Attachments from buckets and man baskets, to self dumping bins and crane forks. Designed to handle the most demanding applications, Butti attachments make transporting materials or workers safe and easy.',
    category: 'Parts',
    link: '/new-equipment/by-brand/butti-crane-attachments',
  },
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <div className="hero-carousel">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`carousel-slide ${i === current ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="carousel-caption">
            <h3><a href={slide.link}>{slide.title}</a></h3>
            <p className="caption-desc">{slide.description}</p>
            <p className="caption-meta">
              <span>{slide.category}</span>
              <a href="tel:1-844-662-7263" className="phone">1-844-662-7263</a>
            </p>
          </div>
        </div>
      ))}
      <button className="carousel-control prev" onClick={prev} aria-label="Previous slide">&#8249;</button>
      <button className="carousel-control next" onClick={next} aria-label="Next slide">&#8250;</button>
      <div className="carousel-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
