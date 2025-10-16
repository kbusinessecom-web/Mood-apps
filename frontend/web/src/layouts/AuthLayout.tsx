/**
 * Auth Layout
 * Layout for authentication pages (login, register)
 */

import { Outlet } from 'react-router-dom'
import { Heart } from 'lucide-react'

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-50 to-beige-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Heart className="h-12 w-12 text-sage-600" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold text-sage-800">
          Nutrition & Humeur
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-lg sm:rounded-lg sm:px-10">
          <Outlet />
        </div>
        
        <p className="mt-6 text-center text-xs text-beige-600 px-4">
          ⚠️ Les informations fournies sont à titre indicatif et ne remplacent pas un avis médical.
        </p>
      </div>
    </div>
  )
}
