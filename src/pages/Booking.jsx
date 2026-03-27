import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  UserRound, Phone, Mail, MapPin, PawPrint, CalendarDays,
  Clock, CreditCard, MessageCircle, BadgeCheck, Lock, ArrowRight,
  Smartphone, Banknote, Heart, Zap,
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { fadeUp, fadeRight, staggerContainer, scaleIn, viewportOnce } from '../hooks/useAnimations'

const PRICE = 999

function SectionHeader({ icon: Icon, iconBg, iconColor, title }) {
  return (
    <div className="flex items-center justify-between bg-pink-50 border border-pink-100 rounded-2xl px-5 py-3 mb-5">
      <div className="flex items-center gap-2.5 text-pink-600 font-semibold text-sm">
        <div className={`w-7 h-7 ${iconBg} rounded-lg flex items-center justify-center`}>
          <Icon className={`w-3.5 h-3.5 ${iconColor}`} strokeWidth={2.5} />
        </div>
        {title}
      </div>
      <span className="text-pink-200 text-sm">
        <PawPrint className="w-3.5 h-3.5 text-pink-300" strokeWidth={2} />
      </span>
    </div>
  )
}

function InputField({ label, id, icon: Icon, type = 'text', placeholder = '', className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && <label htmlFor={id} className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</label>}
      <div className="relative">
        <input id={id} type={type} placeholder={placeholder}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all pr-10"
          {...props} />
        {Icon && <Icon className="w-4 h-4 text-pink-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2} />}
      </div>
    </div>
  )
}

function SelectField({ label, id, icon: Icon, options, className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && <label htmlFor={id} className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</label>}
      <div className="relative">
        <select id={id} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent bg-white appearance-none transition-all pr-10" {...props}>
          <option value="">Select</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        {Icon && <Icon className="w-4 h-4 text-pink-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2} />}
      </div>
    </div>
  )
}

