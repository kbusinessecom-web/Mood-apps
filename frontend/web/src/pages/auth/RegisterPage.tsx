import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../../lib/api'

export default function RegisterPage() {
  const [formData, setFormData] = useState({ email: '', password: '', name: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api.post('/auth/register', formData)
      navigate('/onboarding')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur inscription')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-sage-800">Inscription</h2>
      {error && <div className="bg-critical/10 text-critical p-3 rounded">{error}</div>}
      <div>
        <label className="block text-sm font-medium text-beige-700">Nom</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="input-field mt-1"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-beige-700">Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="input-field mt-1"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-beige-700">Mot de passe</label>
        <input
          type="password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          className="input-field mt-1"
          required
          minLength={8}
        />
      </div>
      <button type="submit" className="btn-primary w-full">S'inscrire</button>
      <p className="text-center text-sm">
        Déjà inscrit ?{' '}
        <Link to="/login" className="text-sage-600 hover:underline">Se connecter</Link>
      </p>
    </form>
  )
}
