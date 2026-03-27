import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HelpCircle, Phone, MessageCircle, CalendarDays, ChevronDown, Plus, ShieldCheck, UtensilsCrossed, PawPrint } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { fadeUp, staggerContainer, scaleIn, viewportOnce } from '../hooks/useAnimations'

const faqData = {
  Booking: [
    { q: 'Is the stay cage-free?',            a: 'Yes! Your cat roams freely in our home — no cages, ever. We believe cats deserve a real home environment, not a kennel.' },
    { q: 'What is the cancellation policy?',   a: "Free cancellation up to 48 hours before check-in. After that, one night's charge applies." },
    { q: 'How do I confirm my booking?',       a: "Once you submit the booking form, we'll reach out via WhatsApp or phone within a few hours to confirm your dates." },
    { q: 'Is there a minimum stay duration?',  a: 'We require a minimum of 2 nights to ensure your cat has enough time to settle in comfortably.' },
    { q: 'Can I visit my cat during the stay?',a: 'Absolutely! We encourage visits and have a cozy lounge area for cat parents. Just let us know in advance.' },
  ],
  Safety: [
    { q: 'Is there a vet on call?',            a: "Yes, we have a vet on call 24/7 in case of any emergencies. Your cat's health and safety is our top priority." },
    { q: 'How do you ensure my cat is safe?',  a: 'Our home is fully cat-proofed — no open windows, secured balconies, and no hazardous items within reach.' },
    { q: 'Are other animals present?',         a: 'We host only one guest at a time, so your cat has the entire space to themselves.' },
    { q: 'What vaccinations are required?',    a: 'All cats must be up to date on FVRCP and rabies vaccines.' },
  ],
  'Food & Care': [
    { q: 'What food do you provide?',          a: "We serve high-quality, nutritious meals tailored to your cat's diet." },
    { q: 'Do you provide daily updates?',      a: 'Yes! We send photos and videos every day so you always know your baby is happy.' },
    { q: 'What if my cat has special needs?',  a: "We accommodate special dietary needs, medications, and care routines. Just let us know during booking." },
    { q: 'Do you give medications if needed?', a: 'Yes, we can administer oral medications and follow any vet-prescribed care routines.' },
  ],
  General: [
    { q: 'Where are you located?',             a: "We're based in Pune, India. Exact address is shared after booking confirmation." },
    { q: 'What are your check-in/out times?',  a: 'Check-in and check-out are between 9 AM – 12 PM, by appointment only.' },
    { q: 'How many cats can you host?',        a: 'We host only one guest (or one family of cats) at a time.' },
    { q: 'Do you handle anxious cats?',        a: "Yes! We're experienced with shy and anxious cats. We give them space, patience, and gentle care." },
  ],
}

const categories = Object.keys(faqData)
const tabIcons = {
  Booking:       <CalendarDays className="w-3.5 h-3.5" strokeWidth={2} />,
  Safety:        <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2} />,
  'Food & Care': <UtensilsCrossed className="w-3.5 h-3.5" strokeWidth={2} />,
  General:       <HelpCircle className="w-3.5 h-3.5" strokeWidth={2} />,
}

function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl border transition-all duration-200 overflow-hidden ${open ? 'bg-pink-50 border-pink-200 shadow-pink-soft' : 'bg-white border-gray-100 shadow-pink-card hover:border-pink-200'}`}
    >
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-6 py-5 text-left gap-4">
        <div className="flex items-center gap-3">
          <motion.span
            animate={{ backgroundColor: open ? '#FF5A8A' : '#FFE4ED', color: open ? '#fff' : '#FF5A8A' }}
            transition={{ duration: 0.2 }}
            className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
          </motion.span>
          <span className={`text-sm font-semibold ${open ? 'text-pink-600' : 'text-gray-800'}`}>{q}</span>
        </div>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className={`w-4 h-4 ${open ? 'text-pink-400' : 'text-gray-400'}`} strokeWidth={2.5} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm text-gray-500 leading-relaxed pl-16">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [activeTab, setActiveTab] = useState('Booking')

  return (
    <>
      <Navbar />
      <main className="bg-gradient-to-b from-pink-50 via-white to-white relative overflow-hidden">
        <span className="absolute top-12 left-8 opacity-[0.04] select-none pointer-events-none">
          <PawPrint className="w-14 h-14 text-pink-400" strokeWidth={1} />
        </span>
        <span className="absolute top-32 right-10 opacity-[0.04] select-none pointer-events-none">
          <PawPrint className="w-12 h-12 text-pink-400" strokeWidth={1} />
        </span>

        {/* Header */}
        <motion.section className="pt-16 pb-8 px-6 text-center relative z-10"
          variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-pink-50 border border-pink-200 text-pink-500 text-xs font-semibold px-4 py-2 rounded-full mb-5">
            <HelpCircle className="w-3.5 h-3.5" strokeWidth={2} /> Got Questions?
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Frequently Asked Questions</motion.h1>
          <motion.p variants={fadeUp} className="text-gray-400 text-lg">Everything you need to know before booking</motion.p>
        </motion.section>

        {/* Tabs */}
        <motion.section className="flex justify-center gap-3 pb-10 px-6 relative z-10 flex-wrap"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.5 }}>
          {categories.map((cat) => (
            <motion.button key={cat} onClick={() => setActiveTab(cat)}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-1.5 px-6 py-2.5 rounded-full text-sm font-semibold border transition-all duration-200 ${
                activeTab === cat ? 'gradient-pink text-white border-transparent shadow-pink-soft' : 'bg-white text-gray-500 border-gray-200 hover:border-pink-300 hover:text-pink-500'
              }`}>
              {tabIcons[cat]} {cat}
            </motion.button>
          ))}
        </motion.section>

        {/* Accordion */}
        <section className="max-w-2xl mx-auto px-6 pb-16 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} className="flex flex-col gap-4"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}>
              {faqData[activeTab].map(({ q, a }, i) => <FAQItem key={q} q={q} a={a} index={i} />)}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Still have questions */}
        <section className="py-16 px-6 bg-pink-50 relative z-10">
          <motion.div className="max-w-lg mx-auto text-center flex flex-col items-center gap-5"
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <motion.div variants={scaleIn} className="w-12 h-12 bg-white rounded-2xl shadow-pink-card flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-pink-500" strokeWidth={2} />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold text-gray-900">Still have questions?</motion.h2>
            <motion.p variants={fadeUp} className="text-gray-400">We're here to help!</motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <motion.a href="tel:+919999999999" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="gradient-pink text-white font-semibold px-8 py-3.5 rounded-full shadow-pink-soft flex items-center gap-2">
                <Phone className="w-4 h-4" strokeWidth={2} /> Call Us
              </motion.a>
              <motion.a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="bg-[#25D366] text-white font-semibold px-8 py-3.5 rounded-full flex items-center gap-2 shadow-md">
                <MessageCircle className="w-4 h-4" strokeWidth={2} /> Chat on WhatsApp
              </motion.a>
            </motion.div>
          </motion.div>
        </section>

        {/* Final CTA */}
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
