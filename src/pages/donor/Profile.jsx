import DonorLayout from '../../components/DonorLayout'
import { User, Mail, MapPin, Phone } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function Profile() {
  const { user } = useAuth()

  return (
    <DonorLayout>
      <div className="max-w-lg">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Profile</h1>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center">
              <User className="w-8 h-8 text-brand-600" />
            </div>
            <div>
              <h2 className="font-semibold text-lg">{user?.name || user?.email || 'Guest'}</h2>
              <p className="text-sm text-gray-500">{user?.role ? (user.role === 'donor' ? 'Food Donor' : 'Receiver') : 'Account'}</p>
            </div>
          </div>
          <div className="space-y-4 text-sm">
            <ProfileRow icon={<Mail className="w-4 h-4" />} label="Email" value={user?.email || '—'} />
            <ProfileRow icon={<Phone className="w-4 h-4" />} label="Phone" value="+91 98765 43210" />
            <ProfileRow icon={<MapPin className="w-4 h-4" />} label="Location" value="Bangalore, India" />
          </div>
        </div>
      </div>
    </DonorLayout>
  )
}

function ProfileRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
      <span className="text-brand-500">{icon}</span>
      <span className="text-gray-400 w-20">{label}</span>
      <span className="text-gray-900">{value}</span>
    </div>
  )
}