function SummaryCard({ checkin, checkout, nights, total }) {
  const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'
  return (
    <motion.div
      className="bg-white rounded-3xl shadow-pink-soft border border-pink-100 p-6 flex flex-col gap-5 sticky top-24"
      variants={fadeRight} initial="hidden" animate="visible"
    >
      <h2 className="text-lg font-bold text-gray-900">Booking Summary</h2>
      <motion.div className="rounded-2xl overflow-hidden h-44 bg-pink-100"
        initial={{ scale: 1.05, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3, duration: 0.7 }}>
        <img src="https://images.unsplash.com/photo-1574158622682-e40e69881006?w=700&q=80" alt="Cat on pink bed" className="w-full h-full object-cover" />
      </motion.div>
      <div>
        <p className="font-bold text-gray-900 text-sm leading-snug">Luxury Cage-Free Cat Stay in Pune <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-300 inline" strokeWidth={1.5} /></p>
        <p className="text-pink-500 font-semibold text-sm mt-0.5">₹{PRICE.toLocaleString('en-IN')} <span className="text-gray-400 font-normal">/ Per Night</span></p>
      </div>
      <div className="flex flex-col gap-3 py-4 border-t border-b border-gray-100">
        {[
          { icon: CalendarDays, label: 'Check-In',  val: fmt(checkin) },
          { icon: CalendarDays, label: 'Check-Out', val: fmt(checkout) },
          { icon: Clock,        label: 'Duration',  val: nights > 0 ? `${nights} Night${nights > 1 ? 's' : ''} Stay` : '—' },
        ].map(({ icon: Icon, label, val }) => (
          <div key={label} className="flex items-center gap-3 text-sm">
            <Icon className="w-4 h-4 text-pink-400 shrink-0" strokeWidth={2} />
            <span className="text-gray-400">{label}:</span>
            <span className="font-medium text-gray-700">{val}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-700">Total Cost:</span>
        <span className="text-xl font-bold text-pink-500">₹{total.toLocaleString('en-IN')} <span className="text-xs font-normal text-gray-400">INR</span></span>
      </div>
      <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
        {[{ icon: BadgeCheck, text: 'Free Cancellation' }, { icon: Lock, text: 'Secure Payment' }].map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2 text-xs text-gray-500">
            <span className="w-6 h-6 bg-pink-50 rounded-full flex items-center justify-center">
              <Icon className="w-3.5 h-3.5 text-pink-400" strokeWidth={2} />
            </span>
            {text}
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default function Booking() {
  const [checkin, setCheckin]     = useState('')
  const [checkout, setCheckout]   = useState('')
  const [payment, setPayment]     = useState('UPI')
  const [agreed, setAgreed]       = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const nights = checkin && checkout ? Math.max(0, Math.round((new Date(checkout) - new Date(checkin)) / 86400000)) : 0
  const total  = nights * PRICE

  const paymentMethods = [
    { id: 'UPI',         icon: <Smartphone className="w-4 h-4" strokeWidth={2} />, label: 'UPI' },
    { id: 'Credit Card', icon: <CreditCard  className="w-4 h-4" strokeWidth={2} />, label: 'Credit Card' },
    { id: 'Cash',        icon: <Banknote    className="w-4 h-4" strokeWidth={2} />, label: 'Cash' },
  ]

  const formSections = [
    { delay: 0.1 }, { delay: 0.2 }, { delay: 0.3 }, { delay: 0.4 },
  ]

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-50 relative overflow-hidden">
        <span className="absolute top-20 left-6 opacity-[0.04] select-none pointer-events-none">
          <PawPrint className="w-14 h-14 text-pink-400" strokeWidth={1} />
        </span>
        <span className="absolute top-1/3 left-4 opacity-[0.04] select-none pointer-events-none">
          <Heart className="w-10 h-10 text-pink-400" strokeWidth={1} />
        </span>
        <span className="absolute bottom-40 left-8 opacity-[0.04] select-none pointer-events-none">
          <PawPrint className="w-12 h-12 text-pink-400" strokeWidth={1} />
        </span>
        <span className="absolute top-16 right-8 opacity-[0.04] select-none pointer-events-none">
          <Heart className="w-12 h-12 text-pink-400" strokeWidth={1} />
        </span>

        <div className="max-w-7xl mx-auto px-6 py-12">
          <motion.div className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="w-10 h-10 gradient-pink rounded-xl flex items-center justify-center shadow-pink-soft">
              <CalendarDays className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Complete Your Booking</h1>
          </motion.div>

          {submitted ? (
            <motion.div className="max-w-lg mx-auto bg-white rounded-3xl shadow-pink-soft border border-pink-100 p-12 text-center flex flex-col items-center gap-5"
              initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
              <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center">
                <BadgeCheck className="w-8 h-8 text-pink-500" strokeWidth={2} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Booking Confirmed!</h2>
              <p className="text-gray-500">We'll reach out shortly to confirm your cat's stay. Get ready for a royal experience!</p>
              <motion.button onClick={() => setSubmitted(false)} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="gradient-pink text-white font-semibold px-8 py-3 rounded-full shadow-pink-soft flex items-center gap-2">
                <CalendarDays className="w-4 h-4" strokeWidth={2} /> Book Another Stay
              </motion.button>
            </motion.div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (agreed) setSubmitted(true) }}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Form */}
                <div className="lg:col-span-2 flex flex-col gap-8">

                  {/* Guest Info */}
                  <motion.div className="bg-white rounded-3xl shadow-pink-card border border-pink-100 p-7"
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}>
                    <SectionHeader icon={UserRound} iconBg="bg-pink-100" iconColor="text-pink-500" title="Guest Information" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <InputField label="Full Name"     id="fname"   icon={UserRound} placeholder="Jane Doe" />
                      <InputField label="Phone Number"  id="phone"   icon={Phone}     type="tel" placeholder="+91 98765 43210" />
                      <InputField label="Email Address" id="email"   icon={Mail}      type="email" placeholder="you@example.com" className="sm:col-span-2" />
                      <InputField label="Full Address"  id="address" icon={MapPin}    placeholder="123, Street, City" className="sm:col-span-2" />
                    </div>
                  </motion.div>

                  {/* Pet Details */}
                  <motion.div className="bg-white rounded-3xl shadow-pink-card border border-pink-100 p-7"
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
                    <SectionHeader icon={PawPrint} iconBg="bg-rose-100" iconColor="text-rose-500" title="Pet Details" />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
                      <InputField label="Pet's Name" id="petname" icon={PawPrint} placeholder="e.g. Luna" />
                      <SelectField label="Pet Age" id="petage" icon={Clock} options={['< 1 Year','1 Year','2 Years','3 Years','4 Years','5+ Years']} />
                      <SelectField label="Breed"   id="breed"  icon={PawPrint} options={['Persian','Siamese','Maine Coon','Bengal','Ragdoll','British Shorthair','Other']} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="instructions" className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Special Instructions</label>
                      <textarea id="instructions" rows={3} placeholder="Any dietary needs, medical conditions, or special care instructions..."
                        className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent resize-none transition-all" />
                    </div>
                  </motion.div>

                  {/* Booking Dates */}
                  <motion.div className="bg-white rounded-3xl shadow-pink-card border border-pink-100 p-7"
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
                    <SectionHeader icon={CalendarDays} iconBg="bg-sky-100" iconColor="text-sky-500" title="Booking Dates" />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <InputField label="Check-In"  id="checkin"  icon={CalendarDays} type="date" value={checkin}  onChange={(e) => setCheckin(e.target.value)} />
                      <InputField label="Check-Out" id="checkout" icon={CalendarDays} type="date" value={checkout} onChange={(e) => setCheckout(e.target.value)} />
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-pink-400" strokeWidth={2} /> Duration
                        </label>
                        <motion.div
                          className="border border-pink-200 bg-pink-50 rounded-xl px-4 py-3 text-sm font-medium text-pink-500 flex items-center gap-2"
                          animate={{ scale: nights > 0 ? [1, 1.04, 1] : 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Clock className="w-4 h-4 text-pink-400" strokeWidth={2} />
                          {nights > 0 ? `${nights} Night${nights > 1 ? 's' : ''}` : 'Select dates'}
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Payment */}
                  <motion.div className="bg-white rounded-3xl shadow-pink-card border border-pink-100 p-7"
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }}>
                    <SectionHeader icon={CreditCard} iconBg="bg-purple-100" iconColor="text-purple-500" title="Payment Details" />
                    <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-100">
                      <span className="text-sm text-gray-500">₹{PRICE.toLocaleString('en-IN')} × {nights > 0 ? `${nights} Night${nights > 1 ? 's' : ''}` : '0 Nights'}</span>
                      <span className="text-base font-bold text-gray-900">Total: <span className="text-pink-500">₹{total.toLocaleString('en-IN')} INR</span></span>
                    </div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Payment Method</p>
                    <div className="flex gap-3 flex-wrap mb-6">
                      {paymentMethods.map(({ id, icon, label }) => (
                        <motion.button key={id} type="button" onClick={() => setPayment(id)}
                          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border-2 transition-all duration-200 ${payment === id ? 'gradient-pink text-white border-transparent shadow-pink-soft' : 'border-gray-200 text-gray-500 hover:border-pink-300 hover:text-pink-500'}`}>
                          {icon} {label}
                        </motion.button>
                      ))}
                    </div>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <motion.div onClick={() => setAgreed(!agreed)}
                        animate={{ backgroundColor: agreed ? '#FF5A8A' : '#fff', borderColor: agreed ? '#FF5A8A' : '#d1d5db' }}
                        className="w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0">
                        {agreed && <BadgeCheck className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                      </motion.div>
                      <span className="text-sm text-gray-600">I agree to the house rules</span>
                    </label>
                    <motion.button type="submit" disabled={!agreed}
                      whileHover={agreed ? { scale: 1.02 } : {}}
                      whileTap={agreed ? { scale: 0.98 } : {}}
                      className={`mt-6 w-full py-4 rounded-2xl font-bold text-base transition-all duration-200 flex items-center justify-center gap-2 ${agreed ? 'gradient-pink text-white shadow-pink-soft hover:shadow-pink-hover' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                      Confirm Booking <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                    </motion.button>
                  </motion.div>
                </div>

                {/* Right Summary */}
                <div className="lg:col-span-1">
                  <SummaryCard checkin={checkin} checkout={checkout} nights={nights} total={total} />
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}
