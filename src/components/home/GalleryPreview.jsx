import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Images, Home, Dumbbell, UtensilsCrossed } from 'lucide-react'
import { staggerContainer, scaleIn, fadeUp, viewportOnce } from '../../hooks/useAnimations'

const images = [
  { src: '/images/gallery-1.png', alt: 'Cat on cozy bed',  span: 'row-span-2' },
  { src: '/images/gallery-2.png', alt: 'Cats playing' },
  { src: '/images/gallery-3.png', alt: 'Cat in sunlight' },
  { src: '/images/gallery-4.png', alt: 'Premium food bowls' },
  { src: '/images/gallery-5.png', alt: 'Cat resting on sofa' },
]

export default function GalleryPreview() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.p variants={fadeUp} className="text-xs font-semibold text-pink-400 uppercase tracking-widest mb-3 flex items-center justify-center gap-1.5">
            <Home className="w-3.5 h-3.5" strokeWidth={2} /> Our Home
          </motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl font-bold text-gray-900 mb-3">
            A Peek Into Your Cat's Stay
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 max-w-md mx-auto">
            Warm, cozy, and full of love — see where your cat will be pampered.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px]"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {images.map(({ src, alt, span }, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              whileHover={{ scale: 1.03, boxShadow: '0 16px 40px rgba(255,90,138,0.20)' }}
              className={`rounded-2xl overflow-hidden bg-pink-100 ${span || ''} shadow-pink-card cursor-pointer`}
            >
              <img src={src} alt={alt} className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 border-2 border-pink-400 text-pink-500 font-semibold px-7 py-3 rounded-full hover:bg-pink-500 hover:text-white transition-all duration-200"
          >
            <Images className="w-4 h-4" strokeWidth={2} /> View Full Gallery
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
