import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Globe, Share, Send, MessageCircle } from 'lucide-react'

const quickLinks = [
  { to: '/stay',    label: 'Stay Details' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about',   label: 'About' },
  { to: '/faq',     label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

const socials = [
  { icon: Globe,         href: '#', label: 'Facebook',  color: 'hover:bg-blue-500' },
  { icon: Share,         href: '#', label: 'Instagram', color: 'hover:bg-pink-500' },
  { icon: Send,          href: '#', label: 'Twitter',   color: 'hover:bg-sky-500' },
  { icon: MessageCircle, href: '#', label: 'WhatsApp',  color: 'hover:bg-green-500' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <img src="/images/logo.png" alt="Meowbnb" className="h-8 w-auto brightness-0 invert" />
            <div>
              <p className="text-lg font-bold text-gradient-pink">Meowbnb</p>
              <p className="text-[10px] text-pink-400 uppercase tracking-widest">Luxury Cat Boarding</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            A loving, cage-free home for your cat while you're away. Personalized care, daily updates, and endless cuddles.
          </p>
          <div className="flex gap-2 mt-1">
            {socials.map(({ icon: Icon, href, label, color }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className={`w-9 h-9 bg-gray-800 ${color} rounded-full flex items-center justify-center transition-colors duration-200`}
              >
                <Icon className="w-4 h-4" strokeWidth={2} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-white mb-5">Quick Links</h4>
          <ul className="flex flex-col gap-3">
            {quickLinks.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-gray-400 hover:text-pink-400 text-sm transition-colors duration-200">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-white mb-5">Contact Us</h4>
          <ul className="flex flex-col gap-3 text-sm text-gray-400">
            <li>
              <a href="tel:+919999999999" className="flex items-center gap-2 hover:text-pink-400 transition-colors">
                <Phone className="w-4 h-4 text-pink-400 shrink-0" strokeWidth={2} />
                +91 99999 99999
              </a>
            </li>
            <li>
              <a href="mailto:hello@meowbnb.in" className="flex items-center gap-2 hover:text-pink-400 transition-colors">
                <Mail className="w-4 h-4 text-pink-400 shrink-0" strokeWidth={2} />
                hello@meowbnb.in
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" strokeWidth={2} />
              Bangalore, India
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 py-5 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Meowbnb. Made with 💖 for cats everywhere.
      </div>
    </footer>
  )
}
