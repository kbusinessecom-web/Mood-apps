/** Dashboard - Mood summary and quick actions */
export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-sage-800 mb-8">Tableau de bord</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-2">Humeur du jour</h3>
          <p className="text-beige-600">Pas encore enregistrée</p>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-2">Votre progression</h3>
          <p className="text-beige-600">Graphiques à venir</p>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-2">Plan nutritionnel</h3>
          <p className="text-beige-600">Voir votre plan →</p>
        </div>
      </div>
    </div>
  )
}
