import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ShieldCheck, HeartHandshake, SprayCan, Camera, PawPrint,
  Star, Quote, Crown, Phone, CalendarDays, Target, Eye,
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { fadeUp, fadeLeft, fadeRight, staggerContainer, scaleIn, viewportOnce } from '../hooks/useAnimations'

const features = [
  { icon: ShieldCheck,    bg: 'bg-pink-50',   color: 'text-pink-500',   label: 'Cage-Free Environment' },
  { icon: Camera,         bg: 'bg-sky-50',    color: 'text-sky-500',    label: 'Daily Photo Updates' },
  { icon: HeartHandshake, bg: 'bg-rose-50',   color: 'text-rose-500',   label: 'Personalized Care' },
  { icon: PawPrint,       bg: 'bg-purple-50', color: 'text-purple-500', label: 'On-Call Vet Support' },
  { icon: SprayCan,       bg: 'bg-orange-50', color: 'text-orange-500', label: 'Safe Environment' },
]

const philosophy = [
  { icon: ShieldCheck,    bg: 'bg-pink-50',   color: 'text-pink-500',   title: 'Cage-Free Always', desc: 'Your cat roams freely in a clean, safe home — never locked in a cage.' },
  { icon: SprayCan,       bg: 'bg-sky-50',    color: 'text-sky-500',    title: 'Hygiene First',    desc: 'Daily sanitization, fresh bedding, and clean food bowls every single day.' },
  { icon: HeartHandshake, bg: 'bg-rose-50',   color: 'text-rose-500',   title: 'Emotional Care',   desc: 'Cuddle time, play sessions, and gentle attention so your cat never feels lonely.' },
  { icon: Camera,         bg: 'bg-purple-50', color: 'text-purple-500', title: 'Daily Updates',    desc: 'Photos and videos sent every day so you always know your baby is happy.' },
]

