import { useState } from 'react'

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
      { label: 'Attachments', href: '/used-equipment/crane-attachments' },
      { label: 'Generators', href: '/used-equipment/generators' },
      { label: 'Glass Handlers', href: '/used-equipment/glass-handling-equipment' },
      { label: 'Mini Cranes', href: '/used-equipment/used-mini-crawler' },
      { label: 'Mobile Cranes', href: '/used-equipment/mobile-cranes' },
      { label: 'Personnel Material Hoist', href: '/used-equipment/personnel-material-hoist' },
      { label: 'Self Erecting Cranes', href: '/used-equipment/self-erecting-cranes' },
      { label: 'Tower Cranes', href: '/used-equipment/tower-cranes' },
      { label: 'Email Us', href: '/used-equipment/email-us' },
    ],
  },
  {
    label: 'Rental',
    href: '/rentals',
    submenu: [
      { label: 'Why Rent From Us', href: '/rentals/why-rent-from-us' },
      { label: 'Crane Rentals', href: '/rentals/crane-rentals' },
      { label: 'Crane Setup & Take Down', href: '/rentals/crane-setup-and-take-down' },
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
    label: 'Projects',
    href: '/projects-overview',
    submenu: [
      { label: 'Projects with Leavitt', href: '/projects-overview/projects-with-leavitt' },
      { label: 'Romney Wind Centre', href: '/projects-overview/romney-wind-centre' },
      { label: 'West White Rose Project', href: '/projects-overview/west-white-rose-project' },
      { label: 'Harry Jerome Rec Centre', href: '/projects-overview/harry-jerome-rec-centre' },
      { label: 'Patullo Bridge Replacement', href: '/projects-overview/patullo-bridge-replacement' },
      { label: 'Vancouver Public Library Renovation Support', href: '/projects-overview/vancouver-public-library-renovation-support' },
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
      { label: 'Blended Training', href: '/training/blended-training' },
      { label: 'Online Training', href: '/training/online-training' },
      { label: 'Regulations', href: '/training/regulations' },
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
      { label: 'Email Us', href: '/about-us/email-us-your-request' },
    ],
  },
]

export default function MainMenu() {
  const [openMenu, setOpenMenu] = useState(null)

  return (
    <nav className="main-menu">
      <div className="container">
        <ul className="menu-list">
          {menuItems.map((item) => (
            <li
              key={item.label}
              className="menu-item"
              onMouseEnter={() => setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <a href={item.href} className="menu-link">
                {item.label}
              </a>
              {item.submenu && openMenu === item.label && (
                <ul className="submenu">
                  {item.submenu.map((sub) => (
                    <li key={sub.label}>
                      <a href={sub.href}>{sub.label}</a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
