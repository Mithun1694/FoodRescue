import { Scan, Sparkles } from 'lucide-react'

export default function LoadingScan({ imagePreview }) {
  return (
    <div className="flex flex-col items-center py-12">
      <div className="relative w-48 h-48 rounded-2xl overflow-hidden border-2 border-brand-200 mb-8">
        {imagePreview ? (
          <img src={imagePreview} alt="Analyzing" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-brand-50 flex items-center justify-center">
            <span className="text-5xl">🍛</span>
          </div>
        )}
        <div className="absolute inset-0 bg-brand-600/10" />
        <div className="absolute left-0 right-0 h-1 bg-brand-400 shadow-lg shadow-brand-400/50 scan-line" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full border-4 border-brand-200 border-t-brand-600 animate-spin" />
        </div>
      </div>

      <div className="flex items-center gap-2 text-brand-700 font-semibold text-lg mb-2">
        <Sparkles className="w-5 h-5 animate-pulse" />
        AI Food Analysis
      </div>
      <p className="text-gray-500 text-sm flex items-center gap-2">
        <Scan className="w-4 h-4" />
        Scanning and analyzing your food...
      </p>

      <div className="mt-8 space-y-3 w-full max-w-xs">
        {['Identifying food type', 'Estimating quantity', 'Calculating urgency'].map((step, i) => (
          <div key={step} className="flex items-center gap-3 text-sm text-gray-600 fade-up" style={{ animationDelay: `${i * 0.4}s` }}>
            <div className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
            {step}
          </div>
        ))}
      </div>
    </div>
  )
}
