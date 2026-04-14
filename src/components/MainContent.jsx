import Sidebar from './Sidebar'
import bccsaCert from '../assets/images/bccsa-cor-certification29a08fbbdce5f5e2a1f1f67e.png'
import scraCert from '../assets/images/sc-amp-ra-certification.png'

export default function MainContent() {
  return (
    <div className="content-grid">
      <div className="content-main">
        <h1>CRANE SALES AND SERVICE</h1>

        <p>
          Leavitt Cranes is a dedicated crane company providing{' '}
          <a href="/new-equipment/by-equipment-type/flat-top-tower-crane">flat top</a>,{' '}
          <a href="/new-equipment/by-equipment-type/hammerhead-tower-cranes">hammerhead</a> and{' '}
          <a href="/new-equipment/by-equipment-type/luffing-tower-crane">luffing jib</a> tower cranes,{' '}
          <a href="/new-equipment/by-equipment-type/self-erecting-tower-crane">self-erect</a> and{' '}
          <a href="/new-equipment/by-equipment-type/mini-crawler-cranes">mini crawler</a> crane sales,{' '}
          <a href="/rentals">rentals</a>, <a href="/service">service</a>,{' '}
          <a href="/parts">parts</a> and <a href="/training">training</a>. With{' '}
          <a href="/new-equipment/by-brand">industry leading brands</a> such as{' '}
          <a href="/new-equipment/by-brand/terex-cranes">Terex</a>,{' '}
          <a href="/new-equipment/by-brand/potain-self-erecting-cranes">Potain</a>,{' '}
          <a href="/new-equipment/by-brand/broderson-crane">Broderson</a>,{' '}
          <a href="/new-equipment/by-brand/maeda">MAEDA</a>,{' '}
          <a href="/new-equipment/by-brand/jekko-mini-crane">Jekko</a>, and{' '}
          <a href="/new-equipment/by-brand/smartlift-glass-lifting-equipment">Smartlift</a> in our inventory,
          along with a variety of <a href="/new-equipment/by-brand/butti-crane-attachments">Butti attachments</a> and
          accessories, we provide only the best in crane solutions.
        </p>

        <p>
          Our team of crane specialists assist you with all aspects of the project from estimating and planning,
          mobilization of the crane, providing <a href="/training">operator safety training</a>, technical and
          mechanical support to demobilization. With years of experience in the crane industry our dedicated sales
          and rental representatives, factory trained technicians, safety experts, and our in-house electrician are
          on hand to ensure things run smoothly.
        </p>

        <div className="two-col">
          <div>
            <h2>WE ASSIST YOU WITH:</h2>
            <ul>
              <li><a href="/new-equipment/by-equipment-type">Choosing the Right Crane for the Job</a></li>
              <li>Estimating and Planning</li>
              <li>Mobilization and Demobilization</li>
              <li><a href="/training">Operator Orientation</a></li>
              <li><a href="/training/classes">Safety Training Certification</a></li>
            </ul>
          </div>
          <div>
            <h2>PROGRAMS WE OFFER</h2>
            <ul>
              <li><a href="/new-equipment/crane-financing">Leasing</a></li>
              <li><a href="/rentals/why-rent-from-us">Rental Purchases Options</a></li>
              <li><a href="/service/crane-maintenance">Preventative Crane Maintenance</a></li>
              <li><a href="/service/crane-inspections">Scheduled and Periodic Inspections</a></li>
              <li><a href="/training">Private Onsite and Online Training</a></li>
            </ul>
          </div>
        </div>

        <div className="video-embed">
          <iframe
            width="100%"
            height="400"
            src="https://www.youtube.com/embed/W7du-5y4ADc"
            title="Leavitt Cranes Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <p>
          Whether you are looking to purchase a new crawler crane, rent a self-erecting tower crane or book your
          next crane service, Leavitt Cranes is here to help.
        </p>

        <div className="cert-logos">
          <img src={bccsaCert} alt="BC COR Certification" />
          <img src={scraCert} alt="Specialized Carriers & Rigging Association Logo" />
        </div>
      </div>

      <Sidebar />
    </div>
  )
}