const lifeImages = [
  { src: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&q=80', alt: 'Cat on pink bed' },
  { src: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&q=80',    alt: 'Cats together' },
  { src: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=600&q=80', alt: 'Cat in sunlight' },
  { src: 'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?w=600&q=80',    alt: 'Fluffy cat resting' },
]

const testimonials = [
  { name: 'Emily R.',    city: 'Mumbai',    avatar: 'https://i.pravatar.cc/80?img=47', rating: 5, text: 'Meowbnb is amazing! My cat was so well taken care of. Highly recommend!' },
  { name: 'Michael S.', city: 'Pune',      avatar: 'https://i.pravatar.cc/80?img=12', rating: 5, text: 'The best place for my kitty. She loved every moment here!' },
  { name: 'Priya K.',   city: 'Bangalore', avatar: 'https://i.pravatar.cc/80?img=32', rating: 5, text: 'Daily updates gave me so much peace of mind. Will book again!' },
]

const checks = [
  { icon: ShieldCheck,    text: 'Stress-free, 100% cage-free home' },
  { icon: HeartHandshake, text: 'Personalized care & cuddle time' },
  { icon: SprayCan,       text: 'Safe, sanitized & cat-proof space' },
  { icon: Camera,         text: 'Regular updates with photos & videos' },
]

export default function About() {
  return (
    <>
      <Navbar />
      <main className="bg-white overflow-hidden">

        {/* Hero */}
        <section className="relative bg-gradient-to-br from-pink-50 via-white to-pink-50 overflow-hidden">
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-pink-100 rounded-full opacity-40 -translate-x-1/2 translate-y-1/2 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
            <motion.div className="flex flex-col gap-5" variants={staggerContainer} initial="hidden" animate="visible">
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-pink-50 border border-pink-200 text-pink-500 text-xs font-semibold px-4 py-2 rounded-full w-fit">
                <PawPrint className="w-3.5 h-3.5" strokeWidth={2.5} /> Our Story
              </motion.div>
              <motion.h1 variants={fadeUp} className="text-5xl font-bold text-gray-900 leading-tight">
                A Home Built with <span className="text-gradient-pink">Love for Cats</span>
              </motion.h1>
              <motion.p variants={fadeUp} className="text-gray-500 text-lg leading-relaxed max-w-md">
                At Meowbnb, we provide a safe, cage-free and loving environment where every cat feels at home.
              </motion.p>
              <motion.div variants={fadeUp} className="flex gap-4 mt-2">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link to="/booking" className="gradient-pink text-white font-semibold px-7 py-3.5 rounded-full shadow-pink-soft flex items-center gap-2">
                    <CalendarDays className="w-4 h-4" strokeWidth={2} /> Book a Stay
                  </Link>
                </motion.div>
                <Link to="/gallery" className="border-2 border-pink-300 text-pink-500 font-semibold px-7 py-3.5 rounded-full hover:bg-pink-500 hover:text-white transition-all duration-200">
                  View Gallery
                </Link>
              </motion.div>
            </motion.div>
            <motion.div className="rounded-3xl overflow-hidden shadow-pink-soft aspect-[4/3] bg-pink-100"
              variants={fadeRight} initial="hidden" animate="visible">
              <motion.img src="https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=800&q=80" alt="Person holding cat"
                className="w-full h-full object-cover"
                initial={{ scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} />
            </motion.div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div className="relative rounded-3xl overflow-hidden shadow-pink-soft aspect-[4/3] bg-pink-100"
              variants={fadeLeft} initial="hidden" whileInView="visible" viewport={viewportOnce}>
              <img src="https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&q=80" alt="Cats on pink blanket" className="w-full h-full object-cover" />
              <motion.div className="absolute bottom-4 right-4 bg-white rounded-xl shadow-pink-soft px-4 py-2.5 flex items-center gap-2.5 border border-pink-100"
                initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={viewportOnce} transition={{ delay: 0.4 }}>
                <div className="w-8 h-8 bg-pink-50 rounded-lg flex items-center justify-center">
                  <PawPrint className="w-4 h-4 text-pink-500" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800">Home-like Space</p>
                  <p className="text-[10px] text-gray-400">Not a kennel, ever.</p>
                </div>
              </motion.div>
            </motion.div>
            <motion.div className="flex flex-col gap-5" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
              <motion.p variants={fadeUp} className="text-xs font-semibold text-pink-400 uppercase tracking-widest flex items-center gap-1.5">
                <PawPrint className="w-3.5 h-3.5" strokeWidth={2.5} /> Our Story
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl font-bold text-gray-900">How it all began...</motion.h2>
              <motion.p variants={fadeUp} className="text-gray-500 leading-relaxed">
                Meowbnb was founded from a deep love for cats. As cat parents ourselves, we struggled to find a boarding option that felt like a real home. We wanted to create a safe, cozy place where every kitty feels at home and cherished.
              </motion.p>
              <motion.ul className="flex flex-col gap-3" variants={staggerContainer}>
                {checks.map(({ icon: Icon, text }) => (
                  <motion.li key={text} variants={fadeUp} className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="w-7 h-7 bg-pink-100 rounded-full flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5 text-pink-500" strokeWidth={2.5} />
                    </span>
                    {text}
                  </motion.li>
                ))}
              </motion.ul>
              <motion.div variants={fadeUp} className="flex gap-6 mt-2">
                {[['100+','Happy Cats'],['3+','Years of Care'],['5.0','Avg Rating']].map(([v,l]) => (
                  <div key={l} className="text-center">
                    <p className="text-2xl font-bold text-gradient-pink">{v}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{l}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 px-6 bg-pink-50">
          <motion.div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6"
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            {[
              { icon: Target, bg: 'bg-pink-50',   color: 'text-pink-500',   title: 'Our Mission', desc: 'To provide a safe, loving and cage-free environment for every cat — treating them like family, not guests.' },
              { icon: Eye,    bg: 'bg-purple-50', color: 'text-purple-500', title: 'Our Vision',  desc: 'To become the most trusted cat boarding experience in India — where every cat parent feels completely at peace.' },
            ].map(({ icon: Icon, bg, color, title, desc }) => (
              <motion.div key={title} variants={scaleIn}
                whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(255,90,138,0.18)' }}
                className="bg-white rounded-3xl p-8 shadow-pink-card border border-pink-100 flex flex-col items-center text-center gap-4 cursor-default">
                <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${color}`} strokeWidth={2} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-5xl mx-auto">
            <motion.h2 className="text-3xl font-bold text-center text-gray-900 mb-10"
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
              Why Cat Parents Trust Us
            </motion.h2>
            <motion.div className="flex flex-wrap justify-center gap-4"
              variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
              {features.map(({ icon: Icon, bg, color, label }) => (
                <motion.div key={label} variants={scaleIn}
                  whileHover={{ y: -4, scale: 1.04 }}
                  className={`flex items-center gap-2.5 ${bg} border border-pink-100 rounded-full px-5 py-3 shadow-pink-card cursor-default`}>
                  <Icon className={`w-4 h-4 ${color}`} strokeWidth={2} />
                  <span className="text-sm font-semibold text-gray-700">{label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Care Philosophy */}
        <section className="py-20 px-6 bg-pink-50">
          <div className="max-w-6xl mx-auto">
            <motion.div className="text-center mb-12" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
              <motion.p variants={fadeUp} className="text-xs font-semibold text-pink-400 uppercase tracking-widest mb-3">How We Care</motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl font-bold text-gray-900">Our Care Philosophy</motion.h2>
            </motion.div>
            <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
              {philosophy.map(({ icon: Icon, bg, color, title, desc }) => (
                <motion.div key={title} variants={scaleIn}
                  whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(255,90,138,0.18)' }}
                  className="bg-white rounded-2xl p-6 shadow-pink-card border border-pink-100 flex flex-col gap-3 cursor-default">
                  <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${color}`} strokeWidth={2} />
                  </div>
                  <h3 className="font-bold text-gray-800 text-sm">{title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Life at Meowbnb */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <motion.div className="text-center mb-10" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
              <motion.p variants={fadeUp} className="text-xs font-semibold text-pink-400 uppercase tracking-widest mb-3">Real Moments</motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl font-bold text-gray-900">Life at Meowbnb</motion.h2>
            </motion.div>
            <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-4"
              variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
              {lifeImages.map(({ src, alt }, i) => (
                <motion.div key={i} variants={scaleIn}
                  whileHover={{ scale: 1.04, boxShadow: '0 16px 40px rgba(255,90,138,0.18)' }}
                  className={`rounded-2xl overflow-hidden bg-pink-100 shadow-pink-card cursor-default ${i === 0 ? 'aspect-[3/4]' : 'aspect-square'}`}>
                  <img src={src} alt={alt} className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-6 bg-pink-50">
          <div className="max-w-5xl mx-auto">
            <motion.h2 className="text-3xl font-bold text-center text-gray-900 mb-10 flex items-center justify-center gap-2"
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
              Happy Guests <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" strokeWidth={0} />
            </motion.h2>
            <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6"
              variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
              {testimonials.map(({ name, city, avatar, rating, text }) => (
                <motion.div key={name} variants={scaleIn}
                  whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(255,90,138,0.18)' }}
                  className="bg-white rounded-2xl p-6 shadow-pink-card border border-pink-100 flex flex-col gap-4 cursor-default">
                  <div className="w-8 h-8 bg-pink-50 rounded-lg flex items-center justify-center">
                    <Quote className="w-4 h-4 text-pink-400" strokeWidth={2} />
                  </div>
                  <p className="text-gray-500 text-sm italic leading-relaxed">"{text}"</p>
                  <div className="flex gap-0.5">
                    {Array.from({ length: rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" strokeWidth={0} />
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                    <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover ring-2 ring-pink-100" />
                    <div>
                      <p className="text-sm font-semibold text-gray-800">— {name}</p>
                      <p className="text-xs text-gray-400">{city}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 px-6 gradient-pink relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none" />
          <motion.div className="max-w-2xl mx-auto text-center text-white relative z-10 flex flex-col items-center gap-6"
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <motion.div variants={scaleIn} className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
              <Crown className="w-7 h-7 text-white" strokeWidth={2} />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl font-bold leading-tight">Give Your Cat the Comfort They Deserve</motion.h2>
            <motion.p variants={fadeUp} className="text-white/80 text-lg">Limited spots available. Book now and give your furry baby a royal stay.</motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 items-center">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link to="/booking" className="bg-white text-pink-500 font-bold px-10 py-4 rounded-full shadow-lg flex items-center gap-2">
                  <CalendarDays className="w-4 h-4" strokeWidth={2} /> Book Now
                </Link>
              </motion.div>
              <a href="tel:+919999999999" className="text-white/90 font-medium flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4" strokeWidth={2} /> +91 99999 99999
              </a>
            </motion.div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  )
}
