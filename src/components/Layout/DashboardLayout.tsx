'use client'

import { ReactNode, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useNavigate, useLocation } from 'react-router-dom'
import { 
  Home, 
  Briefcase, 
  Users, 
  FileText, 
  DollarSign, 
  User, 
  TrendingUp, 
  Bookmark,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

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
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  const navItems = {
    developer: [
      { label: 'Overview', path: '/dashboard/developer', icon: Home },
      { label: 'Opportunities', path: '/dashboard/projects', icon: Briefcase },
      { label: 'My Projects', path: '/dashboard/applications', icon: FileText },
      { label: 'Earnings', path: '/dashboard/payments', icon: DollarSign },
      { label: 'Saved', path: '/dashboard/saved', icon: Bookmark }
    ],
    cliente: [
      { label: 'Overview', path: '/dashboard/cliente', icon: Home },
      { label: 'Projects', path: '/dashboard/projects', icon: Briefcase },
      { label: 'Developers', path: '/dashboard/developers', icon: Users },
      { label: 'Payments', path: '/dashboard/payments', icon: DollarSign },
      { label: 'Saved', path: '/dashboard/saved', icon: Bookmark }
    ],
    company: [
      { label: 'Overview', path: '/dashboard/company', icon: Home },
      { label: 'Projects', path: '/dashboard/projects', icon: Briefcase },
      { label: 'Developers', path: '/dashboard/developers', icon: Users },
      { label: 'Payments', path: '/dashboard/payments', icon: DollarSign },
      { label: 'Profile', path: '/dashboard/profile', icon: User }
    ],
    investor: [
      { label: 'Overview', path: '/dashboard/investor', icon: Home },
      { label: 'Investments', path: '/dashboard/investments', icon: TrendingUp },
      { label: 'Portfolio', path: '/dashboard/portfolio', icon: Briefcase },
      { label: 'Profile', path: '/dashboard/profile', icon: User }
    ],
    admin: [
      { label: 'Overview', path: '/dashboard/admin', icon: Home },
      { label: 'Users', path: '/dashboard/users', icon: Users },
      { label: 'Projects', path: '/dashboard/projects', icon: Briefcase },
      { label: 'Analytics', path: '/dashboard/analytics', icon: TrendingUp },
      { label: 'Settings', path: '/dashboard/settings', icon: Settings }
    ]
  }

  const currentNavItems = navItems[userType as keyof typeof navItems] || navItems.developer
  const userInitials = user?.user_metadata?.full_name
    ?.split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase() || 'Z'

  const handleSignOut = async () => {
    setShowLogoutModal(false)
    await signOut()
    navigate('/auth/login')
  }

  const handleLogoutClick = () => {
    setShowLogoutModal(true)
  }

  const handleCancelLogout = () => {
    setShowLogoutModal(false)
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Modal de confirmación de cierre de sesión */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-fadeIn">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <LogOut className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Cerrar sesión</h3>
                <p className="text-sm text-gray-500">¿Estás seguro?</p>
              </div>
            </div>
            <p className="text-gray-600 mb-6">
              ¿Deseas cerrar tu sesión en Ziely? Tendrás que volver a iniciar sesión para acceder a tu cuenta.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleCancelLogout}
                className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={handleSignOut}
                className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-all"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar colapsable con diseño del mockup */}
      {showSidebar && (
        <aside 
          className={`${
            isCollapsed ? 'w-20' : 'w-64'
          } bg-white border-r border-gray-200 shadow-sm transition-all duration-300 flex flex-col relative`}
        >
          {/* Logo */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-lg">Z</span>
              </div>
              {!isCollapsed && (
                <span className="text-xl font-bold text-gray-900">Ziely</span>
              )}
            </div>
          </div>

          {/* User Info - Debajo del logo */}
          {!isCollapsed && (
            <div className="px-6 py-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center font-bold text-white flex-shrink-0">
                  {userInitials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate text-sm">
                    {user?.user_metadata?.full_name || 'Usuario'}
                  </p>
                  <p className="text-xs text-gray-500 capitalize">
                    {userType === 'developer' ? 'Desarrollador' : 
                     userType === 'cliente' ? 'Cliente' :
                     userType === 'company' ? 'Empresa' :
                     userType === 'investor' ? 'Inversionista' :
                     userType === 'admin' ? 'Administrador' : userType}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
            {currentNavItems.map((item) => {
              const isActive = location.pathname === item.path
              const Icon = item.icon
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all group ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <Icon 
                    className={`w-5 h-5 flex-shrink-0 ${
                      isActive ? 'text-emerald-600' : 'text-gray-500 group-hover:text-gray-700'
                    }`}
                  />
                  {!isCollapsed && (
                    <span className="truncate">{item.label}</span>
                  )}
                </button>
              )
            })}
          </nav>

          {/* Bottom Actions */}
          <div className="border-t border-gray-100 px-3 py-4 space-y-1">
            <button
              onClick={() => navigate('/dashboard/settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all ${
                isCollapsed ? 'justify-center' : ''
              }`}
              title={isCollapsed ? 'Settings' : undefined}
            >
              <Settings className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && <span>Settings</span>}
            </button>
            
            <button
              onClick={() => navigate('/help')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all ${
                isCollapsed ? 'justify-center' : ''
              }`}
              title={isCollapsed ? 'Help' : undefined}
            >
              <HelpCircle className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && <span>Help</span>}
            </button>

            <button
              onClick={handleLogoutClick}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-600 hover:bg-red-50 transition-all ${
                isCollapsed ? 'justify-center' : ''
              }`}
              title={isCollapsed ? 'Log out' : undefined}
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && <span>Log out</span>}
            </button>
          </div>

          {/* Collapse Button */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="absolute -right-3 top-20 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all z-10"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4 text-gray-600" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            )}
          </button>
        </aside>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header - Solo mostrar si hay título */}
        {title && showSidebar && (
          <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="px-8 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
              <button
                onClick={() => navigate('/dashboard/profile')}
                className="flex items-center gap-3 hover:bg-gray-50 rounded-xl p-2 transition-all"
                title="Ver perfil"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center cursor-pointer hover:shadow-lg transition-all">
                  <span className="text-white font-bold text-sm">{userInitials}</span>
                </div>
              </button>
            </div>
          </header>
        )}

        {/* Content */}
        <main className="flex-1 overflow-auto bg-gray-50 p-6 lg:p-8">
          <div className="max-w-[1600px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
