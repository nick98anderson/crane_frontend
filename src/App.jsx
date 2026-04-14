import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Brands from './components/Brands'
import VideoSection from './components/VideoSection'
import CTABanner from './components/CTABanner'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Brands />
      <VideoSection />
      <CTABanner />
      <Footer />
    </div>
  )
}

export default App
