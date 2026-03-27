import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import CountUp from 'react-countup'
import { Cat, ShieldCheck, HeartHandshake, Star, BadgeCheck } from 'lucide-react'
import { staggerContainer, fadeUp, viewportOnce } from '../../hooks/useAnimations'

const stats = [
  { icon: Cat,           end: 100,  suffix: '+', label: 'Happy Cats',    color: 'text-pink-500',    bg: 'bg-pink-50' },
  { icon: BadgeCheck,    end: 100,  suffix: '%', label: 'Cage-Free',     color: 'text-rose-500',    bg: 'bg-rose-50' },
  { icon: ShieldCheck,   end: 100,  suffix: '%', label: 'Safe & Secure', color: 'text-fuchsia-500', bg: 'bg-fuchsia-50' },
  { icon: HeartHandshake,end: 24,   suffix: '/7',label: 'Care & Cuddles',color: 'text-purple-500',  bg: 'bg-purple-50' },
  { icon: Star,          end: 5.0,  suffix: '',  label: 'Avg Rating',    color: 'text-yellow-500',  bg: 'bg-yellow-50', decimals: 1 },
]

function OdometerStat({ icon: Icon, end, suffix, label, color, bg, decimals = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      className="flex flex-col items-center gap-2 text-center"
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div className={`w-12 h-12 ${bg} rounded-2xl flex items-center justify-center shadow-sm`}>
        <Icon className={`w-5 h-5 ${color}`} strokeWidth={2} />
      </div>
      <p className="text-2xl font-bold text-gradient-pink tabular-nums">
        {isInView ? (
          <CountUp
            start={0}
            end={end}
            duration={2}
            decimals={decimals}
            suffix={suffix}
            useEasing
            easingFn={(t, b, c, d) => {
              t /= d
              return c * (--t * t * t + 1) + b
            }}
          />
        ) : (
          <span>0{suffix}</span>
        )}
      </p>
      <p className="text-xs text-gray-500 font-medium">{label}</p>
    </motion.div>
  )
}

export default function TrustBar() {
  return (
    <section className="bg-pink-50 border-y border-pink-100 py-8 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.p
          className="text-center text-xs font-semibold text-pink-400 uppercase tracking-widest mb-6"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5 }}
        >
          Trusted & Loved by Cat Parents
        </motion.p>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-5 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {stats.map((stat) => (
            <OdometerStat key={stat.label} {...stat} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
