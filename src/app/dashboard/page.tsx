'use client'

import { DashboardLayout } from '@/components/Layout/DashboardLayout'
import { ProtectedRoute } from '@/components/Layout/ProtectedRoute'
import { useAuth } from '@/hooks/useAuth'

export default function DashboardPage() {
  const { user } = useAuth()
  const userType = user?.user_metadata?.user_type || 'developer'

  return (
    <ProtectedRoute>
      <DashboardLayout title="Dashboard">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Card 1 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-gray-600 text-sm font-medium mb-2">Proyectos Activos</h3>
            <p className="text-3xl font-bold text-blue-600">12</p>
            <p className="text-gray-500 text-xs mt-2">↑ 2 desde la semana pasada</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-gray-600 text-sm font-medium mb-2">Solicitudes</h3>
            <p className="text-3xl font-bold text-green-600">8</p>
            <p className="text-gray-500 text-xs mt-2">5 por revisar</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-gray-600 text-sm font-medium mb-2">Ingresos Totales</h3>
            <p className="text-3xl font-bold text-purple-600">$45,230</p>
            <p className="text-gray-500 text-xs mt-2">Este mes</p>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-gray-600 text-sm font-medium mb-2">Calificación</h3>
            <p className="text-3xl font-bold text-yellow-600">4.8</p>
            <p className="text-gray-500 text-xs mt-2">Basado en 24 reviews</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Activities */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Actividades Recientes</h2>

            <div className="space-y-4">
              {/* Activity Item */}
              <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 text-lg">📋</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900">Nueva solicitud de proyecto</p>
                  <p className="text-gray-600 text-sm">App Móvil de Delivery</p>
                  <p className="text-gray-500 text-xs mt-1">Hace 2 horas</p>
                </div>
              </div>

              {/* Activity Item */}
              <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 text-lg">✓</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900">Proyecto completado</p>
                  <p className="text-gray-600 text-sm">Sistema de Gestión de Inventario</p>
                  <p className="text-gray-500 text-xs mt-1">Hace 1 día</p>
                </div>
              </div>

              {/* Activity Item */}
              <div className="flex items-start gap-4 pb-4">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-600 text-lg">💰</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900">Pago recibido</p>
                  <p className="text-gray-600 text-sm">$2,500 por proyecto completado</p>
                  <p className="text-gray-500 text-xs mt-1">Hace 3 días</p>
                </div>
              </div>
            </div>

            <button className="mt-4 w-full px-4 py-2 text-center text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition">
              Ver todas las actividades
            </button>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Acciones Rápidas</h2>

            <div className="space-y-3">
              {userType === 'developer' && (
                <>
                  <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
                    Buscar Proyectos
                  </button>
                  <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                    Mi Perfil
                  </button>
                  <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                    Propuestas Enviadas
                  </button>
                </>
              )}

              {userType === 'company' && (
                <>
                  <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
                    Crear Proyecto
                  </button>
                  <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                    Mis Proyectos
                  </button>
                  <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                    Solicitudes Recibidas
                  </button>
                </>
              )}

              {userType === 'investor' && (
                <>
                  <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
                    Explorar Oportunidades
                  </button>
                  <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                    Mi Portafolio
                  </button>
                  <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                    Mis Inversiones
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
