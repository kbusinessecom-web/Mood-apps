/**
 * Main Layout
 * Primary layout with header and navigation
 */

import { Outlet, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../store'
import { logout } from '../store/slices/authSlice'
import { Heart, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function MainLayout() {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    dispatch(logout())
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-beige-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <Heart className="h-8 w-8 text-sage-600" />
                <span className="text-xl font-semibold text-sage-800">
                  Nutrition & Humeur
                </span>
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-6">
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" className="text-beige-700 hover:text-sage-600">
                    Tableau de bord
                  </Link>
                  <Link to="/mood/check-in" className="text-beige-700 hover:text-sage-600">
                    Check-in
                  </Link>
                  <Link to="/nutrition" className="text-beige-700 hover:text-sage-600">
                    Mon plan
                  </Link>
                  <Link to="/profile" className="text-beige-700 hover:text-sage-600">
                    Profil
                  </Link>
                  <button onClick={handleLogout} className="btn-secondary">
                    Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-beige-700 hover:text-sage-600">
                    Connexion
                  </Link>
                  <Link to="/register" className="btn-primary">
                    Inscription
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-beige-100 border-t border-beige-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-beige-600 text-sm">
          <p className="mb-2">
            ⚠️ Informations à titre indicatif uniquement. Ne remplace pas un avis médical professionnel.
          </p>
          <p>&copy; 2025 Nutrition & Humeur. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}
