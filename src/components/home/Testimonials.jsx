import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { staggerContainer, fadeUp, scaleIn, viewportOnce } from '../../hooks/useAnimations'

const testimonials = [
  {
    name: 'Priya Sharma', city: 'Mumbai', avatar: 'https://i.pravatar.cc/80?img=47', rating: 5,
    text: 'My cat felt at home instantly. Daily updates gave me so much peace of mind. Highly recommend Meowbnb to every cat parent!',
    cat: '🐱 Mochi',
  },
  {
    name: 'Rahul Verma', city: 'Bangalore', avatar: 'https://i.pravatar.cc/80?img=12', rating: 5,
    text: 'The cage-free environment was exactly what my anxious cat needed. She came back happy and relaxed. Will definitely book again.',
    cat: '🐱 Simba',
  },
  {
    name: 'Ananya Patel', city: 'Delhi', avatar: 'https://i.pravatar.cc/80?img=32', rating: 5,
    text: 'Absolutely loved the experience. The photos and videos they sent every day were adorable. My cat was treated like royalty!',
    cat: '🐱 Luna',
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 px-6 bg-pink-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.p variants={fadeUp} className="text-xs font-semibold text-pink-400 uppercase tracking-widest mb-3 flex items-center justify-center gap-1.5">
            <Star className="w-3.5 h-3.5 fill-pink-400" strokeWidth={0} /> Reviews
          </motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl font-bold text-gray-900 mb-3">
            Happy Cats, Happy Parents!
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 max-w-md mx-auto">
            Don't just take our word for it — hear from the families we've cared for.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {testimonials.map(({ name, city, avatar, rating, text, cat }) => (
            <motion.div
              key={name}
              variants={scaleIn}
              whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(255,90,138,0.18)' }}
              className="bg-white rounded-2xl p-6 shadow-pink-card flex flex-col gap-4 cursor-default"
            >
              <div className="w-8 h-8 bg-pink-50 rounded-lg flex items-center justify-center">
                <Quote className="w-4 h-4 text-pink-400" strokeWidth={2} />
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" strokeWidth={0} />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed italic flex-1">"{text}"</p>
              <span className="text-xs text-pink-400 font-medium bg-pink-50 px-3 py-1 rounded-full w-fit">{cat}</span>
              <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover ring-2 ring-pink-100" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">{name}</p>
                  <p className="text-xs text-gray-400">{city}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
