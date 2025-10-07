import React from 'react';
import { useState } from 'react';
import { Target, Shield, Clock, DollarSign, CheckCircle, Users, Coins, Sliders } from 'lucide-react';
import Button from '../UI/Button';
import ProjectFlow from '../ProjectFlow/ProjectFlow';

const Clients: React.FC = () => {
  const [isProjectFlowOpen, setIsProjectFlowOpen] = useState(false);

  const advantages = [
    {
      icon: Coins,
      title: 'Precios Basados en Tokens',
      description: 'Compra paquetes de tokens ZLT para controlar el alcance. 5M tokens ($50) a 100M+ tokens ($1000+) para diferentes tamaños de proyecto.',
      stat: '1M ZLT = $10'
    },
    {
      icon: DollarSign,
      title: 'Recompensas Transparentes',
      description: 'Establece recompensas fijas, ve múltiples soluciones PoC, elige al ganador. Sin sorpresas, calidad garantizada.',
      stat: 'Recompensas fijas'
    },
    {
      icon: Shield,
      title: 'Calidad Garantizada',
      description: 'Ve prueba de concepto antes de elegir. Desarrolladores pre-verificados compiten para mostrarte su mejor trabajo.',
      stat: 'Tasa de éxito 98%'
    },
    {
      icon: Clock,
      title: 'Acelerado por IA',
      description: 'La IA empareja a los mejores desarrolladores para tu proyecto. Compiten con PoCs en 20 minutos.',
      stat: '3x más rápido'
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Define Proyecto y Tokens',
      description: 'Describe tu proyecto y usa el control de tokens para establecer alcance y complejidad.',
      icon: Target
    },
    {
      step: '02',
      title: 'Plan y Emparejamiento IA',
      description: 'La IA genera desglose del proyecto y te empareja con desarrolladores pre-verificados.',
      icon: Users
    },
    {
      step: '03',
      title: 'Revisar Propuestas',
      description: 'Revisa propuestas de desarrolladores con prompts generados por IA y enfoques técnicos.',
      icon: CheckCircle
    },
    {
      step: '04',
      title: 'Construir y Recompensar',
      description: 'Los desarrolladores construyen con asistencia de IA, tú pagas la recompensa más bonos de rendimiento.',
      icon: Shield
    }
  ];

  const caseStudies = [
    {
      company: 'TechStart Inc.',
      industry: 'FinTech',
      challenge: 'Sistema de procesamiento de pagos en tiempo real (proyecto de 500 ZLT)',
      solution: 'Construcción de microservicios escalables con prompts de arquitectura generados por IA',
      results: ['Recompensa de $8,000 + bono de rendimiento de $2,000', '99.9% de tiempo activo', 'Entrega en 3 semanas'],
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop'
    },
    {
      company: 'GrowthLab',
      industry: 'E-commerce',
      challenge: 'App móvil con recomendaciones IA (proyecto de 300 ZLT)',
      solution: 'App React Native con integración ML y desarrollo asistido por IA',
      results: ['Recompensa de $5,000 + bono de impacto social', 'Calificación de 4.8 en app store', 'Entrega en 2 semanas'],
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop'
    }
  ];

  return (
    <section id="clients" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6">
            <Target className="h-4 w-4 mr-2" />
            Para Líderes de Negocios
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Ve Múltiples Soluciones Antes de
            <span className="text-emerald-500"> Elegir Tu Desarrollador</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Publica tu proyecto y recibe múltiples PoCs visuales de desarrolladores LATAM compitiendo.
            Elige el mejor enfoque antes de comprometerte con el proyecto completo.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl border border-gray-100 hover:border-emerald-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <advantage.icon className="h-8 w-8" />
              </div>
              <div className="text-2xl font-bold text-emerald-500 mb-2">
                {advantage.stat}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {advantage.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {advantage.description}
              </p>
            </div>
          ))}
        </div>

        {/* Process Steps */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Cómo Funciona para Clientes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connection Line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-emerald-200 to-transparent transform translate-x-4"></div>
                )}
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <step.icon className="h-8 w-8 text-emerald-500 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Case Studies */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Historias de Éxito
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <img
                  src={study.image}
                  alt={study.company}
                  className="w-full h-48 object-cover"
                />
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-semibold text-gray-900">
                      {study.company}
                    </h4>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                      {study.industry}
                    </span>
                  </div>
                  
                  <div className="mb-4">
                    <h5 className="font-medium text-gray-900 mb-1">Challenge:</h5>
                    <p className="text-gray-600 text-sm">{study.challenge}</p>
                  </div>
                  
                  <div className="mb-4">
                    <h5 className="font-medium text-gray-900 mb-1">Solution:</h5>
                    <p className="text-gray-600 text-sm">{study.solution}</p>
                  </div>
                  
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Results:</h5>
                    <div className="space-y-1">
                      {study.results.map((result, idx) => (
                        <div key={idx} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 flex-shrink-0" />
                          <span className="text-gray-600">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">
            ¿Listo para Ver Múltiples Soluciones para Tu Proyecto?
          </h3>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Compra tokens ZLT, publica tu proyecto, recibe PoCs compitiendo de desarrolladores LATAM, elige la mejor solución.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary" 
              size="lg"
              className="bg-white text-emerald-600 hover:bg-gray-50"
              onClick={() => setIsProjectFlowOpen(true)}
            >
              Comprar Tokens e Iniciar
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-emerald-600"
            >
              Ver Paquetes de Tokens
            </Button>
          </div>
        </div>

        {/* Project Flow Modal */}
        <ProjectFlow 
          isOpen={isProjectFlowOpen} 
          onClose={() => setIsProjectFlowOpen(false)} 
        />
      </div>
    </section>
  );
};

export default Clients;