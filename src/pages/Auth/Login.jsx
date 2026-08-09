import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { login } = useAuth()
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      await login(email, password)
      // Decide redirect based on stored role or user profile
      const role = localStorage.getItem('foodrescue_role')
      if (role === 'donor') navigate('/donor')
      else if (role === 'receiver') navigate('/receiver')
      else navigate('/role')
    } catch (err) {
      setError(err.message || 'Login failed')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow">
        <h1 className="text-2xl font-bold mb-4">Login</h1>
        {error && <div className="text-red-600 mb-3">{error}</div>}
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" className="mt-1 w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} required type="password" className="mt-1 w-full border px-3 py-2 rounded" />
          </div>
          <button className="w-full bg-brand-600 text-white py-2 rounded">Sign in</button>
        </form>
        <p className="text-sm text-gray-500 mt-4">Don't have an account? <Link to="/signup" className="text-brand-600">Sign up</Link></p>
      </div>
    </div>
  )
}
