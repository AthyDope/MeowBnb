import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin, Star, MonitorCheck, Dumbbell, UtensilsCrossed,
  Camera, HeartPulse, ShieldCheck, CalendarDays, UserRound,
  ArrowRight, BadgeCheck, Lock, Phone, Heart, PawPrint, Zap,
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { fadeUp, fadeLeft, fadeRight, staggerContainer, scaleIn, viewportOnce } from '../hooks/useAnimations'

const PRICE = 999

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=900&q=80', alt: 'Cat on pink bed' },
  { src: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=500&q=80',   alt: 'Cat play area' },
  { src: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&q=80', alt: 'Cat in sunlight' },
  { src: 'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?w=500&q=80',   alt: 'Fluffy cat' },
  { src: 'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?w=500&q=80', alt: 'Cat resting' },
]

const amenities = [
  { icon: MonitorCheck,    color: 'text-pink-500',   bg: 'bg-pink-50',   label: 'AC Rooms' },
  { icon: Dumbbell,        color: 'text-purple-500', bg: 'bg-purple-50', label: 'Fun Play Area' },
  { icon: UtensilsCrossed, color: 'text-orange-500', bg: 'bg-orange-50', label: 'Premium Cat Food' },
  { icon: Camera,          color: 'text-sky-500',    bg: 'bg-sky-50',    label: 'Daily Photo Updates' },
  { icon: HeartPulse,      color: 'text-rose-500',   bg: 'bg-rose-50',   label: 'Vet On Call' },
]

const rules = [
  'All cats must be vaccinated',
  'No aggressive pets allowed',
  'Drop-off & pick-up by appointment only',
]

const reviews = [
  { name: 'Priya M.', city: 'Mumbai', avatar: 'https://i.pravatar.cc/80?img=47', rating: 5, text: '"My kitty had the best time! Felt like a second home."' },
  { name: 'Anil S.',  city: 'Pune',   avatar: 'https://i.pravatar.cc/80?img=12', rating: 5, text: '"Fantastic care and daily updates. Highly recommend."' },
]

function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" strokeWidth={0} />
      ))}
    </div>
  )
}

