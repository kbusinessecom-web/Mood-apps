/** Profile & Settings Page */
export default function ProfilePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-sage-800 mb-8">Profil & Paramètres</h1>
      <div className="card mb-6">
        <h2 className="font-semibold mb-4">Informations personnelles</h2>
        <p>Formulaire de profil</p>
      </div>
      <div className="card mb-6">
        <h2 className="font-semibold mb-4">Consentements RGPD</h2>
        <p>Gestion des consentements</p>
      </div>
      <div className="card">
        <h2 className="font-semibold mb-4 text-critical">Zone de danger</h2>
        <button className="bg-critical text-white px-4 py-2 rounded">Supprimer mon compte</button>
      </div>
    </div>
  )
}
