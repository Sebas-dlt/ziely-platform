'use client'

import { DashboardLayout } from '@/components/Layout/DashboardLayout'
import { ProtectedRoute } from '@/components/Layout/ProtectedRoute'
import { useAuth } from '@/hooks/useAuth'
import { useState } from 'react'

export default function InvestorDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <ProtectedRoute>
      <DashboardLayout title="Investor Dashboard">
        {/* Hero Section */}
        <div className="mb-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg shadow-lg p-8 text-white">
          <h1 className="text-3xl font-bold mb-2">¡Bienvenido, {user?.user_metadata?.full_name || 'Investor'}!</h1>
          <p className="text-emerald-50">Gestiona tus inversiones, explora oportunidades y visualiza tus retornos</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Portfolio Value */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-emerald-500">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-600 text-sm font-medium mb-2">Valor del Portafolio</h3>
                <p className="text-3xl font-bold text-emerald-600">$450,200</p>
              </div>
              <span className="text-3xl">📈</span>
            </div>
            <p className="text-green-600 text-xs mt-2">↑ 12.5% este trimestre</p>
          </div>

          {/* Active Investments */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-teal-500">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-600 text-sm font-medium mb-2">Inversiones Activas</h3>
                <p className="text-3xl font-bold text-teal-600">8</p>
              </div>
              <span className="text-3xl">💼</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">En 5 empresas diferentes</p>
          </div>

          {/* Total Returns */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-emerald-400">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-600 text-sm font-medium mb-2">Retornos Totales</h3>
                <p className="text-3xl font-bold text-emerald-600">$78,450</p>
              </div>
              <span className="text-3xl">💰</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">Ganancias acumuladas</p>
          </div>

          {/* Opportunities */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-teal-400">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-600 text-sm font-medium mb-2">Oportunidades Nuevas</h3>
                <p className="text-3xl font-bold text-teal-600">12</p>
              </div>
              <span className="text-3xl">🎯</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">Esta semana</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6 flex gap-4 border-b border-gray-200">
          {['overview', 'portfolio', 'opportunities', 'performance'].map((tab) => (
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
              {tab === 'portfolio' && 'Portafolio'}
              {tab === 'opportunities' && 'Oportunidades'}
              {tab === 'performance' && 'Rendimiento'}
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
                  { icon: '✅', title: 'Inversión Aprobada', desc: 'TechStart Inc - $25,000', time: 'Hace 2 horas', color: 'emerald' },
                  { icon: '📊', title: 'Reporte de Dividendos', desc: 'Trimestral: $5,200', time: 'Hace 1 día', color: 'teal' },
                  { icon: '🎯', title: 'Nueva Oportunidad', desc: 'Series B - Digital Solutions', time: 'Hace 2 días', color: 'blue' },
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
                  Explorar Oportunidades
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Mi Portafolio
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Ver Retornos
                </button>
                <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition">
                  Descargar Reportes
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Mi Portafolio</h2>
            
            <div className="space-y-4">
              {[
                { company: 'TechStart Inc', sector: 'SaaS', invested: '$50,000', current: '$62,500', roi: '+25%', stage: 'Series A' },
                { company: 'Digital Solutions', sector: 'E-commerce', invested: '$30,000', current: '$38,200', roi: '+27.3%', stage: 'Series B' },
                { company: 'Cloud Systems', sector: 'Infraestructura', invested: '$45,000', current: '$51,300', roi: '+14%', stage: 'Series A' },
                { company: 'AI Innovations', sector: 'Machine Learning', invested: '$35,000', current: '$42,100', roi: '+20.3%', stage: 'Seed' },
                { company: 'Green Energy Ltd', sector: 'Energía', invested: '$25,000', current: '$28,700', roi: '+14.8%', stage: 'Series A' },
              ].map((investment, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{investment.company}</h3>
                      <div className="flex gap-2 mt-1">
                        <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-1 rounded">{investment.sector}</span>
                        <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">{investment.stage}</span>
                      </div>
                    </div>
                    <span className={`text-lg font-bold ${parseFloat(investment.roi) > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {investment.roi}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Invertido</p>
                      <p className="font-bold text-gray-900">{investment.invested}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Valor Actual</p>
                      <p className="font-bold text-emerald-600">{investment.current}</p>
                    </div>
                    <div className="text-right">
                      <button className="text-emerald-600 hover:text-emerald-700 font-medium">
                        Detalles →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'opportunities' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Oportunidades de Inversión</h2>
            
            <div className="space-y-4">
              {[
                { company: 'BlockChain Solutions', raise: '$500K', valuation: '$5M', sector: 'Cripto', stage: 'Series A', roi_potential: '300-500%' },
                { company: 'HealthTech Pro', raise: '$750K', valuation: '$8M', sector: 'Salud', stage: 'Series A', roi_potential: '200-350%' },
                { company: 'EduTech Innovators', raise: '$250K', valuation: '$3M', sector: 'Educación', stage: 'Seed', roi_potential: '150-250%' },
                { company: 'AgriTech Revolution', raise: '$1M', valuation: '$12M', sector: 'Agricultura', stage: 'Series B', roi_potential: '100-200%' },
              ].map((opp, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{opp.company}</h3>
                      <p className="text-sm text-gray-600">Busca recaudar {opp.raise} • {opp.stage}</p>
                    </div>
                    <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-medium">
                      {opp.roi_potential}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                    <div>
                      <p className="text-gray-600">Valuación</p>
                      <p className="font-bold text-gray-900">{opp.valuation}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Sector</p>
                      <p className="font-bold text-gray-900">{opp.sector}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Tipo</p>
                      <p className="font-bold text-gray-900">{opp.stage}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-emerald-500 text-white text-sm rounded hover:bg-emerald-600 transition font-medium">
                      Invertir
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

        {activeTab === 'performance' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Rendimiento Histórico</h2>
              
              <div className="space-y-4">
                {[
                  { period: 'Q1 2025', value: '$420,000', return: '+8.2%', status: '📈' },
                  { period: 'Q4 2024', value: '$388,500', return: '+12.5%', status: '📈' },
                  { period: 'Q3 2024', value: '$345,200', return: '+5.3%', status: '📈' },
                  { period: 'Q2 2024', value: '$328,000', return: '+15.2%', status: '📈' },
                  { period: 'Q1 2024', value: '$284,500', return: '+2.1%', status: '📈' },
                ].map((perf, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-gray-900">{perf.period}</p>
                      <p className="text-sm text-gray-600">Valor del Portafolio</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-600">{perf.value}</p>
                      <p className="text-sm font-semibold text-green-600">{perf.return}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Resumen de Retornos</h2>
              
              <div className="space-y-4">
                <div className="pb-4 border-b border-gray-200">
                  <p className="text-gray-600 text-sm">Retorno YTD</p>
                  <p className="text-2xl font-bold text-green-600">+18.5%</p>
                </div>
                <div className="pb-4 border-b border-gray-200">
                  <p className="text-gray-600 text-sm">Retorno Anual</p>
                  <p className="text-2xl font-bold text-emerald-600">+22.3%</p>
                </div>
                <div className="pb-4 border-b border-gray-200">
                  <p className="text-gray-600 text-sm">Diversificación</p>
                  <p className="text-2xl font-bold text-teal-600">5 Sectores</p>
                </div>
                <button className="w-full px-4 py-3 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 transition">
                  Descargar Reporte Completo
                </button>
              </div>
            </div>
          </div>
        )}
      </DashboardLayout>
    </ProtectedRoute>
  )
}
