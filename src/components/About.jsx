import bccsaCert from '../assets/images/bccsa-cor-certification29a08fbbdce5f5e2a1f1f67e.png'
import scraCert from '../assets/images/sc-amp-ra-certification.png'

const assistItems = [
  'Choosing the Right Crane for the Job',
  'Estimating and Planning',
  'Mobilization and Demobilization',
  'Operator Orientation',
  'Safety Training Certification',
]

const programItems = [
  'Leasing & Financing',
  'Rental Purchase Options',
  'Preventative Crane Maintenance',
  'Scheduled & Periodic Inspections',
  'Private Onsite & Online Training',
]

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <p className="section-tag">About Leavitt Cranes</p>
            <h2 className="section-title">Your Trusted Crane Partner</h2>
            <p className="about-text">
              Leavitt Cranes is a dedicated crane company providing flat top, hammerhead, and luffing
              jib tower cranes, self-erect and mini crawler crane sales, rentals, service, parts,
              and training across North America.
            </p>
            <p className="about-text">
              Our team of crane specialists assist you with all aspects of the project — from estimating
              and planning to mobilization, operator safety training, technical support, and demobilization.
            </p>
            <div className="cert-badges">
              <img src={bccsaCert} alt="BC COR Certification" />
              <img src={scraCert} alt="SC&RA Certification" />
            </div>
          </div>
          <div className="about-lists">
            <div className="about-list-card">
              <h3>We Assist You With</h3>
              <ul>
                {assistItems.map((item) => (
                  <li key={item}>
                    <svg viewBox="0 0 20 20" fill="currentColor" className="check-icon">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="about-list-card">
              <h3>Programs We Offer</h3>
              <ul>
                {programItems.map((item) => (
                  <li key={item}>
                    <svg viewBox="0 0 20 20" fill="currentColor" className="check-icon">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
