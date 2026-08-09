import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Leaf, Users } from 'lucide-react'
import { IMPACT_STATS, RECENT_ACTIVITY } from '../data/mockData'

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-300 rounded-full blur-3xl" />
        </div>

        <nav className="relative z-10 max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Leaf className="w-6 h-6" />
            </div>
            <span className="font-bold text-xl">FoodRescue</span>
          </div>
          <Link to="/impact" className="text-sm text-white/80 hover:text-white transition-colors">
            View Impact →
          </Link>
        </nav>

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-12 pb-24 lg:pt-20 lg:pb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-brand-200 font-medium mb-4 fade-up">Turn surplus food into meals, not waste.</p>
              <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mb-6 fade-up fade-up-delay-1">
                Don't waste food.<br />
                <span className="text-brand-200">Rescue it.</span>
              </h1>
              <p className="text-lg text-white/80 mb-8 max-w-lg fade-up fade-up-delay-2">
                Connect surplus food with people who need it — quickly, locally, and responsibly.
              </p>
              <div className="flex flex-wrap gap-4 fade-up fade-up-delay-3">
                <Link
                  to="/role"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-brand-800 font-semibold rounded-xl hover:bg-brand-50 transition-colors shadow-lg"
                >
                  Donate Food <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/role"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 border border-white/30 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors"
                >
                  Find Food <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Impact visual */}
            <div className="hidden lg:block fade-up fade-up-delay-4">
              <div className="glass rounded-3xl p-8 text-gray-900">
                <p className="text-sm font-medium text-brand-600 mb-6">LIVE IMPACT</p>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-4xl font-bold text-brand-700">{IMPACT_STATS.mealsRescued.toLocaleString()}</p>
                    <p className="text-sm text-gray-500 mt-1">Meals Rescued</p>
                  </div>
                  <div>
                    <p className="text-4xl font-bold text-brand-700">{IMPACT_STATS.foodSavedKg} kg</p>
                    <p className="text-sm text-gray-500 mt-1">Food Saved</p>
                  </div>
                  <div>
                    <p className="text-4xl font-bold text-brand-700">{IMPACT_STATS.donations}</p>
                    <p className="text-sm text-gray-500 mt-1">Donations</p>
                  </div>
                  <div>
                    <p className="text-4xl font-bold text-brand-700">{IMPACT_STATS.successRate}%</p>
                    <p className="text-sm text-gray-500 mt-1">Success Rate</p>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-xs text-gray-400 mb-3">RECENT ACTIVITY</p>
                  {RECENT_ACTIVITY.slice(0, 2).map((a) => (
                    <div key={a.id} className="flex items-center gap-3 py-2 text-sm">
                      <span>🍱</span>
                      <div>
                        <p className="font-medium">{a.meals} meals from {a.source}</p>
                        <p className="text-gray-400 text-xs">📍 {a.distance}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How it works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: '🍱', title: 'Donors Post Surplus', desc: 'Restaurants, hostels, and events list extra food with pickup details.' },
            { icon: '🤖', title: 'AI Analyzes Food', desc: 'Smart analysis estimates servings, urgency, and category automatically.' },
            { icon: '🤝', title: 'Receivers Rescue', desc: 'NGOs and volunteers pick up food nearby before it goes to waste.' },
          ].map((f) => (
            <div key={f.title} className="text-center p-6">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-50 py-16">
        <div className="max-w-3xl mx-auto text-center px-6">
          <Heart className="w-10 h-10 text-brand-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Every meal rescued makes a difference</h2>
          <p className="text-gray-600 mb-8">Join the movement to reduce food waste and feed communities.</p>
          <Link
            to="/role"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-600 text-white font-semibold rounded-xl hover:bg-brand-700 transition-colors"
          >
            Get Started <Users className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
