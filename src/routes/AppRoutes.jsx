import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import StayDetails from '../pages/StayDetails'
import Booking from '../pages/Booking'
import Gallery from '../pages/Gallery'
import About from '../pages/About'
import Contact from '../pages/Contact'
import FAQ from '../pages/FAQ'
import Login from '../pages/Login'
import Signup from '../pages/Signup'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/stay" element={<StayDetails />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  )
}
