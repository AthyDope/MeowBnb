import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'
import { fadeLeft, staggerContainer, fadeUp, viewportOnce } from '../../hooks/useAnimations'

export default function CTA() {
  return (
    <section className="py-20 px-6 gradient-pink relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">

        {/* Cat image */}
        <motion.div
          className="hidden lg:block rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-pink-300"
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <img
            src="https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=700&q=80"
            alt="Happy cat"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          className="text-white flex flex-col gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-bold leading-tight">
            Ready to Give Your Cat a Royal Stay?
          </motion.h2>

          <motion.p variants={fadeUp} className="text-white/80 text-lg">
            Limited spots available. Book now and give your furry baby the love they deserve.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
            <motion.a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-pink-500 font-bold px-8 py-4 rounded-full shadow-lg flex items-center justify-center gap-2"
              whileHover={{ scale: 1.04, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle className="w-5 h-5" strokeWidth={2} /> Book Now on WhatsApp
            </motion.a>
            <motion.a
              href="tel:+919999999999"
              className="border-2 border-white text-white font-semibold px-8 py-4 rounded-full flex items-center justify-center gap-2"
              whileHover={{ backgroundColor: 'rgba(255,255,255,1)', color: '#FF5A8A', scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Phone className="w-5 h-5" strokeWidth={2} /> +91 99999 99999
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
