import React from 'react';
import { Code, Star, Globe, Award, Users, TrendingUp } from 'lucide-react';
import Button from '../UI/Button';
import DeveloperFlow from '../DeveloperFlow/DeveloperFlow';
import { useState } from 'react';

const Developers: React.FC = () => {
  const [isDeveloperFlowOpen, setIsDeveloperFlowOpen] = useState(false);

  const benefits = [
    {
      icon: Globe,
      title: 'Oportunidades Globales',
      description: 'Compite por proyectos de empresas globales. Gana con tu PoC, trabaja remotamente desde cualquier lugar de LATAM.'
    },
    {
      icon: TrendingUp,
      title: 'Tarifas Competitivas',
      description: 'Gana competencias de PoC para ganar recompensas de $3K-$15K. Tus habilidades determinan tus ganancias, no tu ubicación.'
    },
    {
      icon: Award,
      title: 'Reconocimiento de Habilidades',
      description: 'Construye reputación ganando competencias de PoC. La IA te empareja con proyectos que muestran tu experiencia.'
    },
    {
      icon: Users,
      title: 'Apoyo Comunitario',
      description: 'Únete a una comunidad competitiva donde desarrolladores LATAM comparten estrategias y celebran victorias juntos.'
    }
  ];

  const skills = [
    'React & Next.js', 'Node.js', 'Python', 'AWS/GCP', 'Mobile Development',
    'AI/ML', 'Blockchain', 'DevOps', 'UI/UX Design', 'Data Science'
  ];

  const testimonials = [
    {
      name: 'Carlos Mendoza',
      role: 'Full Stack Developer',
      location: 'Mexico City, MX',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'Ziely me ayudó a encontrar proyectos increíbles que coinciden perfectamente con mis habilidades. El emparejamiento de IA es increíblemente preciso.',
      rating: 5,
      earnings: '47 PoCs ganados, $85k+ ganados (Miembro desde Ene 2024)'
    },
    {
      name: 'Ana Silva',
      role: 'Mobile Developer',
      location: 'São Paulo, BR',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'La plataforma me conecta con clientes de alta calidad que valoran mi trabajo. Mejor decisión para mi carrera freelance.',
      rating: 5,
      earnings: '63 PoCs ganados, $120k+ ganados (Miembro desde Dic 2023)'
    }
  ];

  return (
    <section id="developers" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6">
            <Code className="h-4 w-4 mr-2" />
            Para Desarrolladores LATAM
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Compite, Gana y Construye Tu
            <span className="text-emerald-500"> Reputación Global</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Únete por $5/mes, compite en nuestro Tablero de Recompensas con PoCs de 20 minutos. Gana proyectos de $3K-$15K,
            construye soluciones increíbles y establece tu reputación global con oportunidades emparejadas por IA.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                <benefit.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Skills Section */}
        <div className="bg-white rounded-3xl p-8 mb-16 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Habilidades Que Ganan Competencias de PoC
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium hover:bg-emerald-200 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Desarrolladores Que Ganaron Grande a Través de la Competencia
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                    <p className="text-gray-500 text-xs">{testimonial.location}</p>
                  </div>
                </div>
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                  <span className="ml-2 text-sm text-emerald-600 font-medium">
                    {testimonial.earnings}
                  </span>
                </div>

                <p className="text-gray-700 italic">
                  "{testimonial.content}"
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">
            ¿Listo para Empezar a Competir y Ganar?
          </h3>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Únete por $5/mes, accede al Tablero de Recompensas, compite con PoCs, gana proyectos de $3K-$15K y construye tu reputación global.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary" 
              size="lg"
              className="bg-white text-emerald-600 hover:bg-gray-50"
              onClick={() => setIsDeveloperFlowOpen(true)}
            >
              Únete por $5/mes
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-emerald-600"
              onClick={() => window.open('/developer/bounties', '_blank')}
            >
              Ver Proyectos Disponibles
            </Button>
            <div className="mt-4 text-center">
              <a 
                href="/developer/docs" 
                className="text-emerald-100 hover:text-white text-sm underline"
              >
                Leer Documentación para Desarrolladores →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Developer Flow Modal */}
      <DeveloperFlow 
        isOpen={isDeveloperFlowOpen} 
        onClose={() => setIsDeveloperFlowOpen(false)} 
      />
    </section>
  );
};

export default Developers;