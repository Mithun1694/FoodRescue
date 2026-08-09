import DonorLayout from '../../components/DonorLayout'
import DonationCard from '../../components/DonationCard'
import { useDonations } from '../../context/DonationContext'

export default function PickupRequests() {
  const { donations } = useDonations()
  const requests = donations.filter((d) => d.status === 'accepted' || d.status === 'picked_up')

  return (
    <DonorLayout>
      <div className="max-w-3xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Pickup Requests</h1>
        <p className="text-gray-500 mb-8">{requests.length} active pickup requests</p>
        {requests.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <p className="text-gray-400">No pickup requests yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map((d) => <DonationCard key={d.id} donation={d} />)}
          </div>
        )}
      </div>
    </DonorLayout>
  )
}
