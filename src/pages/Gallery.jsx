import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Images, SlidersHorizontal, X, CalendarDays, Home, Dumbbell, UtensilsCrossed, PawPrint } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { fadeUp, staggerContainer, scaleIn, viewportOnce } from '../hooks/useAnimations'

const images = [
  { src: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?w=600&q=80', alt: 'Cat in cozy basket bed',       category: 'Rooms',     tall: false },
  { src: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&q=80', alt: 'Orange cat on pink blanket',   category: 'Rooms',     tall: true  },
  { src: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&q=80',    alt: 'Cat play area with furniture', category: 'Play Area', tall: false },
  { src: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=600&q=80', alt: 'Two cats by the window',       category: 'Rooms',     tall: true  },
  { src: 'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=600&q=80', alt: 'Cat food bowls',               category: 'Food',      tall: false },
  { src: 'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?w=600&q=80',    alt: 'Fluffy cat on pink cushion',   category: 'Rooms',     tall: false },
  { src: 'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?w=600&q=80', alt: 'Cat resting in sunlight',      category: 'Rooms',     tall: false },
  { src: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=600&q=80', alt: 'Cat play room',                category: 'Play Area', tall: true  },
  { src: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=600&q=80', alt: 'Toy basket for cats',          category: 'Play Area', tall: false },
  { src: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=600&q=80', alt: 'Cat sleeping on soft bed',     category: 'Rooms',     tall: false },
  { src: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80', alt: 'Cat looking out window',       category: 'Rooms',     tall: false },
  { src: 'https://images.unsplash.com/photo-1611915387288-fd8d2f5f928b?w=600&q=80', alt: 'Cat with food bowl',           category: 'Food',      tall: false },
]

const filters = ['All', 'Rooms', 'Play Area', 'Food']
const filterIcons = {
  All:         <Images className="w-3.5 h-3.5" strokeWidth={2} />,
  Rooms:       <Home className="w-3.5 h-3.5" strokeWidth={2} />,
  'Play Area': <Dumbbell className="w-3.5 h-3.5" strokeWidth={2} />,
  Food:        <UtensilsCrossed className="w-3.5 h-3.5" strokeWidth={2} />,
}

export default function Gallery() {
  const [active, setActive]     = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = active === 'All' ? images : images.filter((img) => img.category === active)
  const cols = [[], [], []]
  filtered.forEach((img, i) => cols[i % 3].push(img))

  return (
    <>
      <Navbar />
      <main className="bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-pink-100 rounded-full opacity-40 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <span className="absolute top-24 right-16 opacity-[0.04] select-none pointer-events-none">
          <PawPrint className="w-12 h-12 text-pink-400" strokeWidth={1} />
        </span>

        {/* Header */}
        <motion.section className="pt-16 pb-10 px-6 text-center relative z-10"
          variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-pink-50 border border-pink-200 text-pink-500 text-xs font-semibold px-4 py-2 rounded-full mb-5">
            <Images className="w-3.5 h-3.5" strokeWidth={2} /> Our Photo Gallery
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Our Cat <span className="text-gradient-pink">Paradise</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-gray-400 text-lg">Take a look at where your cat will stay</motion.p>
        </motion.section>

        {/* Filter Pills */}
        <motion.section className="flex justify-center gap-3 pb-10 px-6 relative z-10 flex-wrap"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
          <div className="flex items-center gap-1.5 text-xs text-gray-400 mr-2">
            <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={2} /> Filter:
          </div>
          {filters.map((f) => (
            <motion.button key={f} onClick={() => setActive(f)}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                active === f ? 'gradient-pink text-white border-transparent shadow-pink-soft' : 'bg-white text-gray-500 border-gray-200 hover:border-pink-300 hover:text-pink-500'
              }`}>
              {filterIcons[f]} {f}
            </motion.button>
          ))}
        </motion.section>

        {/* Masonry Grid */}
        <section className="max-w-6xl mx-auto px-6 pb-20 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div key={active} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              {cols.map((col, ci) => (
                <div key={ci} className="flex flex-col gap-5">
                  {col.map(({ src, alt, tall }, idx) => (
                    <motion.div key={idx} onClick={() => setLightbox(src)}
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.07, duration: 0.45 }}
                      whileHover={{ scale: 1.03, boxShadow: '0 16px 40px rgba(255,90,138,0.20)' }}
                      className={`group relative rounded-2xl overflow-hidden bg-pink-100 cursor-pointer shadow-pink-card ${tall ? 'aspect-[3/4]' : 'aspect-square'}`}>
                      <img src={src} alt={alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-pink-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <p className="text-white text-xs font-semibold drop-shadow">{alt}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* CTA */}
        <motion.section className="max-w-4xl mx-auto px-6 pb-20 relative z-10"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <div className="bg-pink-50 border border-pink-100 rounded-3xl py-12 px-8 text-center relative overflow-hidden shadow-pink-card">
            <span className="absolute top-3 right-6 opacity-10 select-none pointer-events-none">
              <PawPrint className="w-8 h-8 text-pink-400" strokeWidth={1} />
            </span>
            <p className="text-xl font-bold text-gray-900 mb-5">Ready to book your cat's stay?</p>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="inline-block">
              <Link to="/booking" className="inline-flex items-center gap-2 gradient-pink text-white font-bold px-10 py-4 rounded-full shadow-pink-soft">
                <CalendarDays className="w-4 h-4" strokeWidth={2} /> Book Now
              </Link>
            </motion.div>
          </div>
        </motion.section>
      </main>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}>
            <motion.div className="relative max-w-3xl w-full"
              initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}>
              <img src={lightbox} alt="Gallery" className="w-full rounded-3xl shadow-2xl object-contain max-h-[80vh]" />
              <button onClick={() => setLightbox(null)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-pink-500 transition-colors">
                <X className="w-5 h-5" strokeWidth={2.5} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Footer />
    </>
  )
}
