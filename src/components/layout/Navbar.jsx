import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Phone, CalendarDays, Menu, X } from 'lucide-react'

const links = [
  { to: '/',        label: 'Home' },
  { to: '/stay',    label: 'Our Stay' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about',   label: 'About' },
  { to: '/faq',     label: 'FAQs' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-white border-b border-pink-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img src="/favicon.svg" alt="Meowbnb logo" className="w-8 h-8" />
          <div className="leading-tight">
            <span className="text-xl font-bold text-gradient-pink">Meowbnb</span>
            <p className="text-[10px] text-pink-400 font-medium tracking-widest uppercase -mt-0.5">Luxury Cat Boarding</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-7">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-pink-500' : 'text-gray-500 hover:text-pink-500'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right */}
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+919999999999" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-pink-500 transition-colors">
            <Phone className="w-4 h-4 text-pink-400" strokeWidth={2} />
            +91 99999 99999
          </a>
          <Link
            to="/booking"
            className="gradient-pink text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-pink-soft hover:shadow-pink-hover transition-all duration-200 flex items-center gap-2"
          >
            <CalendarDays className="w-4 h-4" strokeWidth={2} />
            Book Now
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-pink-500" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open
            ? <X className="w-6 h-6" strokeWidth={2.5} />
            : <Menu className="w-6 h-6" strokeWidth={2.5} />
          }
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-pink-100 px-6 pb-5">
          <ul className="flex flex-col gap-4 mt-4">
            {links.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} onClick={() => setOpen(false)} className="text-gray-600 hover:text-pink-500 font-medium">
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to="/booking"
            onClick={() => setOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 gradient-pink text-white font-semibold py-3 rounded-full shadow-pink-soft"
          >
            <CalendarDays className="w-4 h-4" strokeWidth={2} />
            Book Now
          </Link>
        </div>
      )}
    </nav>
  )
}
