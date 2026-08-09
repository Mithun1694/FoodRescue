import { MapPin, Clock, Users, Leaf } from 'lucide-react'
import { STATUS_LABELS } from '../data/mockData'

export default function DonationCard({ donation, onAction, actionLabel, showDistance = false }) {
  const status = STATUS_LABELS[donation.status] || STATUS_LABELS.available

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center text-2xl">
              🍛
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{donation.foodName}</h3>
              <p className="text-sm text-gray-500">{donation.category}</p>
            </div>
          </div>
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${status.color}`}>
            {status.label}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <Users className="w-4 h-4 text-brand-500" />
            {donation.servings} servings
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-4 h-4 text-warm" />
            Before {donation.pickupBefore}
          </div>
          {showDistance && (
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-4 h-4 text-brand-500" />
              {donation.distance} km away
            </div>
          )}
          <div className="flex items-center gap-2 text-gray-600">
            <Leaf className="w-4 h-4 text-brand-500" />
            {donation.isVegetarian ? 'Vegetarian' : 'Non-Veg'}
          </div>
        </div>

        {donation.location && (
          <p className="mt-3 text-xs text-gray-400 flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {donation.location}
          </p>
        )}

        {onAction && actionLabel && donation.status === 'available' && (
          <button
            onClick={() => onAction(donation)}
            className="mt-4 w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-xl transition-colors"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  )
}

export function StatCard({ label, value, icon, color = 'brand' }) {
  const colors = {
    brand: 'bg-brand-50 text-brand-600',
    blue: 'bg-blue-50 text-blue-600',
    orange: 'bg-orange-50 text-orange-600',
    purple: 'bg-purple-50 text-purple-600',
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[color]}`}>
          {icon}
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{label}</p>
        </div>
      </div>
    </div>
  )
}
