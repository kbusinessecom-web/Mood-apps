/** Subscription & Payment Page */
export default function SubscriptionPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-sage-800 mb-8">Abonnement Premium</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xl font-semibold mb-4">Gratuit</h3>
          <ul className="space-y-2 mb-6">
            <li>✓ Suivi d'humeur de base</li>
            <li>✓ Plan nutritionnel simple</li>
          </ul>
          <p className="text-2xl font-bold">0€/mois</p>
        </div>
        <div className="card border-sage-600 border-2">
          <h3 className="text-xl font-semibold mb-4">Premium</h3>
          <ul className="space-y-2 mb-6">
            <li>✓ Tout du plan gratuit</li>
            <li>✓ Plans personnalisés avancés</li>
            <li>✓ Statistiques détaillées</li>
            <li>✓ Support prioritaire</li>
          </ul>
          <p className="text-2xl font-bold mb-4">9.99€/mois</p>
          <button className="btn-primary w-full">Passer à Premium</button>
        </div>
      </div>
    </div>
  )
}
