/**
 * Home Page
 * Landing page with CTA and product overview
 */

import { Link } from 'react-router-dom'
import { Heart, Brain, Apple, TrendingUp } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="bg-gradient-to-b from-sage-50 to-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-sage-800 mb-6">
            Votre bien-être mental par la nutrition
          </h1>
          <p className="text-xl text-beige-700 mb-8 max-w-3xl mx-auto">
            Suivez votre humeur, recevez des recommandations nutritionnelles personnalisées 
            et améliorez votre santé mentale de manière naturelle.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/register" className="btn-primary text-lg px-8 py-3">
              Commencer gratuitement
            </Link>
            <Link to="/login" className="btn-secondary text-lg px-8 py-3">
              Se connecter
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-sage-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-sage-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Suivi d'humeur</h3>
            <p className="text-beige-600">Check-ins quotidiens avec PHQ-9 et WHO-5</p>
          </div>
          <div className="text-center">
            <div className="bg-sage-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Apple className="h-8 w-8 text-sage-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Plan nutritionnel</h3>
            <p className="text-beige-600">Recommandations personnalisées basées sur l'IA</p>
          </div>
          <div className="text-center">
            <div className="bg-sage-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="h-8 w-8 text-sage-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Compléments</h3>
            <p className="text-beige-600">Suggestions avec niveaux de preuve scientifique</p>
          </div>
          <div className="text-center">
            <div className="bg-sage-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-8 w-8 text-sage-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Progression</h3>
            <p className="text-beige-600">Visualisez votre évolution dans le temps</p>
          </div>
        </div>
      </div>
    </div>
  )
}
