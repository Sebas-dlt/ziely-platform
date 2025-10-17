'use client'

import { DashboardLayout } from '@/components/Layout/DashboardLayout'
import { ProtectedRoute } from '@/components/Layout/ProtectedRoute'
import { useAuth } from '@/hooks/useAuth'
import { useState } from 'react'
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Data para gráficos
const visitsData = [
  { month: 'Feb', visits: 20000000 },
  { month: 'Mar', visits: 25000000 },
  { month: 'Apr', visits: 18000000 },
  { month: 'May', visits: 35000000 },
  { month: 'Jun', visits: 30032302 },
]

const trafficSourcesData = [
  { name: 'Direct', value: 12, color: '#10b981' },
  { name: 'Search', value: 24, color: '#34d399' },
  { name: 'Social', value: 12, color: '#6ee7b7' },
  { name: 'Referrals', value: 52, color: '#059669' },
]

const shareOfVoiceData = [
  { name: 'Magnarxels', value: 12, color: '#10b981' },
  { name: 'Massaelemen', value: 24, color: '#34d399' },
  { name: 'Arcu sodales pulvinar', value: 19, color: '#6ee7b7' },
  { name: 'Arcu sodales pulvinar', value: 45, color: '#059669' },
]

export default function ClienteDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [timePeriod, setTimePeriod] = useState('30days')

  return (
    <ProtectedRoute>
      <DashboardLayout title="Cliente Dashboard" showSidebar={true}>
        {/* Header con selector de período */}
        <div className="mb-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Project statistics</h1>
            <p className="text-gray-600 mt-1">¡Bienvenido, {user?.user_metadata?.full_name || 'Cliente'}!</p>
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
          {/* Total visits con gráfico */}
          <div className="bg-white rounded-2xl shadow-lg p-6 overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600 text-sm font-medium">Total visits</h3>
              <span className="text-2xl">📊</span>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-4">42.43M</p>
            <div className="h-32 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={visitsData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#999" />
                  <YAxis hide />
                  <Tooltip />
                  <Line type="monotone" dataKey="visits" stroke="#10b981" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Conversion Rate con gradiente */}
          <div className="bg-gradient-to-br from-emerald-500 via-emerald-400 to-teal-400 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">📈</span>
              <span className="text-sm font-medium bg-white/20 rounded-full px-3 py-1">+ 12%</span>
            </div>
            <p className="text-5xl font-bold mb-2">42.34%</p>
            <p className="text-emerald-100 text-sm">Bounce Rate</p>
          </div>

          {/* Pages per Visit */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">📄</span>
              <span className="text-emerald-600 text-sm font-medium">+ 12%</span>
            </div>
            <p className="text-5xl font-bold text-gray-900 mb-2">4.20</p>
            <p className="text-gray-600 text-sm">Pages per Visit</p>
          </div>
        </div>

        {/* Métricas adicionales */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">👥</span>
              <span className="text-red-500 text-sm font-medium">- 2.1%</span>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-1">326.60K</p>
            <p className="text-gray-600 text-sm">Total Monthly Visits</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">⏱️</span>
              <span className="text-red-500 text-sm font-medium">- 2.4%</span>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-1">00:03:27</p>
            <p className="text-gray-600 text-sm">Avg. Visit Duration</p>
          </div>
        </div>

        {/* Gráficos donut - Traffic Sources y Share of Voice */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Traffic Sources */}
          <div className="bg-white rounded-2xl shadow-lg p-6 overflow-hidden">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Traffic Sources</h2>
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 w-full relative" style={{ minHeight: '200px' }}>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={trafficSourcesData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {trafficSourcesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-emerald-500">12%</p>
                    <p className="text-gray-600 text-sm">Direct</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-3 w-full">
                {trafficSourcesData.map((source, idx) => (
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

          {/* Share of Voice */}
          <div className="bg-white rounded-2xl shadow-lg p-6 overflow-hidden">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Share of voice</h2>
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 w-full relative" style={{ minHeight: '200px' }}>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={shareOfVoiceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {shareOfVoiceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-emerald-500">45%</p>
                    <p className="text-gray-600 text-sm">Arcu sodales</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-3 w-full">
                {shareOfVoiceData.map((voice, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: voice.color }} />
                      <span className="text-gray-700 text-sm">{voice.name}</span>
                    </div>
                    <span className="text-gray-900 font-semibold">{voice.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6 flex gap-4 border-b border-gray-200">
          {['overview', 'projects', 'proposals'].map((tab) => (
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
              {tab === 'proposals' && 'Propuestas Recibidas'}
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
                  { icon: '✅', title: 'Propuesta Aceptada', desc: 'Dev contratado para tu proyecto', time: 'Hace 2 horas' },
                  { icon: '📋', title: 'Actualización de Proyecto', desc: 'Desarrollo App Web - 60% completado', time: 'Hace 5 horas' },
                  { icon: '🎉', title: 'Proyecto Completado', desc: 'Landing Page - Entregado', time: 'Hace 1 día' },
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
                  + Crear Proyecto
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Ver Propuestas
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Mis Proyectos
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Ver Facturas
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
                { title: 'App Web E-commerce', dev: 'Juan Pérez', progress: 75, status: 'En Progreso', budget: '$5,000' },
                { title: 'Landing Page', dev: 'Maria García', progress: 100, status: 'Completado', budget: '$2,000' },
                { title: 'Dashboard Admin', dev: 'Carlos López', progress: 45, status: 'En Progreso', budget: '$3,500' },
              ].map((project, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{project.title}</h3>
                      <p className="text-sm text-gray-600">Desarrollador: {project.dev}</p>
                      <p className="text-sm text-gray-600">Presupuesto: {project.budget}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Completado' ? 'bg-green-100 text-green-800' :
                      'bg-yellow-100 text-yellow-800'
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
            <h2 className="text-xl font-bold text-gray-900 mb-6">Propuestas de Desarrolladores</h2>
            
            <div className="space-y-4">
              {[
                { dev: 'Sebastian Arteta', rate: '$80/hr', project: 'App Web', monto: '$4,500', status: 'Nueva', exp: '5 años' },
                { dev: 'Juan Rodriguez', rate: '$70/hr', project: 'Dashboard', monto: '$3,200', status: 'Nueva', exp: '3 años' },
                { dev: 'Maria García', rate: '$85/hr', project: 'E-commerce', monto: '$5,500', status: 'Revisada', exp: '6 años' },
              ].map((prop, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{prop.dev}</h3>
                      <p className="text-sm text-gray-600">{prop.rate} • {prop.exp} experiencia</p>
                      <p className="text-sm text-gray-600">Para: {prop.project}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-600 mb-1">{prop.monto}</p>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        prop.status === 'Nueva' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {prop.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-emerald-500 text-white text-sm rounded hover:bg-emerald-600 transition font-medium">
                      Contratar
                    </button>
                    <button className="flex-1 px-3 py-2 bg-gray-200 text-gray-900 text-sm rounded hover:bg-gray-300 transition">
                      Rechazar
                    </button>
                    <button className="flex-1 px-3 py-2 bg-gray-200 text-gray-900 text-sm rounded hover:bg-gray-300 transition">
                      Ver Perfil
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
