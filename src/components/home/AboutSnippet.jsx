import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ShieldCheck, HeartHandshake, SprayCan, Camera, PawPrint } from 'lucide-react'
import { fadeLeft, fadeRight, staggerContainer, fadeUp, viewportOnce } from '../../hooks/useAnimations'

const checks = [
  { icon: ShieldCheck,    text: 'Stress-free, 100% cage-free home' },
  { icon: HeartHandshake, text: 'Personalized care & cuddle time' },
  { icon: SprayCan,       text: 'Safe, sanitized & cat-proof space' },
  { icon: Camera,         text: 'Regular updates with photos & videos' },
]

export default function AboutSnippet() {
  return (
    <section className="py-20 px-6 bg-pink-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* Image */}
        <motion.div
          className="relative rounded-3xl overflow-hidden shadow-pink-soft aspect-[4/3] bg-pink-100"
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <img
            src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&q=80"
            alt="Cats in cozy home"
            className="w-full h-full object-cover"
          />
          <motion.div
            className="absolute bottom-4 right-4 bg-white rounded-xl shadow-pink-soft px-4 py-2.5 flex items-center gap-2.5 border border-pink-100"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <div className="w-8 h-8 bg-pink-50 rounded-lg flex items-center justify-center">
              <PawPrint className="w-4 h-4 text-pink-500" strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-800">Home-like Space</p>
              <p className="text-[10px] text-gray-400">Not a kennel, ever.</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Text */}
        <motion.div
          className="flex flex-col gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.p variants={fadeUp} className="text-xs font-semibold text-pink-400 uppercase tracking-widest flex items-center gap-1.5">
            <PawPrint className="w-3.5 h-3.5" strokeWidth={2.5} /> About Meowbnb
          </motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl font-bold text-gray-900 leading-tight">
            A Safe & Loving Space{' '}
            <span className="text-gradient-pink">Just for Cats</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-500 leading-relaxed">
            Meowbnb is a premium cat boarding experience designed like a real home — not a kennel. Your cat will enjoy a peaceful, cage-free environment, personalized attention, and all the love they deserve.
          </motion.p>
          <motion.ul variants={staggerContainer} className="flex flex-col gap-3">
            {checks.map(({ icon: Icon, text }) => (
              <motion.li key={text} variants={fadeUp} className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-7 h-7 bg-pink-100 rounded-full flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-pink-500" strokeWidth={2.5} />
                </span>
                {text}
              </motion.li>
            ))}
          </motion.ul>
          <motion.div variants={fadeUp}>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 border-2 border-pink-400 text-pink-500 font-semibold px-6 py-3 rounded-full w-fit hover:bg-pink-500 hover:text-white transition-all duration-200"
            >
              <PawPrint className="w-4 h-4" strokeWidth={2} /> Learn More About Me
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
