import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, MapPin, Phone, Clock, Users, CheckCircle } from 'lucide-react'
import { STATUS_LABELS } from '../../data/mockData'
import { useDonations } from '../../context/DonationContext'

export default function PickupDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { donations, updateDonationStatus } = useDonations()
  const donation = donations.find((d) => d.id === id)

  if (!donation) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Donation not found</p>
      </div>
    )
  }

  const status = STATUS_LABELS[donation.status]
  const steps = ['available', 'accepted', 'picked_up', 'distributed']
  const currentIdx = steps.indexOf(donation.status)

  const advanceStatus = () => {
    const next = steps[currentIdx + 1]
    if (next) updateDonationStatus(donation.id, next)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-lg mx-auto px-6 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="h-48 bg-brand-50 flex items-center justify-center text-6xl">🍛</div>

          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{donation.foodName}</h1>
                <p className="text-gray-500">{donation.category}</p>
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${status.color}`}>
                {status.label}
              </span>
            </div>

            <div className="space-y-3 text-sm mb-6">
              <InfoRow icon={<Users className="w-4 h-4" />} label="Servings" value={`${donation.servings}`} />
              <InfoRow icon={<Clock className="w-4 h-4" />} label="Pickup before" value={donation.pickupBefore} />
              <InfoRow icon={<MapPin className="w-4 h-4" />} label="Location" value={donation.location} />
              <InfoRow icon={<Phone className="w-4 h-4" />} label="Contact" value={donation.contact} />
            </div>

            {/* Status timeline */}
            <div className="mb-6">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-3">Status</p>
              <div className="flex items-center gap-1">
                {steps.map((step, i) => (
                  <div key={step} className="flex-1 flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                      i <= currentIdx ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-400'
                    }`}>
                      {i <= currentIdx ? <CheckCircle className="w-4 h-4" /> : i + 1}
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1 text-center">{STATUS_LABELS[step].label}</p>
                  </div>
                ))}
              </div>
            </div>

            {currentIdx < steps.length - 1 && (
              <button
                onClick={advanceStatus}
                className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl transition-colors"
              >
                Mark as {STATUS_LABELS[steps[currentIdx + 1]].label}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 text-gray-600">
      <span className="text-brand-500">{icon}</span>
      <span className="text-gray-400 w-24">{label}</span>
      <span className="font-medium text-gray-900">{value}</span>
    </div>
  )
}
