import { Link } from 'react-router-dom'
import { Plus, Package, CheckCircle, Utensils } from 'lucide-react'
import DonorLayout from '../../components/DonorLayout'
import DonationCard, { StatCard } from '../../components/DonationCard'
import { useDonations } from '../../context/DonationContext'

export default function DonorDashboard() {
  const { donations, stats } = useDonations()
  const recent = donations.slice(0, 5)

  return (
    <DonorLayout>
      <div className="max-w-5xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome back 👋</h1>
        <p className="text-gray-500 mb-8">Here's an overview of your food rescue activity</p>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <StatCard label="Meals Donated" value={stats.mealsRescued.toLocaleString()} icon={<Utensils className="w-5 h-5" />} />
          <StatCard label="Active Donations" value={stats.active} icon={<Package className="w-5 h-5" />} color="blue" />
          <StatCard label="Completed Pickups" value={stats.completed} icon={<CheckCircle className="w-5 h-5" />} color="orange" />
        </div>

        <Link
          to="/donor/create"
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl transition-colors mb-8"
        >
          <Plus className="w-5 h-5" /> Create Donation
        </Link>

        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Donations</h2>
        <div className="space-y-4">
          {recent.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
              <p className="text-gray-400 mb-4">No donations yet</p>
              <Link to="/donor/create" className="text-brand-600 font-medium hover:underline">
                Create your first donation →
              </Link>
            </div>
          ) : (
            recent.map((d) => <DonationCard key={d.id} donation={d} />)
          )}
        </div>
      </div>
    </DonorLayout>
  )
}
