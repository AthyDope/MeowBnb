import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Hero from '../components/home/Hero'
import TrustBar from '../components/home/TrustBar'
import AboutSnippet from '../components/home/AboutSnippet'
import Features from '../components/home/Features'
import GalleryPreview from '../components/home/GalleryPreview'
import Testimonials from '../components/home/Testimonials'
import CTA from '../components/home/CTA'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <AboutSnippet />
        <Features />
        <GalleryPreview />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
