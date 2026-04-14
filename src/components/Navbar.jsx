import { useState, useEffect } from 'react'

const menuItems = [
  {
    label: 'New Cranes',
    href: '/new-equipment',
    submenu: [
      { label: 'By Brand', href: '/new-equipment/by-brand' },
      { label: 'By Equipment Type', href: '/new-equipment/by-equipment-type' },
      { label: 'Financing', href: '/new-equipment/crane-financing' },
      { label: 'Request Pricing', href: '/new-equipment/request-pricing' },
    ],
  },
  {
    label: 'Used Cranes',
    href: '/used-equipment',
    submenu: [
      { label: 'Consignment', href: '/used-equipment/crane-consignment' },
      { label: 'Used Cranes', href: '/used-equipment/used-cranes' },
      { label: 'Accessories', href: '/used-equipment/crane-accessories' },
      { label: 'Mini Cranes', href: '/used-equipment/used-mini-crawler' },
      { label: 'Tower Cranes', href: '/used-equipment/tower-cranes' },
      { label: 'Mobile Cranes', href: '/used-equipment/mobile-cranes' },
    ],
  },
  {
    label: 'Rental',
    href: '/rentals',
    submenu: [
      { label: 'Why Rent From Us', href: '/rentals/why-rent-from-us' },
      { label: 'Crane Rentals', href: '/rentals/crane-rentals' },
      { label: 'Rental Requests', href: '/rentals/rental-requests' },
      { label: 'Rental Catalog', href: '/rentals/rental-catalog' },
    ],
  },
  {
    label: 'Parts',
    href: '/parts',
    submenu: [
      { label: 'By Brand', href: '/parts/by-brand' },
      { label: 'Crane Parts', href: '/parts/buy-crane-parts' },
      { label: 'Parts Requests', href: '/parts/parts-requests' },
    ],
  },
  {
    label: 'Service',
    href: '/service',
    submenu: [
      { label: 'Crane Service', href: '/service/crane-service' },
      { label: 'Crane Inspections', href: '/service/crane-inspections' },
      { label: 'Crane Maintenance', href: '/service/crane-maintenance' },
      { label: 'Schedule Service', href: '/service/schedule-service' },
    ],
  },
  {
    label: 'Training',
    href: '/training',
    submenu: [
      { label: 'Train With Leavitt', href: '/training/crane-certification' },
      { label: 'In-Class Training', href: '/training/classes' },
      { label: 'Online Training', href: '/training/online-training' },
      { label: 'Book Training Today', href: '/training/book-training-today' },
    ],
  },
  {
    label: 'About',
    href: '/about-us',
    submenu: [
      { label: 'Our Reputation', href: '/about-us/our-reputation' },
      { label: 'Community Commitment', href: '/about-us/community-commitment' },
      { label: 'Our Branches', href: '/about-us/our-branches' },
      { label: 'Contact Us', href: '/about-us/email-us-your-request' },
    ],
  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="/" className="navbar-logo">
          <span className="logo-text">LEAVITT</span>
          <span className="logo-sub">CRANES</span>
        </a>

        <button
          className={`hamburger ${mobileOpen ? 'active' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>

        <nav className={`navbar-menu ${mobileOpen ? 'open' : ''}`}>
          {menuItems.map((item) => (
            <div
              key={item.label}
              className="nav-dropdown"
              onMouseEnter={() => setOpenDropdown(item.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <a href={item.href} className="nav-link">
                {item.label}
                <svg className="chevron" viewBox="0 0 10 6" fill="none">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </a>
              {item.submenu && (
                <div className={`dropdown ${openDropdown === item.label ? 'show' : ''}`}>
                  {item.submenu.map((sub) => (
                    <a key={sub.label} href={sub.href} className="dropdown-link">
                      {sub.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href="tel:1-844-662-7263" className="nav-phone">
            1-844-662-7263
          </a>
        </nav>
      </div>
    </header>
  )
}
