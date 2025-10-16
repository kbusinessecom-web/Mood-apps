import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../../store/slices/authSlice'
import api from '../../lib/api'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await api.post('/auth/login', { email, password })
      dispatch(setCredentials(response.data))
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur de connexion')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-sage-800">Connexion</h2>
      {error && <div className="bg-critical/10 text-critical p-3 rounded">{error}</div>}
      <div>
        <label className="block text-sm font-medium text-beige-700">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input-field mt-1"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-beige-700">Mot de passe</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input-field mt-1"
          required
        />
      </div>
      <button type="submit" className="btn-primary w-full">Se connecter</button>
      <p className="text-center text-sm">
        Pas de compte ?{' '}
        <Link to="/register" className="text-sage-600 hover:underline">S'inscrire</Link>
      </p>
    </form>
  )
}
