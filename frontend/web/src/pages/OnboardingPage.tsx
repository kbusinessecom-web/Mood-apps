/** Onboarding Page - Questionnaire PHQ-9/WHO-5 with consent */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../lib/api'

export default function OnboardingPage() {
  const [step, setStep] = useState(1)
  const [phq9, setPhq9] = useState<number[]>(Array(9).fill(0))
  const [who5, setWho5] = useState<number[]>(Array(5).fill(0))
  const navigate = useNavigate()

  const handleSubmit = async () => {
    try {
      await api.post('/questionnaire/initial', {
        phq9Answers: phq9,
        who5Answers: who5,
        additionalInfo: {},
      })
      navigate('/dashboard')
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-sage-800 mb-8">Questionnaire initial</h1>
      <div className="card">
        <p className="text-beige-600 mb-4">Étape {step}/2</p>
        {step === 1 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">PHQ-9 - Questionnaire de santé</h2>
            <p className="text-sm text-beige-600 mb-6">
              Au cours des 2 dernières semaines, à quelle fréquence avez-vous été gêné(e) par...
            </p>
            {/* Simplified for demo */}
            <button onClick={() => setStep(2)} className="btn-primary">Suivant</button>
          </div>
        )}
        {step === 2 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">WHO-5 - Bien-être</h2>
            <button onClick={handleSubmit} className="btn-primary">Terminer</button>
          </div>
        )}
      </div>
    </div>
  )
}
