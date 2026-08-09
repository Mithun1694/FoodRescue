import { Link } from 'react-router-dom'
import { ArrowLeft, Globe, Leaf } from 'lucide-react'
import { RECENT_ACTIVITY, IMPACT_STATS } from '../data/mockData'
import { useDonations } from '../context/DonationContext'

export default function Impact() {
  const { stats } = useDonations()

  return (
    <div className="min-h-screen gradient-impact text-white">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8">
          <ArrowLeft className="w-4 h-4" /> Home
        </Link>

        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Leaf className="w-6 h-6 text-brand-300" />
            <span className="font-bold text-xl tracking-wider">FOODRESCUE</span>
          </div>
          <p className="text-white/60 text-sm">Turning waste into impact</p>
        </div>

        {/* Big stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <ImpactStat value={stats.mealsRescued.toLocaleString()} label="Meals Rescued" emoji="🍛" delay={0} />
          <ImpactStat value={`${stats.foodSavedKg} kg`} label="Food Saved" emoji="♻️" delay={1} />
          <ImpactStat value={stats.totalDonations} label="Donations" emoji="📦" delay={2} />
          <ImpactStat value={`${stats.successRate}%`} label="Successfully Rescued" emoji="✅" delay={3} />
        </div>

        {/* Environmental impact bar */}
        <div className="bg-white/10 backdrop-blur rounded-2xl p-8 mb-12 text-center fade-up fade-up-delay-4">
          <Globe className="w-12 h-12 text-brand-300 mx-auto mb-4 pulse-ring" />
          <h2 className="text-lg font-semibold mb-4">Estimated Environmental Impact</h2>
          <div className="max-w-md mx-auto">
            <div className="h-4 bg-white/10 rounded-full overflow-hidden mb-3">
              <div
                className="h-full bg-gradient-to-r from-brand-400 to-brand-300 rounded-full transition-all duration-1000"
                style={{ width: `${stats.successRate}%` }}
              />
            </div>
            <p className="text-3xl font-bold text-brand-300 mb-2">{stats.successRate}%</p>
            <p className="text-white/70 text-sm max-w-sm mx-auto">
              You're helping prevent perfectly usable food from becoming waste.
            </p>
          </div>
        </div>

        {/* Recent activity */}
        <div className="fade-up fade-up-delay-5">
          <h2 className="text-lg font-semibold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {RECENT_ACTIVITY.map((a) => (
              <div key={a.id} className="bg-white/10 backdrop-blur rounded-xl p-4 flex items-center gap-4">
                <span className="text-2xl">🍱</span>
                <div className="flex-1">
                  <p className="font-medium">{a.meals} meals rescued from {a.source}</p>
                  <p className="text-sm text-white/50">📍 {a.distance} away</p>
                </div>
                <div className="text-right">
                  <StatusBadge status={a.status} />
                  <p className="text-xs text-white/40 mt-1">{a.timeAgo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CO2 estimate */}
        <div className="mt-12 text-center text-white/50 text-sm">
          <p>Estimated CO₂ prevented: ~{(IMPACT_STATS.mealsRescued * 0.75).toFixed(0)} kg</p>
        </div>
      </div>
    </div>
  )
}

function ImpactStat({ value, label, emoji, delay }) {
  return (
    <div className={`text-center fade-up fade-up-delay-${delay + 1}`}>
      <p className="text-3xl mb-2">{emoji}</p>
      <p className="text-3xl lg:text-4xl font-bold">{value}</p>
      <p className="text-sm text-white/60 mt-1">{label}</p>
    </div>
  )
}

function StatusBadge({ status }) {
  const map = {
    distributed: { text: '✅ Distributed', color: 'text-green-300' },
    picked_up: { text: '🚗 Pickup completed', color: 'text-orange-300' },
    accepted: { text: '🤝 Accepted', color: 'text-blue-300' },
    available: { text: '🟢 Available', color: 'text-brand-300' },
  }
  const s = map[status] || map.available
  return <span className={`text-xs font-medium ${s.color}`}>{s.text}</span>
}
