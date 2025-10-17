'use client'

import { DashboardLayout } from '@/components/Layout/DashboardLayout'
import { ProtectedRoute } from '@/components/Layout/ProtectedRoute'
import { useAuth } from '@/hooks/useAuth'
import { useState } from 'react'

export default function DevDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <ProtectedRoute>
      <DashboardLayout title="Dev Dashboard">
        {/* Hero Section */}
        <div className="mb-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg shadow-lg p-8 text-white">
          <h1 className="text-3xl font-bold mb-2">¡Bienvenido, {user?.user_metadata?.full_name || 'Dev'}!</h1>
          <p className="text-emerald-50">Panel de control para desarrolladores</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Active Projects */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-emerald-500">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-600 text-sm font-medium mb-2">Proyectos Activos</h3>
                <p className="text-3xl font-bold text-emerald-600">5</p>
              </div>
              <span className="text-3xl">💼</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">↑ 1 esta semana</p>
          </div>

          {/* Proposals Sent */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-teal-500">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-600 text-sm font-medium mb-2">Propuestas Enviadas</h3>
                <p className="text-3xl font-bold text-teal-600">12</p>
              </div>
              <span className="text-3xl">📨</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">3 pendientes de respuesta</p>
          </div>

          {/* Total Earnings */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-emerald-400">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-600 text-sm font-medium mb-2">Ganancias Totales</h3>
                <p className="text-3xl font-bold text-emerald-600">$8,450</p>
              </div>
              <span className="text-3xl">💰</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">Este mes</p>
          </div>

          {/* Rating */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-teal-400">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-600 text-sm font-medium mb-2">Calificación</h3>
                <p className="text-3xl font-bold text-teal-600">4.9</p>
              </div>
              <span className="text-3xl">⭐</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">Basado en 18 reviews</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6 flex gap-4 border-b border-gray-200">
          {['overview'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-4 font-medium transition ${
                activeTab === tab
                  ? 'text-emerald-600 border-b-2 border-emerald-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab === 'overview' && 'Resumen'}
            </button>
          ))}
        </div>

        {/* Content Sections */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activity */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Actividad Reciente</h2>
              
              <div className="space-y-4">
                {[
                  { icon: '📋', title: 'Nuevo Proyecto Disponible', desc: 'App Web E-commerce - $5,000', time: 'Hace 2 horas' },
                  { icon: '✓', title: 'Proyecto Completado', desc: 'Dashboard Analytics - Pagado', time: 'Hace 1 día' },
                  { icon: '💬', title: 'Nuevo Mensaje', desc: 'Del cliente TechCorp', time: 'Hace 2 días' },
                ].map((activity, idx) => (
                  <div key={idx} className="flex items-start gap-4 pb-4 border-b border-gray-200 last:border-b-0">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">{activity.icon}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.title}</p>
                      <p className="text-gray-600 text-sm">{activity.desc}</p>
                      <p className="text-gray-500 text-xs mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Acciones Rápidas</h2>
              
              <div className="space-y-3">
                <button className="w-full px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-teal-600 transition shadow-md">
                  Buscar Proyectos
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Mi Perfil
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Ver Propuestas
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Descargar Recibos
                </button>
              </div>
            </div>
          </div>
        )}
      </DashboardLayout>
    </ProtectedRoute>
  )
}
