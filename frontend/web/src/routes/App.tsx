// App.tsx: Layout principal avec header/footer
import { Outlet, Link } from 'react-router-dom';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-sage text-white px-4 py-3 flex justify-between items-center">
        <Link to="/" className="font-semibold">Nutrition & Humeur</Link>
        <nav className="space-x-4 text-sm">
          <Link to="/onboarding">Onboarding</Link>
          <Link to="/mood">Humeur</Link>
          <Link to="/plan">Plan</Link>
          <Link to="/profile">Profil</Link>
          <Link to="/subscribe">Abonnement</Link>
        </nav>
      </header>
      <main className="flex-1 container mx-auto p-4">
        <Outlet />
      </main>
      <footer className="bg-beige text-gray-700 px-4 py-6 text-sm">
        <p>
          Disclaimer: Informations à titre informatif. Ne remplace pas un avis médical.
        </p>
      </footer>
    </div>
  );
}
