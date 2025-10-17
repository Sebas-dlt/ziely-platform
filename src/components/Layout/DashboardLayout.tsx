'use client'

import { ReactNode } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useNavigate, useLocation } from 'react-router-dom'

export interface DashboardLayoutProps {
  children: ReactNode
  title?: string
  showSidebar?: boolean
}

export function DashboardLayout({
  children,
  title,
  showSidebar = true
}: DashboardLayoutProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, signOut } = useAuth()
  const userType = user?.user_metadata?.user_type || 'developer'

  const navItems = {
    developer: [
      { label: 'Dashboard', path: '/dashboard/developer', icon: '📊' },
      { label: 'Proyectos', path: '/dashboard/projects', icon: '📁' },
      { label: 'Solicitudes', path: '/dashboard/applications', icon: '📋' },
      { label: 'Pagos', path: '/dashboard/payments', icon: '💰' },
      { label: 'Perfil', path: '/dashboard/profile', icon: '👤' }
    ],
    company: [
      { label: 'Dashboard', path: '/dashboard/company', icon: '📊' },
      { label: 'Proyectos', path: '/dashboard/projects', icon: '📁' },
      { label: 'Desarrolladores', path: '/dashboard/developers', icon: '👨‍💻' },
      { label: 'Pagos', path: '/dashboard/payments', icon: '💰' },
      { label: 'Perfil', path: '/dashboard/profile', icon: '👤' }
    ],
    investor: [
      { label: 'Dashboard', path: '/dashboard/investor', icon: '📊' },
      { label: 'Inversiones', path: '/dashboard/investments', icon: '📈' },
      { label: 'Portafolio', path: '/dashboard/portfolio', icon: '💼' },
      { label: 'Perfil', path: '/dashboard/profile', icon: '👤' }
    ]
  }

  const currentNavItems = navItems[userType as keyof typeof navItems] || navItems.developer
  const userInitials = user?.user_metadata?.full_name
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase() || 'U'

  const handleSignOut = async () => {
    await signOut()
    navigate('/auth/login')
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      {showSidebar && (
        <aside className="w-64 bg-gray-900 text-white shadow-lg">
          {/* Logo */}
          <div className="p-6 border-b border-gray-800">
            <h1 className="text-2xl font-bold">Ziely</h1>
          </div>

          {/* User Info */}
          <div className="p-6 border-b border-gray-800">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center font-bold">
                {userInitials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{user?.user_metadata?.full_name || 'Usuario'}</p>
                <p className="text-xs text-gray-400 capitalize">{userType}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {currentNavItems.map((item) => {
                const isActive = location.pathname === item.path
                return (
                  <li key={item.path}>
                    <button
                      onClick={() => navigate(item.path)}
                      className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-300 hover:bg-gray-800'
                      }`}
                    >
                      <span className="mr-3">{item.icon}</span>
                      {item.label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Sign Out */}
          <div className="p-4 border-t border-gray-800">
            <button
              onClick={handleSignOut}
              className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition"
            >
              Cerrar Sesión
            </button>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow">
          <div className="px-8 py-6">
            <h2 className="text-2xl font-bold text-gray-900">{title || 'Dashboard'}</h2>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-8">
          {children}
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
