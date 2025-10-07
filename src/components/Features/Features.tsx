import React from 'react';
import { Target, Users, Zap, Shield, Globe, Award, Coins, Sliders, Brain } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'Análisis de Proyecto con IA',
      description: 'La IA analiza tu proyecto, crea briefs detallados e invita a los mejores desarrolladores LATAM a competir con PoCs.',
      color: 'emerald'
    },
    {
      icon: Coins,
      title: 'Control de Alcance por Tokens',
      description: 'Compra paquetes de tokens ZLT (5M-100M+ tokens) para controlar el alcance. Más tokens = más desarrolladores compitiendo y características QA premium.',
      color: 'blue'
    },
    {
      icon: Users,
      title: 'Talento LATAM Pre-Verificado',
      description: 'Solo desarrolladores LATAM verificados en GitHub con historial comprobado pueden competir. Calidad garantizada desde el día uno.',
      color: 'orange'
    },
    {
      icon: Shield,
      title: 'Sistema de Recompensas Transparente',
      description: 'Ve múltiples soluciones PoC antes de elegir. Recompensas fijas, entregables claros y calidad garantizada a través de la competencia.',
      color: 'purple'
    },
    {
      icon: Zap,
      title: 'Prompts Impulsados por IA',
      description: 'Los desarrolladores competidores reciben prompts generados por IA y guía técnica para crear el mejor PoC posible para tu proyecto.',
      color: 'teal'
    },
    {
      icon: Award,
      title: 'Impacto Social LATAM',
      description: 'Cada competencia crea oportunidades para que desarrolladores LATAM muestren sus habilidades y crezcan sus carreras globalmente.',
      color: 'red'
    }
  ];

  const colorClasses = {
    emerald: 'bg-emerald-100 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white',
    blue: 'bg-blue-100 text-blue-600 group-hover:bg-blue-500 group-hover:text-white',
    orange: 'bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white',
    purple: 'bg-purple-100 text-purple-600 group-hover:bg-purple-500 group-hover:text-white',
    teal: 'bg-teal-100 text-teal-600 group-hover:bg-teal-500 group-hover:text-white',
    red: 'bg-red-100 text-red-600 group-hover:bg-red-500 group-hover:text-white'
  };

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Cómo Funciona la Competencia de PoC de Ziely
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Publica tu proyecto, recibe múltiples PoCs visuales de desarrolladores LATAM compitiendo,
            elige la mejor solución. La IA empareja talento, tú eliges al ganador.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-xl ${colorClasses[feature.color as keyof typeof colorClasses]} flex items-center justify-center mb-6 transition-all duration-300`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Process Steps */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">
            El Proceso de Ziely
          </h3>
          <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Un sistema transparente impulsado por IA diseñado para conectar proyectos con el talento adecuado.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Compra Tokens y Publica', desc: 'Compra tokens ZLT (5M-100M+), la IA analiza el proyecto e invita desarrolladores' },
              { step: '02', title: 'Competencia de PoC', desc: 'Hasta 5 desarrolladores compiten con PoCs visuales de 20 min mostrando su enfoque' },
              { step: '03', title: 'Elige al Ganador', desc: 'Revisa todos los PoCs, selecciona la mejor solución y desarrollador' },
              { step: '04', title: 'Construye y Entrega', desc: 'El desarrollador elegido construye con asistencia de IA, tokens consumidos por características usadas' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;