function BookingCard() {
  const [checkin, setCheckin]   = useState('')
  const [checkout, setCheckout] = useState('')
  const [petName, setPetName]   = useState('')
  const nights = checkin && checkout ? Math.max(0, Math.round((new Date(checkout) - new Date(checkin)) / 86400000)) : 0
  const total  = nights * PRICE

  return (
    <motion.div
      className="bg-white rounded-3xl shadow-pink-soft border border-pink-100 p-6 flex flex-col gap-5 sticky top-24"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div>
        <p className="text-xs font-semibold text-pink-400 uppercase tracking-widest mb-1">Book Your Cat's Stay</p>
        <p className="text-2xl font-bold text-gray-900">₹{PRICE} <span className="text-sm font-normal text-gray-400">/ Per Night</span></p>
      </div>
      <div className="flex flex-col gap-3">
        {[
          { icon: CalendarDays, placeholder: 'Check-In',   type: 'date', val: checkin,  set: setCheckin },
          { icon: CalendarDays, placeholder: 'Check-Out',  type: 'date', val: checkout, set: setCheckout },
          { icon: UserRound,    placeholder: "Pet's Name", type: 'text', val: petName,  set: setPetName },
        ].map(({ icon: Icon, placeholder, type, val, set }) => (
          <div key={placeholder} className="relative">
            <input type={type} value={val} onChange={(e) => set(e.target.value)} placeholder={placeholder}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-300 pr-10" />
            <Icon className="w-4 h-4 text-pink-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2} />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between py-3 border-t border-b border-gray-100">
        <span className="text-sm text-gray-500">Total {nights > 0 ? `(${nights} night${nights > 1 ? 's' : ''})` : ''}</span>
        <span className="text-lg font-bold text-gray-900">₹{total.toLocaleString('en-IN')} <span className="text-xs font-normal text-gray-400">INR</span></span>
      </div>
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Link to="/booking" className="w-full gradient-pink text-white font-bold py-4 rounded-xl shadow-pink-soft flex items-center justify-center gap-2">
          Reserve Now <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
        </Link>
      </motion.div>
      <div className="flex flex-col gap-2">
        {[{ icon: BadgeCheck, text: 'Free Cancellation' }, { icon: Lock, text: 'Secure Payment' }].map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2 text-xs text-gray-500">
            <span className="w-6 h-6 bg-pink-50 rounded-full flex items-center justify-center">
              <Icon className="w-3.5 h-3.5 text-pink-400" strokeWidth={2} />
            </span>
            {text}
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-gray-400 flex items-center justify-center gap-1">
        <Zap className="w-3 h-3 text-pink-400 fill-pink-400" strokeWidth={0} />
        Only 1 spot available • Secure your dates!
      </p>
    </motion.div>
  )
}

export default function StayDetails() {
  return (
    <>
      <Navbar />
      <main className="bg-white">

        {/* Gallery */}
        <motion.section
          className="max-w-7xl mx-auto px-6 pt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid grid-cols-3 gap-3 h-[420px] rounded-3xl overflow-hidden">
            <div className="col-span-2 rounded-2xl overflow-hidden bg-pink-100">
              <motion.img src={galleryImages[0].src} alt={galleryImages[0].alt}
                className="w-full h-full object-cover"
                initial={{ scale: 1.06 }} animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <div className="grid grid-rows-2 grid-cols-2 gap-3">
              {galleryImages.slice(1).map(({ src, alt }, i) => (
                <motion.div key={alt} className="rounded-2xl overflow-hidden bg-pink-100"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.15 * (i + 1), duration: 0.5 }}
                >
                  <img src={src} alt={alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Main content */}
        <section className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 flex flex-col gap-10">

            {/* Title */}
            <motion.div className="flex flex-col gap-3 pb-8 border-b border-gray-100"
              variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
              <motion.h1 variants={fadeUp} className="text-3xl font-bold text-gray-900">Luxury Cage-Free Cat Stay in Pune</motion.h1>
              <motion.div variants={fadeUp} className="flex items-center gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1 text-yellow-500 font-semibold">
                  <Star className="w-4 h-4 fill-yellow-400" strokeWidth={0} /> 5.0
                </span>
                <span className="text-gray-300">|</span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-pink-400" strokeWidth={2} /> Pune, India
                </span>
              </motion.div>
              <motion.p variants={fadeUp} className="text-gray-500 leading-relaxed max-w-xl">
                Welcome to Meowbnb, where your cat enjoys a safe, cage-free, and loving environment. Perfect for pampered felines who deserve the best!
              </motion.p>
            </motion.div>

            {/* Amenities */}
            <motion.div className="flex flex-col gap-5"
              variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
              <motion.h2 variants={fadeUp} className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <Heart className="w-4 h-4 text-pink-400 fill-pink-200" strokeWidth={1.5} /> Amenities for Your Feline <Heart className="w-4 h-4 text-pink-400 fill-pink-200" strokeWidth={1.5} />
              </motion.h2>
              <motion.div className="grid grid-cols-3 sm:grid-cols-5 gap-4" variants={staggerContainer}>
                {amenities.map(({ icon: Icon, color, bg, label }) => (
                  <motion.div key={label} variants={scaleIn}
                    whileHover={{ y: -5, boxShadow: '0 12px 30px rgba(255,90,138,0.18)' }}
                    className="bg-pink-50 border border-pink-100 rounded-2xl p-4 flex flex-col items-center gap-2 text-center shadow-pink-card cursor-default">
                    <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${color}`} strokeWidth={2} />
                    </div>
                    <p className="text-xs font-medium text-gray-700 leading-tight">{label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Rules + Reviews */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div className="bg-white border border-pink-100 rounded-2xl p-6 shadow-pink-card"
                variants={fadeLeft} initial="hidden" whileInView="visible" viewport={viewportOnce}>
                <h2 className="text-base font-bold text-pink-500 mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" strokeWidth={2} /> House Rules
                </h2>
                <ul className="flex flex-col gap-3">
                  {rules.map((rule) => (
                    <li key={rule} className="flex items-start gap-3 text-sm text-gray-600">
                      <span className="w-5 h-5 bg-pink-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <BadgeCheck className="w-3 h-3 text-pink-500" strokeWidth={2.5} />
                      </span>
                      {rule}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div className="bg-white border border-pink-100 rounded-2xl p-6 shadow-pink-card"
                variants={fadeRight} initial="hidden" whileInView="visible" viewport={viewportOnce}>
                <h2 className="text-base font-bold text-pink-500 mb-4 flex items-center gap-2">
                  <Star className="w-4 h-4 fill-pink-400" strokeWidth={0} /> Guest Reviews
                </h2>
                <div className="flex flex-col gap-5">
                  {reviews.map(({ name, city, avatar, rating, text }) => (
                    <div key={name} className="flex flex-col gap-2">
                      <div className="flex items-center gap-3">
                        <img src={avatar} alt={name} className="w-9 h-9 rounded-full object-cover ring-2 ring-pink-100" />
                        <div>
                          <p className="text-sm font-semibold text-gray-800">{name}</p>
                          <p className="text-xs text-gray-400">{city}</p>
                        </div>
                      </div>
                      <Stars count={rating} />
                      <p className="text-xs text-gray-500 italic leading-relaxed">{text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-1"><BookingCard /></div>
        </section>

        {/* Bottom CTA */}
        <motion.section className="max-w-7xl mx-auto px-6 pb-16"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <div className="relative rounded-3xl overflow-hidden bg-pink-50 border border-pink-100">
            <span className="absolute top-4 right-8 opacity-10 select-none pointer-events-none">
              <PawPrint className="w-10 h-10 text-pink-400" strokeWidth={1} />
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 items-center">
              <div className="h-52 md:h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=700&q=80" alt="Sleeping cat" className="w-full h-full object-cover" />
              </div>
              <div className="p-8 flex flex-col gap-4 items-start">
                <h3 className="text-2xl font-bold text-gray-900">Have Questions? Contact Us Anytime</h3>
                <p className="text-gray-500 text-sm">We're always here to help you plan the perfect stay for your furry baby.</p>
                <motion.a href="tel:+919876543210" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  className="gradient-pink text-white font-semibold px-7 py-3.5 rounded-full shadow-pink-soft flex items-center gap-2">
                  <Phone className="w-4 h-4" strokeWidth={2} /> Call Us: +91 98765 43210
                </motion.a>
              </div>
            </div>
          </div>
        </motion.section>
      </main>
      <Footer />
    </>
  )
}
