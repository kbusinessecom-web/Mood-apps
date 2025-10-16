// Dashboard.tsx: Résumé humeur + prochaines actions
export default function Dashboard() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Tableau de bord</h1>
      <div className="bg-white rounded shadow p-4">Graphique humeur (à implémenter avec Recharts)</div>
      <div className="bg-white rounded shadow p-4">Prochaines actions</div>
    </div>
  );
}
