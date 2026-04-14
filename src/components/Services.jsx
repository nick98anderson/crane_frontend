const services = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="8" y="20" width="32" height="24" rx="2" />
        <path d="M16 20V12a8 8 0 0116 0v8" />
        <circle cx="24" cy="32" r="3" />
        <path d="M24 35v4" />
      </svg>
    ),
    title: 'New Cranes',
    description: 'Tower cranes, self-erecting, mini crawlers, and more from industry-leading brands.',
    href: '/new-equipment',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 38h36M10 38V18l14-8 14 8v20" />
        <rect x="18" y="26" width="12" height="12" />
        <path d="M24 26v-6" />
      </svg>
    ),
    title: 'Used Cranes',
    description: 'Quality pre-owned cranes, accessories, and attachments at competitive prices.',
    href: '/used-equipment',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="24" cy="24" r="18" />
        <path d="M24 12v12l8 8" />
      </svg>
    ),
    title: 'Rentals',
    description: 'Flexible rental programs with full setup, support, and takedown services.',
    href: '/rentals',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M8 8h12v12H8zM28 8h12v12H28zM8 28h12v12H8zM28 28h12v12H28z" />
      </svg>
    ),
    title: 'Parts',
    description: 'Genuine OEM parts and Butti attachments to keep your equipment running.',
    href: '/parts',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 6l-6 6 6 6M30 6l6 6-6 6" />
        <path d="M6 30a18 18 0 0036 0" />
        <circle cx="24" cy="36" r="3" />
      </svg>
    ),
    title: 'Service',
    description: 'Factory-trained technicians for inspections, maintenance, and repairs.',
    href: '/service',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 42V22l12-12 12 12v20H12z" />
        <path d="M20 42V30h8v12" />
        <path d="M6 24l18-18 18 18" />
      </svg>
    ),
    title: 'Training',
    description: 'Certified operator training programs — in-class, online, and blended options.',
    href: '/training',
  },
]

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <p className="section-tag">What We Do</p>
          <h2 className="section-title">Complete Crane Solutions</h2>
          <p className="section-subtitle">
            From sales and rentals to service and training — everything you need under one roof.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, i) => (
            <a
              key={service.title}
              href={service.href}
              className="service-card"
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="service-arrow">&rarr;</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
