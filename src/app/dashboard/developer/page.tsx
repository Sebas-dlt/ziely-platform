'use client'

import { DashboardLayout } from '@/components/Layout/DashboardLayout'
import { ProtectedRoute } from '@/components/Layout/ProtectedRoute'
import { useAuth } from '@/hooks/useAuth'
import { useState } from 'react'
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Data para gráficos - Developer
const earningsData = [
  { month: 'Feb', earnings: 4000 },
  { month: 'Mar', earnings: 5500 },
  { month: 'Apr', earnings: 3800 },
  { month: 'May', earnings: 7200 },
  { month: 'Jun', earnings: 8450 },
]

const projectsDistributionData = [
  { name: 'Web Dev', value: 45, color: '#10b981' },
  { name: 'Mobile', value: 30, color: '#34d399' },
  { name: 'Backend', value: 15, color: '#6ee7b7' },
  { name: 'Consultas', value: 10, color: '#059669' },
]

const clientTypesData = [
  { name: 'Startups', value: 35, color: '#10b981' },
  { name: 'Enterprise', value: 40, color: '#34d399' },
  { name: 'Individuals', value: 15, color: '#6ee7b7' },
  { name: 'Agencies', value: 10, color: '#059669' },
]

export default function DeveloperDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [timePeriod, setTimePeriod] = useState('30days')

  return (
    <ProtectedRoute>
      <DashboardLayout title="Developer Dashboard" showSidebar={true}>
        {/* Header con selector de período */}
        <div className="mb-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Developer statistics</h1>
            <p className="text-gray-600 mt-1">¡Bienvenido de vuelta, {user?.user_metadata?.full_name || 'Developer'}!</p>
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
          {/* Total Earnings con gráfico */}
          <div className="bg-white rounded-2xl shadow-lg p-6 overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600 text-sm font-medium">Total Earnings</h3>
              <span className="text-2xl">💰</span>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-4">$8,450</p>
            <div className="h-32 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={earningsData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#999" />
                  <YAxis hide />
                  <Tooltip />
                  <Line type="monotone" dataKey="earnings" stroke="#10b981" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Conversion Rate con gradiente */}
          <div className="bg-gradient-to-br from-emerald-500 via-emerald-400 to-teal-400 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">�</span>
              <span className="text-sm font-medium bg-white/20 rounded-full px-3 py-1">+ 5</span>
            </div>
            <p className="text-5xl font-bold mb-2">12</p>
            <p className="text-emerald-100 text-sm">Active Projects</p>
          </div>

          {/* Rating */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">⭐</span>
              <span className="text-emerald-600 text-sm font-medium">Top Rated</span>
            </div>
            <p className="text-5xl font-bold text-gray-900 mb-2">4.9</p>
            <p className="text-gray-600 text-sm">Based on 18 reviews</p>
          </div>
        </div>

        {/* Métricas adicionales */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">📨</span>
              <span className="text-emerald-600 text-sm font-medium">3 pending</span>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-1">12</p>
            <p className="text-gray-600 text-sm">Proposals Sent</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">✅</span>
              <span className="text-emerald-600 text-sm font-medium">+ 2 this month</span>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-1">18</p>
            <p className="text-gray-600 text-sm">Completed Projects</p>
          </div>
        </div>

        {/* Gráficos donut - Projects Distribution y Client Types */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Projects Distribution */}
          <div className="bg-white rounded-2xl shadow-lg p-6 overflow-hidden">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Projects Distribution</h2>
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 w-full relative" style={{ minHeight: '200px' }}>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={projectsDistributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {projectsDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-emerald-500">45%</p>
                    <p className="text-gray-600 text-sm">Web Dev</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-3 w-full">
                {projectsDistributionData.map((project, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: project.color }} />
                      <span className="text-gray-700 text-sm">{project.name}</span>
                    </div>
                    <span className="text-gray-900 font-semibold">{project.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Client Types */}
          <div className="bg-white rounded-2xl shadow-lg p-6 overflow-hidden">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Client Types</h2>
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 w-full relative" style={{ minHeight: '200px' }}>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={clientTypesData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {clientTypesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-emerald-500">40%</p>
                    <p className="text-gray-600 text-sm">Enterprise</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-3 w-full">
                {clientTypesData.map((client, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: client.color }} />
                      <span className="text-gray-700 text-sm">{client.name}</span>
                    </div>
                    <span className="text-gray-900 font-semibold">{client.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6 flex gap-4 border-b border-gray-200">
          {['overview', 'projects', 'proposals', 'earnings'].map((tab) => (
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
              {tab === 'projects' && 'Mis Proyectos'}
              {tab === 'proposals' && 'Propuestas'}
              {tab === 'earnings' && 'Ganancias'}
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
                  { icon: '📋', title: 'Nueva propuesta aceptada', desc: 'Desarrollo de App React', time: 'Hace 2 horas', color: 'emerald' },
                  { icon: '✓', title: 'Proyecto completado', desc: 'Sistema de Gestión', time: 'Hace 1 día', color: 'teal' },
                  { icon: '💬', title: 'Nuevo mensaje del cliente', desc: 'App Móvil de Delivery', time: 'Hace 2 días', color: 'blue' },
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

        {activeTab === 'projects' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Mis Proyectos</h2>
              <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition">
                + Nuevo Proyecto
              </button>
            </div>
            
            <div className="space-y-4">
              {[
                { title: 'App Móvil React Native', client: 'TechCorp', progress: 75, status: 'En Progreso' },
                { title: 'Dashboard Analytics', client: 'DataFlow Inc', progress: 100, status: 'Completado' },
                { title: 'Sistema de Tickets', client: 'SupportHub', progress: 45, status: 'En Progreso' },
                { title: 'E-commerce Platform', client: 'ShopMax', progress: 20, status: 'Iniciado' },
              ].map((project, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{project.title}</h3>
                      <p className="text-sm text-gray-600">{project.client}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Completado' ? 'bg-green-100 text-green-800' :
                      project.status === 'En Progreso' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-emerald-500 h-2 rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">{project.progress}% completado</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'proposals' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Mis Propuestas</h2>
            
            <div className="space-y-4">
              {[
                { project: 'Desarrollo Web Completo', amount: '$2,500', status: 'Aceptada', date: '15 Oct' },
                { project: 'App Móvil iOS', amount: '$1,800', status: 'Pendiente', date: '14 Oct' },
                { project: 'Consultoría Técnica', amount: '$800', status: 'Rechazada', date: '12 Oct' },
                { project: 'Migración de Base de Datos', amount: '$3,200', status: 'Aceptada', date: '10 Oct' },
              ].map((proposal, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 flex justify-between items-center hover:shadow-md transition">
                  <div>
                    <h3 className="font-semibold text-gray-900">{proposal.project}</h3>
                    <p className="text-sm text-gray-600">{proposal.date}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-emerald-600">{proposal.amount}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      proposal.status === 'Aceptada' ? 'bg-green-100 text-green-800' :
                      proposal.status === 'Pendiente' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {proposal.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'earnings' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Historial de Ganancias</h2>
              
              <div className="space-y-3">
                {[
                  { date: '15 Oct 2025', project: 'App React Native', amount: '+$1,500', status: 'Completado' },
                  { date: '10 Oct 2025', project: 'Dashboard Analytics', amount: '+$2,000', status: 'Completado' },
                  { date: '05 Oct 2025', project: 'Consultoría Técnica', amount: '+$800', status: 'Completado' },
                  { date: '01 Oct 2025', project: 'Sistema de Tickets', amount: '+$2,150', status: 'Completado' },
                ].map((earning, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-gray-900">{earning.project}</p>
                      <p className="text-sm text-gray-600">{earning.date}</p>
                    </div>
                    <span className="text-lg font-bold text-emerald-600">{earning.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Resumen</h2>
              
              <div className="space-y-4">
                <div className="pb-4 border-b border-gray-200">
                  <p className="text-gray-600 text-sm">Ganancias Este Mes</p>
                  <p className="text-2xl font-bold text-emerald-600">$8,450</p>
                </div>
                <div className="pb-4 border-b border-gray-200">
                  <p className="text-gray-600 text-sm">Ganancias Totales</p>
                  <p className="text-2xl font-bold text-teal-600">$28,960</p>
                </div>
                <div className="pb-4 border-b border-gray-200">
                  <p className="text-gray-600 text-sm">Proyectos Completados</p>
                  <p className="text-2xl font-bold text-gray-900">18</p>
                </div>
                <button className="w-full px-4 py-3 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 transition">
                  Solicitar Pago
                </button>
              </div>
            </div>
          </div>
        )}
      </DashboardLayout>
    </ProtectedRoute>
  )
}
