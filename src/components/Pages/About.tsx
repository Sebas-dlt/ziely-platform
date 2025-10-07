import React from 'react';
import { Target, Users, Zap, Heart, Globe, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Sobre <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Ziely</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Conectamos empresas con el mejor talento de desarrollo en LATAM a través de una plataforma innovadora de crowdsolving impulsada por IA.
          </p>
        </div>

        {/* Mission */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mr-4">
              <Target className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Nuestra Misión</h2>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed">
            Democratizar el acceso al talento tecnológico de élite, permitiendo que empresas de cualquier tamaño puedan resolver sus desafíos de desarrollo con los mejores profesionales de Latinoamérica. Creamos oportunidades para desarrolladores talentosos mientras ayudamos a las empresas a innovar más rápido.
          </p>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Innovación</h3>
            <p className="text-gray-600 leading-relaxed">
              Utilizamos inteligencia artificial para conectar el talento correcto con cada proyecto, optimizando tiempo y recursos.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Comunidad</h3>
            <p className="text-gray-600 leading-relaxed">
              Construimos una comunidad vibrante de desarrolladores y empresas que comparten conocimiento y crecen juntos.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center mb-4">
              <Heart className="h-6 w-6 text-rose-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Impacto Social</h3>
            <p className="text-gray-600 leading-relaxed">
              A través de Ziely for Good, donamos el 5% de nuestras ganancias a proyectos tecnológicos sin fines de lucro.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl shadow-xl p-8 mb-12">
          <div className="grid md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-emerald-100">Desarrolladores Verificados</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-emerald-100">Proyectos Completados</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-emerald-100">Tasa de Satisfacción</div>
            </div>
          </div>
        </div>

        {/* Story */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Nuestra Historia</h2>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
            <p className="leading-relaxed">
              Ziely nació de una simple observación: existe un talento excepcional en Latinoamérica que no tiene las mismas oportunidades que en otros mercados, mientras que empresas de todo el mundo necesitan ese talento pero no saben cómo acceder a él de manera confiable.
            </p>
            <p className="leading-relaxed">
              Fundada en 2024, combinamos tecnología de vanguardia con un profundo entendimiento del ecosistema de desarrollo de software. Nuestra plataforma utiliza IA para hacer matching inteligente entre proyectos y desarrolladores, pero mantenemos el toque humano que garantiza la calidad.
            </p>
            <p className="leading-relaxed">
              Hoy, somos más que una plataforma. Somos un puente entre el talento y la oportunidad, un catalizador de innovación y un motor de impacto social positivo en la región.
            </p>
          </div>
        </div>

        {/* Team CTA */}
        <div className="bg-gray-900 rounded-2xl shadow-xl p-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">¿Quieres ser parte de nuestra historia?</h2>
          <p className="text-gray-300 mb-6 text-lg">
            Únete a nuestra comunidad de desarrolladores o inicia tu próximo proyecto con nosotros.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#developers"
              className="inline-flex items-center justify-center space-x-2 bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200"
            >
              <Users className="h-5 w-5" />
              <span>Únete como Desarrollador</span>
            </a>
            <a
              href="#clients"
              className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-emerald-600 hover:to-teal-600 transition-all duration-200"
            >
              <Zap className="h-5 w-5" />
              <span>Inicia un Proyecto</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
