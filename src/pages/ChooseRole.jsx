import { useNavigate } from 'react-router-dom'
import { ArrowLeft, HandHeart, UtensilsCrossed } from 'lucide-react'
import { useDonations } from '../context/DonationContext'

export default function ChooseRole() {
  const navigate = useNavigate()
  const { setRole } = useDonations()

  const selectRole = (role) => {
    setRole(role)
    navigate(role === 'donor' ? '/donor' : '/receiver')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="p-6">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 pb-20">
        <div className="max-w-2xl w-full">
          <h1 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-3">Who are you?</h1>
          <p className="text-gray-500 text-center mb-12">Choose your role to get started</p>

          <div className="grid sm:grid-cols-2 gap-6">
            <button
              onClick={() => selectRole('donor')}
              className="group bg-white rounded-2xl border-2 border-gray-100 p-8 text-left hover:border-brand-400 hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-50 group-hover:bg-brand-100 flex items-center justify-center mb-5 transition-colors">
                <UtensilsCrossed className="w-7 h-7 text-brand-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Food Donor</h2>
              <p className="text-gray-500 text-sm">I have surplus food to donate from my restaurant, hostel, or event.</p>
            </button>

            <button
              onClick={() => selectRole('receiver')}
              className="group bg-white rounded-2xl border-2 border-gray-100 p-8 text-left hover:border-brand-400 hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-50 group-hover:bg-blue-100 flex items-center justify-center mb-5 transition-colors">
                <HandHeart className="w-7 h-7 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Receiver</h2>
              <p className="text-gray-500 text-sm">I'm an NGO or volunteer who wants to rescue surplus food nearby.</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
