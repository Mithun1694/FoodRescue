import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, AlertTriangle, Sparkles, ArrowLeft } from 'lucide-react'
import LoadingScan from '../../components/LoadingScan'
import { analyzeFood } from '../../services/aiAnalysis'
import { useDonations } from '../../context/DonationContext'

export default function AIAnalysis() {
  const navigate = useNavigate()
  const { pendingDonation, setPendingDonation, setAiResult, aiResult, addDonation } = useDonations()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!pendingDonation) {
      navigate('/donor/create')
      return
    }

    if (aiResult) {
      setLoading(false)
      return
    }

    analyzeFood({
      imageFile: pendingDonation.imageFile,
      foodName: pendingDonation.foodName,
      description: pendingDonation.description,
      pickupBefore: pendingDonation.pickupBefore,
    }).then((result) => {
      setAiResult(result)
      setLoading(false)
    })
  }, [pendingDonation, aiResult, navigate, setAiResult])

  const handleConfirm = async () => {
    const donation = {
      ...pendingDonation,
      foodName: aiResult.foodName,
      servings: aiResult.estimatedServings,
      category: aiResult.category,
      isVegetarian: aiResult.isVegetarian,
      description: aiResult.description,
      imageUrl: pendingDonation.imagePreview,
    }
    await addDonation(donation)
    setPendingDonation(null)
    setAiResult(null)
    navigate('/donor')
  }

  if (!pendingDonation) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-lg mx-auto px-6 py-8">
        <button onClick={() => navigate('/donor/create')} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          {loading ? (
            <LoadingScan imagePreview={pendingDonation.imagePreview} />
          ) : (
            <>
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 text-brand-700 font-bold text-xl mb-2">
                  <Sparkles className="w-6 h-6" />
                  AI FOOD ANALYSIS
                </div>
              </div>

              {pendingDonation.imagePreview && (
                <img src={pendingDonation.imagePreview} alt="Food" className="w-full h-48 object-cover rounded-xl mb-6" />
              )}

              <div className="space-y-4">
                <ResultRow icon={<CheckCircle className="w-5 h-5 text-brand-500" />} label="Food identified" value={aiResult.foodName} />
                <ResultRow icon={<CheckCircle className="w-5 h-5 text-brand-500" />} label="Estimated quantity" value={`~${aiResult.estimatedServings} servings`} />
                <ResultRow
                  icon={<AlertTriangle className={`w-5 h-5 ${aiResult.urgency === 'high' ? 'text-red-500' : aiResult.urgency === 'medium' ? 'text-orange-500' : 'text-yellow-500'}`} />}
                  label="Urgency"
                  value={
                    <span className={`font-bold ${aiResult.urgency === 'high' ? 'text-red-600' : aiResult.urgency === 'medium' ? 'text-orange-600' : 'text-yellow-600'}`}>
                      {aiResult.urgencyLabel.toUpperCase()} — {aiResult.urgencyMessage}
                    </span>
                  }
                />
                <ResultRow icon={<CheckCircle className="w-5 h-5 text-brand-500" />} label="Recommended pickup" value={`Before ${pendingDonation.pickupBefore || 'ASAP'}`} />
                <ResultRow icon={<CheckCircle className="w-5 h-5 text-brand-500" />} label="Food category" value={aiResult.category} />
              </div>

              <div className="mt-6 p-4 bg-brand-50 rounded-xl">
                <p className="text-sm text-brand-800">{aiResult.description}</p>
              </div>

              <button
                onClick={handleConfirm}
                className="mt-6 w-full py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl transition-colors"
              >
                Confirm Donation
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function ResultRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 fade-up">
      {icon}
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-wide">{label}</p>
        <p className="font-medium text-gray-900">{value}</p>
      </div>
    </div>
  )
}
