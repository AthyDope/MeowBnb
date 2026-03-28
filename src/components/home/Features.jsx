import { motion } from 'framer-motion'
import { Home, Gamepad2, UtensilsCrossed, Camera, Stethoscope, PawPrint } from 'lucide-react'
import { staggerContainer, scaleIn, fadeUp, viewportOnce } from '../../hooks/useAnimations'

const features = [
  { icon: Home,           color: 'text-pink-500',   bg: 'bg-pink-50',   title: 'Cage-Free Home',   desc: 'Your cat roams freely in a clean, secure, home environment.' },
  { icon: Gamepad2,       color: 'text-purple-500', bg: 'bg-purple-50', title: 'Toys & Play Area',  desc: 'Fun play zones with toys, scratchers, and cozy hideouts.' },
  { icon: UtensilsCrossed,color: 'text-orange-500', bg: 'bg-orange-50', title: 'Premium Food',      desc: 'High-quality, nutritious meals as per your instructions.' },
  { icon: Camera,         color: 'text-sky-500',    bg: 'bg-sky-50',    title: 'Daily Updates',     desc: 'Get photos & videos to know your cat is happy and safe.' },
  { icon: Stethoscope,    color: 'text-rose-500',   bg: 'bg-rose-50',   title: '24/7 Vet Care',     desc: 'Round-the-clock attention and emergency vet support.' },
]

export default function Features() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.p variants={fadeUp} className="text-xs font-semibold text-pink-400 uppercase tracking-widest mb-3 flex items-center justify-center gap-1.5">
            <PawPrint className="w-3.5 h-3.5" strokeWidth={2} /> Premium Amenities
          </motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl font-bold text-gray-900 mb-3">
            Everything Your Cat Will Love
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 max-w-lg mx-auto">
            A home designed for maximum comfort, play, and purring.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {features.map(({ icon: Icon, color, bg, title, desc }) => (
            <motion.div
              key={title}
              variants={scaleIn}
              whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(255,90,138,0.20)' }}
              className="bg-white border border-pink-100 rounded-2xl p-6 flex flex-col items-center text-center gap-3 shadow-pink-card cursor-default"
            >
              <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${color}`} strokeWidth={2} />
              </div>
              <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
