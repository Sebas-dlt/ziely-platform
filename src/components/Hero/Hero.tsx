import React from 'react';
import { useState } from 'react';
import { ArrowRight, Target, Zap, Users, Code } from 'lucide-react';
import Button from '../UI/Button';
import ProjectFlow from '../ProjectFlow/ProjectFlow';
import DeveloperFlow from '../DeveloperFlow/DeveloperFlow';

const Hero: React.FC = () => {
  const [isProjectFlowOpen, setIsProjectFlowOpen] = useState(false);
  const [isDeveloperFlowOpen, setIsDeveloperFlowOpen] = useState(false);

  const stats = [
    { label: 'Desarrolladores Activos', value: '2,500+', icon: Users },
    { label: 'Proyectos Completados', value: '1,200+', icon: Target },
    { label: 'Líneas de Código', value: '50M+', icon: Code },
  ];

  return (
    <section className="relative pt-24 pb-20 sm:pt-32 sm:pb-24 lg:pt-40 bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-emerald-100 opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-blue-100 opacity-20 animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          {/* Content */}
          <div className="lg:col-span-6">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-8">
              <Zap className="h-4 w-4 mr-2" />
              Plataforma de Crowdsolving con IA
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Transforma
              <span className="text-emerald-500"> Problemas</span>
              <br />
              en
              <span className="text-emerald-500"> Soluciones</span>
            </h1>

            {/* Subheading */}
            <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-2xl">
              Publica tu proyecto, recibe análisis de IA y múltiples PoCs visuales de desarrolladores LATAM compitiendo.
              Elige la mejor solución antes de comprometerte. Precios basados en tokens, calidad garantizada.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button
                variant="primary"
                size="lg"
                icon={Target}
                className="w-full sm:w-auto"
                onClick={() => setIsProjectFlowOpen(true)}
              >
                Iniciar Competencia de PoC
              </Button>
              <Button
                variant="outline"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
                className="w-full sm:w-auto"
                onClick={() => setIsDeveloperFlowOpen(true)}
              >
                Únete por $5/mes
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start space-x-2 mb-2">
                    <stat.icon className="h-5 w-5 text-emerald-500" />
                    <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
                  </div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="mt-12 lg:mt-0 lg:col-span-6">
            <div className="relative">
              {/* Main Circle */}
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl">
                <Target className="h-32 w-32 text-white" />
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <Code className="h-8 w-8 text-white" />
              </div>
              
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center shadow-lg animate-bounce delay-500">
                <Users className="h-8 w-8 text-white" />
              </div>
              
              <div className="absolute top-1/2 -right-8 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <Zap className="h-6 w-6 text-white" />
              </div>

              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 320 320">
                <defs>
                  <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                <path
                  d="M 60 60 Q 160 160 260 260"
                  stroke="url(#line-gradient)"
                  strokeWidth="2"
                  fill="none"
                  className="animate-pulse"
                />
                <path
                  d="M 260 60 Q 160 160 60 260"
                  stroke="url(#line-gradient)"
                  strokeWidth="2"
                  fill="none"
                  className="animate-pulse delay-1000"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Tagline */}
      <div className="relative text-center mt-16">
        <p className="text-lg text-gray-500 font-medium">
          <span className="text-emerald-500">Ayudándote a alcanzar tus metas</span> — Una solución a la vez.
        </p>
      </div>

      {/* Project Flow Modal */}
      <ProjectFlow 
        isOpen={isProjectFlowOpen} 
        onClose={() => setIsProjectFlowOpen(false)} 
      />

      {/* Developer Flow Modal */}
      <DeveloperFlow 
        isOpen={isDeveloperFlowOpen} 
        onClose={() => setIsDeveloperFlowOpen(false)} 
      />
    </section>
  );
};

export default Hero;