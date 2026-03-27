import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, Send, CalendarDays, PawPrint, Heart } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { fadeUp, staggerContainer, scaleIn, viewportOnce } from '../hooks/useAnimations'

const contactCards = [
  { icon: Phone,         title: 'Call Us',    value: '+91 XXXXX XXXXX',         accent: 'pink',  href: 'tel:+919999999999' },
  { icon: Mail,          title: 'Email Us',   value: 'info@meowbnb.com',         accent: 'pink',  href: 'mailto:info@meowbnb.com' },
  { icon: MapPin,        title: 'Visit Us',   value: 'Pune, India',              accent: 'pink',  href: '#map' },
  { icon: MessageCircle, title: 'WhatsApp',   value: 'Chat with us on WhatsApp', accent: 'green', href: 'https://wa.me/919999999999' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <>
      <Navbar />
      <main className="bg-gradient-to-b from-pink-50 via-white to-white relative overflow-hidden">
        <span className="absolute top-16 left-8 opacity-[0.04] select-none pointer-events-none">
          <PawPrint className="w-14 h-14 text-pink-400" strokeWidth={1} />
        </span>
        <span className="absolute top-40 right-10 opacity-[0.04] select-none pointer-events-none">
          <Heart className="w-12 h-12 text-pink-400" strokeWidth={1} />
        </span>

        {/* Header */}
        <motion.section className="pt-16 pb-10 px-6 text-center relative z-10"
          variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-pink-50 border border-pink-200 text-pink-500 text-xs font-semibold px-4 py-2 rounded-full mb-5">
            <MessageCircle className="w-3.5 h-3.5" strokeWidth={2} /> We'd love to hear from you
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Get in Touch</motion.h1>
          <motion.p variants={fadeUp} className="text-gray-400 text-lg">We're here to help you and your cat</motion.p>
        </motion.section>

        {/* Contact Cards */}
        <motion.section className="max-w-5xl mx-auto px-6 pb-10 relative z-10"
          variants={staggerContainer} initial="hidden" animate="visible">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {contactCards.map(({ icon: Icon, title, value, accent, href }) => (
              <motion.a key={title} href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                variants={scaleIn}
                whileHover={{ y: -5, boxShadow: '0 16px 40px rgba(255,90,138,0.18)' }}
                className="bg-white rounded-2xl p-5 shadow-pink-card border border-pink-100 flex flex-col gap-3"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${accent === 'green' ? 'bg-green-50 text-green-500' : 'bg-pink-50 text-pink-500'}`}>
                  <Icon className="w-5 h-5" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">{title}</p>
                  <p className={`text-xs mt-0.5 ${accent === 'green' ? 'text-green-500 font-semibold' : 'text-gray-400'}`}>{value}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.section>

        {/* Contact Form */}
        <motion.section className="max-w-3xl mx-auto px-6 pb-10 relative z-10"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <div className="bg-white rounded-3xl shadow-pink-soft border border-pink-100 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-pink-50 rounded-xl flex items-center justify-center">
                <Send className="w-5 h-5 text-pink-500" strokeWidth={2} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Send Us a Message</h2>
            </div>

            {sent ? (
              <motion.div className="text-center py-10 flex flex-col items-center gap-4"
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
                <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center">
                  <Send className="w-8 h-8 text-pink-500" strokeWidth={2} />
                </div>
                <p className="text-lg font-bold text-gray-800">Message Sent!</p>
                <p className="text-gray-400 text-sm">We'll get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="gradient-pink text-white font-semibold px-7 py-3 rounded-full shadow-pink-soft mt-2">
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Name" required className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all" />
                  <div className="relative">
                    <input type="email" placeholder="Your Email" required className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all pr-10" />
                    <Mail className="w-4 h-4 text-pink-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2} />
                  </div>
                </div>
                <div className="relative">
                  <input type="tel" placeholder="Your Phone" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all pr-10" />
                  <Phone className="w-4 h-4 text-pink-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2} />
                </div>
                <textarea rows={4} placeholder="Your Message" required className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent resize-none transition-all" />
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <motion.button type="submit" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    className="gradient-pink text-white font-semibold px-8 py-3.5 rounded-full shadow-pink-soft flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" strokeWidth={2} /> Send Message
                  </motion.button>
                  <motion.a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    className="bg-[#25D366] text-white font-semibold px-8 py-3.5 rounded-full flex items-center justify-center gap-2 shadow-md">
                    <MessageCircle className="w-4 h-4" strokeWidth={2} /> Chat on WhatsApp
                  </motion.a>
                </div>
              </form>
            )}
          </div>
        </motion.section>

        {/* Map */}
        <motion.section id="map" className="max-w-3xl mx-auto px-6 pb-16 relative z-10"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <div className="bg-white rounded-3xl shadow-pink-soft border border-pink-100 overflow-hidden">
            <div className="px-6 pt-5 pb-3 flex items-center gap-2">
              <div className="w-8 h-8 bg-pink-50 rounded-lg flex items-center justify-center">
                <MapPin className="w-4 h-4 text-pink-500" strokeWidth={2} />
              </div>
              <h2 className="text-base font-bold text-gray-800">Our Location</h2>
            </div>
            <div className="h-64 w-full">
              <iframe title="Meowbnb Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d242118.01773823!2d73.72283!3d18.52430!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d9ee343!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </motion.section>

        {/* CTA */}
        <section className="relative overflow-hidden gradient-pink py-16 px-6">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none" />
          <motion.div className="max-w-xl mx-auto text-center text-white relative z-10 flex flex-col items-center gap-5"
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold">Book your cat's stay today</motion.h2>
            <motion.div variants={fadeUp} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link to="/booking" className="bg-white text-pink-500 font-bold px-10 py-4 rounded-full shadow-lg flex items-center gap-2">
                <CalendarDays className="w-4 h-4" strokeWidth={2} /> Book Now
              </Link>
            </motion.div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  )
}
