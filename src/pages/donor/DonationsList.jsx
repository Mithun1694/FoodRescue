import DonorLayout from '../../components/DonorLayout'
import DonationCard from '../../components/DonationCard'
import { useDonations } from '../../context/DonationContext'

export default function DonationsList() {
  const { donations } = useDonations()

  return (
    <DonorLayout>
      <div className="max-w-3xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">All Donations</h1>
        <p className="text-gray-500 mb-8">{donations.length} total donations</p>
        <div className="space-y-4">
          {donations.map((d) => <DonationCard key={d.id} donation={d} />)}
        </div>
      </div>
    </DonorLayout>
  )
}
