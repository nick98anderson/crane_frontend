export default function CTABanner() {
  return (
    <section className="cta-banner">
      <div className="cta-bg" />
      <div className="container cta-inner">
        <div className="cta-text">
          <h2>Ready to Get Started?</h2>
          <p>Whether you need to buy, rent, or service a crane — we're here to help.</p>
        </div>
        <div className="cta-actions">
          <a href="/about-us/email-us-your-request" className="btn btn-primary">Request a Quote</a>
          <a href="tel:1-844-662-7263" className="btn btn-white">Call 1-844-662-7263</a>
        </div>
      </div>
      <div className="cta-tagline">
        <span>STACK IT</span>
        <span className="dot" />
        <span>REACH IT</span>
        <span className="dot" />
        <span>LIFT IT<sup>&reg;</sup></span>
      </div>
    </section>
  )
}
