import { useNavigate } from 'react-router-dom'
import { CalendarDays, UserRound, Search, Zap } from 'lucide-react'

const inputClass =
  'w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all'

export default function BookingBox() {
  const navigate = useNavigate()

  return (
    <div className="bg-white rounded-2xl shadow-pink-soft border border-pink-100 p-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">

        {/* Check-in */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5 text-pink-400" strokeWidth={2} />
            Check-in
          </label>
          <input type="date" className={inputClass} />
        </div>

        {/* Check-out */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5 text-pink-400" strokeWidth={2} />
            Check-out
          </label>
          <input type="date" className={inputClass} />
        </div>

        {/* Cat name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
            <UserRound className="w-3.5 h-3.5 text-pink-400" strokeWidth={2} />
            Your Cat's Name
          </label>
          <input type="text" placeholder="e.g., Luna" className={inputClass} />
        </div>
      </div>

      <button
        onClick={() => navigate('/booking')}
        className="w-full gradient-pink text-white font-semibold py-3.5 rounded-xl shadow-pink-soft hover:shadow-pink-hover transition-all duration-200 flex items-center justify-center gap-2"
      >
        <Search className="w-4 h-4" strokeWidth={2.5} />
        Check Availability & Book Now
      </button>

    </div>
  )
}
