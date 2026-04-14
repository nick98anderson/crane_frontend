export default function VideoSection() {
  return (
    <section className="video-section">
      <div className="container">
        <div className="section-header">
          <p className="section-tag">See Us in Action</p>
          <h2 className="section-title">What We Do Best</h2>
        </div>
        <div className="video-wrapper">
          <iframe
            src="https://www.youtube.com/embed/W7du-5y4ADc"
            title="Leavitt Cranes"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
