import careersImg from '../assets/images/careers.jpg'
import consignmentImg from '../assets/images/1.jpg'
import requestPricingImg from '../assets/images/request-pricing.jpg'

const cards = [
  {
    image: careersImg,
    alt: 'Leavitt Cranes Careers',
    label: 'Careers',
    href: 'https://www.leavittig.com/careers/',
  },
  {
    image: consignmentImg,
    alt: 'Crane Consignment',
    label: 'Consignment',
    href: '/used-equipment/crane-consignment',
  },
  {
    image: requestPricingImg,
    alt: 'Leavitt Cranes Request Pricing',
    label: 'Email Us Your Request',
    href: '/about-us/email-us-your-request',
  },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {cards.map((card) => (
        <a key={card.label} href={card.href} className="sidebar-card">
          <div className="card-image-wrap">
            <img src={card.image} alt={card.alt} />
          </div>
          <div className="card-label">
            <p>{card.label}</p>
          </div>
        </a>
      ))}
    </aside>
  )
}
