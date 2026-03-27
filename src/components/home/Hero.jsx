import { motion } from 'framer-motion'
import { ShieldCheck, HeartHandshake, Sparkles, BadgeCheck, Star } from 'lucide-react'
import BookingBox from './BookingBox'
import { fadeUp, fadeLeft, fadeRight, staggerContainer, viewportOnce } from '../../hooks/useAnimations'

export default function Hero() {
  return (
    <section
      className="bg-white overflow-hidden"
      style={{ minHeight: 'calc(100vh - 73px)', maxHeight: 'calc(100vh - 73px)' }}
    >
      <div
        className="max-w-7xl mx-auto px-6 py-8 lg:py-10 h-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
        style={{ height: 'calc(100vh - 73px)' }}
      >
        {/* Left */}
        <motion.div
          className="flex flex-col gap-5"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-pink-50 border border-pink-200 text-pink-500 text-xs font-semibold px-4 py-2 rounded-full w-fit shadow-sm">
            <Sparkles className="w-3.5 h-3.5" strokeWidth={2.5} />
            India's Coziest Cat Home – Only 1 Stay Available
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={fadeUp} className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            A Loving Home{' '}
            <span className="text-gradient-pink">Away from Home</span>{' '}
            for Your Cat
          </motion.h1>

          {/* Subtext */}
          <motion.p variants={fadeUp} className="text-gray-500 text-base leading-relaxed max-w-md">
            Personalized care &nbsp;•&nbsp; Cage-free environment &nbsp;•&nbsp; 24/7 love & attention
          </motion.p>

          {/* Trust pills */}

          {/* Booking Box */}
          <motion.div variants={fadeUp}>
            <BookingBox />
          </motion.div>
        </motion.div>

        {/* Right */}
        <motion.div
          className="hidden lg:flex relative justify-end h-full items-center"
          variants={fadeRight}
          initial="hidden"
          animate="visible"
        >
          <div className="relative w-full max-w-lg h-[85%]">
            <div className="rounded-3xl overflow-hidden shadow-pink-soft h-full bg-pink-100">
              <motion.img
                src="https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&q=80"
                alt="Cozy cat on pink blanket"
                className="w-full h-full object-cover"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {/* Rating badge */}
            <motion.div
              className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-pink-soft px-4 py-3 flex items-center gap-3 border border-pink-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-9 h-9 bg-yellow-50 rounded-xl flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">5.0 Rated</p>
                <p className="text-xs text-gray-400">120+ Happy Cat Parents</p>
              </div>
            </motion.div>

            {/* Cage-free badge */}
            <motion.div
              className="absolute -top-4 -right-4 bg-pink-500 text-white rounded-2xl shadow-pink-soft px-4 py-2.5 flex items-center gap-2"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <ShieldCheck className="w-4 h-4" strokeWidth={2.5} />
              <span className="text-xs font-bold">Cage-Free</span>
            </motion.div>

            {/* 24/7 care badge */}
            <motion.div
              className="absolute top-1/2 -left-6 -translate-y-1/2 bg-white rounded-2xl shadow-pink-soft px-3 py-2.5 flex items-center gap-2 border border-pink-100"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-8 h-8 bg-pink-50 rounded-xl flex items-center justify-center">
                <HeartHandshake className="w-4 h-4 text-pink-500" strokeWidth={2} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-800">24/7 Care</p>
                <p className="text-[10px] text-gray-400">Always here</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
