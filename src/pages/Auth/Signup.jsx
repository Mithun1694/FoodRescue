import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('donor')
  const [error, setError] = useState(null)
  const { signup } = useAuth()
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      await signup(email, password, name, role)
      // persist role locally for redirection and DonationContext
      localStorage.setItem('foodrescue_role', role)
      // After signup, redirect to role dashboard
      if (role === 'donor') navigate('/donor')
      else navigate('/receiver')
    } catch (err) {
      setError(err.message || 'Signup failed')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow">
        <h1 className="text-2xl font-bold mb-4">Sign up</h1>
        {error && <div className="text-red-600 mb-3">{error}</div>}
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">Full name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" className="mt-1 w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} required type="password" className="mt-1 w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} className="mt-1 w-full border px-3 py-2 rounded">
              <option value="donor">Donor</option>
              <option value="receiver">Receiver</option>
            </select>
          </div>
          <button className="w-full bg-brand-600 text-white py-2 rounded">Create account</button>
        </form>
        <p className="text-sm text-gray-500 mt-4">Already have an account? <Link to="/login" className="text-brand-600">Sign in</Link></p>
      </div>
    </div>
  )
}
