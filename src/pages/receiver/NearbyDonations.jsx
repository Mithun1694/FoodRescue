import { Link } from 'react-router-dom'
import { ArrowLeft, MapPin } from 'lucide-react'
import DonationCard from '../../components/DonationCard'
import { useDonations } from '../../context/DonationContext'

export default function NearbyDonations() {
  const { donations, acceptDonation } = useDonations()
  const available = donations.filter((d) => d.status === 'available' || d.status === 'accepted')

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 lg:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-gray-500 hover:text-gray-700">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Available Near You</h1>
              <p className="text-sm text-gray-500">{available.length} donations nearby</p>
            </div>
          </div>
          <Link to="/impact" className="text-sm text-brand-600 font-medium hover:underline">Impact →</Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-4 lg:p-8">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Map placeholder */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden sticky top-24">
              <div className="h-64 lg:h-[500px] bg-gradient-to-br from-brand-100 to-brand-200 relative flex items-center justify-center">
                <div className="absolute inset-0 opacity-20">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-8 h-8 rounded-full bg-brand-600/30 border-2 border-brand-600 flex items-center justify-center text-xs"
                      style={{ top: `${20 + i * 12}%`, left: `${15 + i * 10}%` }}
                    >
                      📍
                    </div>
                  ))}
                </div>
                <div className="text-center z-10">
                  <MapPin className="w-10 h-10 text-brand-600 mx-auto mb-2" />
                  <p className="text-sm text-brand-700 font-medium">Map View</p>
                  <p className="text-xs text-brand-600/70">Donations shown as pins</p>
                </div>
              </div>
            </div>
          </div>

          {/* Feed */}
          <div className="lg:col-span-3 order-1 lg:order-2 space-y-4">
            {available.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                <p className="text-4xl mb-4">🍽️</p>
                <p className="text-gray-500">No donations available right now. Check back soon!</p>
              </div>
            ) : (
              available.map((d) => (
                <DonationCard
                  key={d.id}
                  donation={d}
                  showDistance
                  actionLabel="Rescue Food"
                  onAction={(donation) => acceptDonation(donation.id)}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
