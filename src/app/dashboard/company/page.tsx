'use client'

import { DashboardLayout } from '@/components/Layout/DashboardLayout'
import { ProtectedRoute } from '@/components/Layout/ProtectedRoute'
import { useAuth } from '@/hooks/useAuth'
import { useState } from 'react'

export default function CompanyDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <ProtectedRoute>
      <DashboardLayout title="Company Dashboard">
        {/* Hero Section */}
        <div className="mb-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg shadow-lg p-8 text-white">
          <h1 className="text-3xl font-bold mb-2">¡Bienvenido, {user?.user_metadata?.company_name || 'Company'}!</h1>
          <p className="text-emerald-50">Gestiona tus proyectos, revisa propuestas y controla tu equipo</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Published Projects */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-emerald-500">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-600 text-sm font-medium mb-2">Proyectos Publicados</h3>
                <p className="text-3xl font-bold text-emerald-600">8</p>
              </div>
              <span className="text-3xl">📊</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">3 activos, 5 completados</p>
          </div>

          {/* Applications */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-teal-500">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-600 text-sm font-medium mb-2">Solicitudes Recibidas</h3>
                <p className="text-3xl font-bold text-teal-600">24</p>
              </div>
              <span className="text-3xl">📨</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">12 por revisar</p>
          </div>

          {/* Total Spent */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-emerald-400">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-600 text-sm font-medium mb-2">Invertido Total</h3>
                <p className="text-3xl font-bold text-emerald-600">$125,340</p>
              </div>
              <span className="text-3xl">💵</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">Todos los proyectos</p>
          </div>

          {/* Team Members */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-teal-400">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-600 text-sm font-medium mb-2">Miembros del Equipo</h3>
                <p className="text-3xl font-bold text-teal-600">12</p>
              </div>
              <span className="text-3xl">👥</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">Activos en plataforma</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6 flex gap-4 border-b border-gray-200">
          {['overview', 'projects', 'applications', 'team'].map((tab) => (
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
              {tab === 'projects' && 'Proyectos'}
              {tab === 'applications' && 'Solicitudes'}
              {tab === 'team' && 'Equipo'}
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
                  { icon: '✅', title: 'Propuesta Aceptada', desc: 'Sebastian Arteta - App React', time: 'Hace 2 horas', color: 'emerald' },
                  { icon: '📋', title: 'Nueva Solicitud Recibida', desc: 'Para Proyecto: E-commerce', time: 'Hace 5 horas', color: 'teal' },
                  { icon: '🎉', title: 'Proyecto Completado', desc: 'Sistem de Gestión - $5,000', time: 'Hace 1 día', color: 'green' },
                ].map((activity, idx) => (
                  <div key={idx} className="flex items-start gap-4 pb-4 border-b border-gray-200 last:border-b-0">
                    <div className={`w-10 h-10 rounded-full bg-${activity.color}-100 flex items-center justify-center flex-shrink-0`}>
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
                  + Crear Proyecto
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Ver Solicitudes
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Mi Empresa
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Reportes
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Mis Proyectos</h2>
              <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition">
                + Crear Proyecto
              </button>
            </div>
            
            <div className="space-y-4">
              {[
                { title: 'App Móvil E-commerce', status: 'Activo', budget: '$15,000', hired: 1, applications: 8 },
                { title: 'Dashboard Analytics', status: 'Completado', budget: '$8,000', hired: 1, applications: 5 },
                { title: 'Sistema de Tickets', status: 'Activo', budget: '$12,000', hired: 0, applications: 15 },
                { title: 'Portal de Empleados', status: 'Activo', budget: '$20,000', hired: 2, applications: 12 },
              ].map((project, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{project.title}</h3>
                      <p className="text-sm text-gray-600">Presupuesto: {project.budget}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Completado' ? 'bg-green-100 text-green-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Contratados</p>
                      <p className="font-bold text-emerald-600">{project.hired}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Solicitudes</p>
                      <p className="font-bold text-teal-600">{project.applications}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'applications' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Solicitudes de Desarrolladores</h2>
            
            <div className="space-y-4">
              {[
                { dev: 'Sebastian Arteta', rate: '$85/hr', project: 'App Móvil', status: 'Nueva', date: 'Hace 2 horas' },
                { dev: 'Juan Rodriguez', rate: '$75/hr', project: 'Dashboard', status: 'Revisada', date: 'Ayer' },
                { dev: 'Maria García', rate: '$90/hr', project: 'Sistema de Tickets', status: 'Nueva', date: 'Hace 1 día' },
                { dev: 'Carlos López', rate: '$70/hr', project: 'App Móvil', status: 'Nueva', date: 'Hace 2 días' },
              ].map((app, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{app.dev}</h3>
                      <p className="text-sm text-gray-600">{app.project} • {app.rate}</p>
                      <p className="text-xs text-gray-500 mt-1">{app.date}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      app.status === 'Nueva' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-emerald-500 text-white text-sm rounded hover:bg-emerald-600 transition">
                      Aceptar
                    </button>
                    <button className="flex-1 px-3 py-2 bg-gray-200 text-gray-900 text-sm rounded hover:bg-gray-300 transition">
                      Rechazar
                    </button>
                    <button className="flex-1 px-3 py-2 bg-gray-200 text-gray-900 text-sm rounded hover:bg-gray-300 transition">
                      Perfil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Mi Equipo</h2>
              <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition">
                + Invitar Miembro
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'Juan Pérez', role: 'Project Manager', email: 'juan@company.com', status: 'Activo' },
                { name: 'Ana Martínez', role: 'Diseñadora', email: 'ana@company.com', status: 'Activo' },
                { name: 'Pedro González', role: 'QA Lead', email: 'pedro@company.com', status: 'Activo' },
                { name: 'Laura Sánchez', role: 'Desarrolladora', email: 'laura@company.com', status: 'Inactivo' },
              ].map((member, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{member.name}</h3>
                      <p className="text-sm text-gray-600">{member.role}</p>
                      <p className="text-xs text-gray-500 mt-1">{member.email}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      member.status === 'Activo' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {member.status}
                    </span>
                  </div>
                  <button className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
                    Editar Permisos →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </DashboardLayout>
    </ProtectedRoute>
  )
}
