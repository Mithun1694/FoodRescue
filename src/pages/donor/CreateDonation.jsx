import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, Sparkles, MapPin, Clock } from 'lucide-react'
import DonorLayout from '../../components/DonorLayout'
import { FOOD_CATEGORIES } from '../../data/mockData'
import { useDonations } from '../../context/DonationContext'

export default function CreateDonation() {
  const navigate = useNavigate()
  const fileRef = useRef(null)
  const { setPendingDonation } = useDonations()

  const [form, setForm] = useState({
    foodName: '',
    category: 'Cooked Meal',
    servings: '',
    preparedAt: '',
    pickupBefore: '',
    location: '',
    isVegetarian: true,
    description: '',
  })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [dragOver, setDragOver] = useState(false)

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const handleFile = (file) => {
    if (!file?.type.startsWith('image/')) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    handleFile(e.dataTransfer.files[0])
  }

  const handleAnalyze = () => {
    setPendingDonation({ ...form, imageFile, imagePreview })
    navigate('/donor/analyze')
  }

  return (
    <DonorLayout>
      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Create Food Donation</h1>
        <p className="text-gray-500 mb-8">Fill in the details and let AI help analyze your food</p>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
          {/* Image upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Food Image</label>
            <div
              onClick={() => fileRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                dragOver ? 'border-brand-400 bg-brand-50' : 'border-gray-200 hover:border-brand-300'
              }`}
            >
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="max-h-48 mx-auto rounded-lg object-cover" />
              ) : (
                <>
                  <Upload className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">Drag & drop or click to upload</p>
                </>
              )}
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Food Name</label>
            <input
              type="text"
              value={form.foodName}
              onChange={(e) => update('foodName', e.target.value)}
              placeholder="e.g. Vegetable Rice"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
              <select
                value={form.category}
                onChange={(e) => update('category', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
              >
                {FOOD_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Servings</label>
              <input
                type="number"
                value={form.servings}
                onChange={(e) => update('servings', e.target.value)}
                placeholder="40"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                <Clock className="w-4 h-4 inline mr-1" /> Prepared At
              </label>
              <input
                type="text"
                value={form.preparedAt}
                onChange={(e) => update('preparedAt', e.target.value)}
                placeholder="2:30 PM"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                <Clock className="w-4 h-4 inline mr-1" /> Pickup Before
              </label>
              <input
                type="text"
                value={form.pickupBefore}
                onChange={(e) => update('pickupBefore', e.target.value)}
                placeholder="5:00 PM"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              <MapPin className="w-4 h-4 inline mr-1" /> Location
            </label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => update('location', e.target.value)}
              placeholder="ABC Hostel, Block A"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>

          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" checked={form.isVegetarian} onChange={() => update('isVegetarian', true)} className="accent-brand-600" />
              <span className="text-sm">Vegetarian</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" checked={!form.isVegetarian} onChange={() => update('isVegetarian', false)} className="accent-brand-600" />
              <span className="text-sm">Non-Vegetarian</span>
            </label>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={handleAnalyze}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-brand-600 to-brand-500 text-white font-semibold rounded-xl hover:from-brand-700 hover:to-brand-600 transition-all shadow-md"
            >
              <Sparkles className="w-5 h-5" /> Analyze with AI
            </button>
          </div>
        </div>
      </div>
    </DonorLayout>
  )
}
