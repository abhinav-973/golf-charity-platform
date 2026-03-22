import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Pricing() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-purple-800">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-200">
            Play golf, win prizes, support charity
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Monthly Plan */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold mb-2">Monthly</h2>
            <div className="mb-6">
              <span className="text-5xl font-bold">£10</span>
              <span className="text-gray-600">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                Enter unlimited scores
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                Monthly prize draws
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                Support your chosen charity
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                Win up to £10,000
              </li>
            </ul>
            <button className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:opacity-90 transition">
              Subscribe Monthly
            </button>
          </div>

          {/* Yearly Plan */}
          <div className="bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-2xl p-8 shadow-xl relative">
            <div className="absolute top-4 right-4 bg-orange-500 px-3 py-1 rounded-full text-sm font-semibold">
              Save £20
            </div>
            <h2 className="text-2xl font-bold mb-2">Yearly</h2>
            <div className="mb-6">
              <span className="text-5xl font-bold">£100</span>
              <span className="text-purple-100">/year</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2">
                <span className="text-green-300">✓</span>
                Everything in Monthly
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-300">✓</span>
                2 months free
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-300">✓</span>
                Priority support
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-300">✓</span>
                Exclusive events
              </li>
            </ul>
            <button className="w-full px-6 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition">
              Subscribe Yearly
            </button>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center mt-8">
          <Link to={user ? "/dashboard" : "/"} className="text-white hover:underline">
            ← Back to {user ? "Dashboard" : "Home"}
          </Link>
        </div>
      </div>
    </div>
  )
}