'use client'

import { DashboardLayout } from '@/components/Layout/DashboardLayout'
import { ProtectedRoute } from '@/components/Layout/ProtectedRoute'
import { useState } from 'react'
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Data para gráficos - Admin
const usersGrowthData = [
  { month: 'Feb', users: 180 },
  { month: 'Mar', users: 200 },
  { month: 'Apr', users: 190 },
  { month: 'May', users: 230 },
  { month: 'Jun', users: 245 },
]

const projectsStatusData = [
  { name: 'Completed', value: 45, color: '#10b981' },
  { name: 'In Progress', value: 35, color: '#34d399' },
  { name: 'Pending', value: 15, color: '#6ee7b7' },
  { name: 'Cancelled', value: 5, color: '#059669' },
]

const revenueSourcesData = [
  { name: 'Commissions', value: 60, color: '#10b981' },
  { name: 'Subscriptions', value: 25, color: '#34d399' },
  { name: 'Featured', value: 10, color: '#6ee7b7' },
  { name: 'Other', value: 5, color: '#059669' },
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [timePeriod, setTimePeriod] = useState('30days')

  return (
    <ProtectedRoute>
      <DashboardLayout title="Admin Dashboard" showSidebar={true}>
        {/* Header con selector de período */}
        <div className="mb-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin statistics</h1>
            <p className="text-gray-600 mt-1">Panel de Administración de Ziely</p>
          </div>
          <div className="flex gap-2">
            {[
              { id: '30days', label: '30 days' },
              { id: '90days', label: '90 days' },
              { id: '6months', label: '6 months' },
              { id: '12months', label: '12 months' },
            ].map((period) => (
              <button
                key={period.id}
                onClick={() => setTimePeriod(period.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  timePeriod === period.id
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics - Estilo mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Total Users con gráfico */}
          <div className="bg-white rounded-2xl shadow-lg p-6 overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600 text-sm font-medium">Total Users</h3>
              <span className="text-2xl">👥</span>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-4">245</p>
            <div className="h-32 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={usersGrowthData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#999" />
                  <YAxis hide />
                  <Tooltip />
                  <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Active Projects con gradiente */}
          <div className="bg-gradient-to-br from-emerald-500 via-emerald-400 to-teal-400 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">💼</span>
              <span className="text-sm font-medium bg-white/20 rounded-full px-3 py-1">45 in progress</span>
            </div>
            <p className="text-5xl font-bold mb-2">87</p>
            <p className="text-emerald-100 text-sm">Active Projects</p>
          </div>

          {/* Total Revenue */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">�</span>
              <span className="text-emerald-600 text-sm font-medium">+ 8.5%</span>
            </div>
            <p className="text-5xl font-bold text-gray-900 mb-2">$285K</p>
            <p className="text-gray-600 text-sm">Total Revenue</p>
          </div>
        </div>

        {/* Métricas adicionales */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">⚠️</span>
              <span className="text-red-500 text-sm font-medium">3 pending</span>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-1">3</p>
            <p className="text-gray-600 text-sm">Pending Disputes</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">�</span>
              <span className="text-emerald-600 text-sm font-medium">+ 12 this week</span>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-1">245</p>
            <p className="text-gray-600 text-sm">Registered Users</p>
          </div>
        </div>

        {/* Gráficos donut - Projects Status y Revenue Sources */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Projects Status */}
          <div className="bg-white rounded-2xl shadow-lg p-6 overflow-hidden">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Projects Status</h2>
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 w-full relative" style={{ minHeight: '200px' }}>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={projectsStatusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {projectsStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-emerald-500">45%</p>
                    <p className="text-gray-600 text-sm">Completed</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-3 w-full">
                {projectsStatusData.map((status, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: status.color }} />
                      <span className="text-gray-700 text-sm">{status.name}</span>
                    </div>
                    <span className="text-gray-900 font-semibold">{status.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Revenue Sources */}
          <div className="bg-white rounded-2xl shadow-lg p-6 overflow-hidden">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Revenue Sources</h2>
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 w-full relative" style={{ minHeight: '200px' }}>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={revenueSourcesData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {revenueSourcesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-emerald-500">60%</p>
                    <p className="text-gray-600 text-sm">Commissions</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-3 w-full">
                {revenueSourcesData.map((source, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: source.color }} />
                      <span className="text-gray-700 text-sm">{source.name}</span>
                    </div>
                    <span className="text-gray-900 font-semibold">{source.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6 flex gap-4 border-b border-gray-200">
          {['overview', 'users', 'projects', 'disputes'].map((tab) => (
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
              {tab === 'users' && 'Usuarios'}
              {tab === 'projects' && 'Proyectos'}
              {tab === 'disputes' && 'Disputas'}
            </button>
          ))}
        </div>

        {/* Content Sections */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activity */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Actividad del Sistema</h2>
              
              <div className="space-y-4">
                {[
                  { icon: '✅', title: 'Nuevo Usuario Registrado', desc: 'Developer: Juan Pérez', time: 'Hace 2 horas' },
                  { icon: '💼', title: 'Proyecto Creado', desc: 'Cliente: TechCorp - $5,000', time: 'Hace 5 horas' },
                  { icon: '🔔', title: 'Disputa Reportada', desc: 'Retraso en entrega de proyecto', time: 'Hace 1 día' },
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
                  Ver Usuarios
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Ver Proyectos
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Revisar Disputas
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Reportes
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Gestión de Usuarios</h2>
            
            <div className="space-y-4">
              {[
                { name: 'Sebastian Arteta', role: 'dev', email: 'ssebas2005@gmail.com', status: 'Activo', joined: '15 Oct' },
                { name: 'Juan Rodriguez', role: 'dev', email: 'juan@example.com', status: 'Activo', joined: '10 Oct' },
                { name: 'TechCorp Inc', role: 'cliente', email: 'contact@techcorp.com', status: 'Activo', joined: '08 Oct' },
                { name: 'Maria García', role: 'dev', email: 'maria@example.com', status: 'Inactivo', joined: '05 Oct' },
              ].map((user, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{user.name}</h3>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      <p className="text-xs text-gray-500">Registrado: {user.joined}</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block mb-2 ${
                        user.role === 'dev' ? 'bg-blue-100 text-blue-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {user.role.toUpperCase()}
                      </span>
                      <br />
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.status === 'Activo' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {user.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 text-sm">
                    <button className="text-emerald-600 hover:text-emerald-700 font-medium">Editar</button>
                    <button className="text-red-600 hover:text-red-700 font-medium">Suspender</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Proyectos del Sistema</h2>
            
            <div className="space-y-4">
              {[
                { title: 'App Web E-commerce', client: 'TechCorp', dev: 'Juan Pérez', budget: '$5,000', status: 'En Progreso' },
                { title: 'Landing Page', client: 'Startup XYZ', dev: 'Maria García', budget: '$2,000', status: 'Completado' },
                { title: 'Dashboard Admin', client: 'DataFlow', dev: 'Sebastian Arteta', budget: '$3,500', status: 'En Progreso' },
              ].map((proj, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{proj.title}</h3>
                      <p className="text-sm text-gray-600">Cliente: {proj.client} • Dev: {proj.dev}</p>
                      <p className="text-sm text-gray-600">Presupuesto: {proj.budget}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      proj.status === 'Completado' ? 'bg-green-100 text-green-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {proj.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'disputes' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Disputas Pendientes</h2>
            
            <div className="space-y-4">
              {[
                { type: 'Retraso en Entrega', project: 'App Web', reporter: 'TechCorp', date: 'Hace 2 días', severity: 'Alta' },
                { type: 'Calidad de Trabajo', project: 'Landing Page', reporter: 'Startup XYZ', date: 'Hace 5 días', severity: 'Media' },
              ].map((dispute, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{dispute.type}</h3>
                      <p className="text-sm text-gray-600">{dispute.project} • Reportado por: {dispute.reporter}</p>
                      <p className="text-xs text-gray-500">{dispute.date}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      dispute.severity === 'Alta' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {dispute.severity}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-emerald-500 text-white text-sm rounded hover:bg-emerald-600 transition font-medium">
                      Revisar
                    </button>
                    <button className="flex-1 px-3 py-2 bg-gray-200 text-gray-900 text-sm rounded hover:bg-gray-300 transition">
                      Más Info
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </DashboardLayout>
    </ProtectedRoute>
  )
}
