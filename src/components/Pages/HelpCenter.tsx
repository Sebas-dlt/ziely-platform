import React, { useState } from 'react';
import { Search, HelpCircle, BookOpen, MessageCircle, Mail, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';

const HelpCenter: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const categories = [
    {
      icon: BookOpen,
      title: 'Primeros Pasos',
      description: 'Aprende cómo usar la plataforma',
      articles: 12
    },
    {
      icon: MessageCircle,
      title: 'Para Clientes',
      description: 'Guías para publicar proyectos',
      articles: 18
    },
    {
      icon: HelpCircle,
      title: 'Para Desarrolladores',
      description: 'Cómo participar en proyectos',
      articles: 15
    }
  ];

  const faqs = [
    {
      question: '¿Cómo funciona el proceso de matching con desarrolladores?',
      answer: 'Nuestro sistema de IA analiza los requisitos de tu proyecto y los compara con las habilidades, experiencia y disponibilidad de nuestra red de desarrolladores verificados. Seleccionamos automáticamente a los candidatos más calificados que reciben una notificación para enviar propuestas.'
    },
    {
      question: '¿Cuánto tiempo toma recibir propuestas para mi proyecto?',
      answer: 'Típicamente, empezarás a recibir propuestas de prueba de concepto (PoC) dentro de las primeras 24-48 horas después de publicar tu proyecto. El tiempo puede variar según la complejidad y los requisitos específicos.'
    },
    {
      question: '¿Qué es un PoC (Proof of Concept)?',
      answer: 'Un PoC es una demostración preliminar donde los desarrolladores muestran su enfoque para resolver tu proyecto. Incluye arquitectura propuesta, estimaciones de tiempo, tecnologías a utilizar y un plan de implementación. Te permite evaluar diferentes soluciones antes de comprometerte.'
    },
    {
      question: '¿Cómo se garantiza la calidad del código?',
      answer: 'Implementamos múltiples capas de aseguramiento de calidad: verificación de desarrolladores, revisiones de código por pares, pruebas automatizadas, y métricas de rendimiento. Además, puedes definir tus propios estándares de calidad en los requisitos del proyecto.'
    },
    {
      question: '¿Qué métodos de pago aceptan?',
      answer: 'Aceptamos tarjetas de crédito/débito principales (Visa, Mastercard, American Express), transferencias bancarias, y PayPal. Los pagos se procesan de forma segura a través de Stripe, y el dinero se mantiene en custodia hasta que apruebes cada hito completado.'
    },
    {
      question: '¿Qué pasa si no estoy satisfecho con el trabajo?',
      answer: 'Si un hito no cumple con los criterios acordados, puedes solicitar revisiones sin costo adicional. Nuestro sistema de pagos por hitos protege tu inversión: solo liberas el pago cuando estés satisfecho. Si hay disputas, nuestro equipo de soporte media para encontrar una solución justa.'
    },
    {
      question: '¿Cómo me registro como desarrollador?',
      answer: 'Haz clic en "Únete como Desarrollador", completa tu perfil con tu experiencia y habilidades, y realiza nuestras pruebas de verificación técnica. Una vez aprobado, podrás ver proyectos que coincidan con tu perfil y enviar propuestas.'
    },
    {
      question: '¿Ziely cobra comisiones?',
      answer: 'Para clientes: no cobramos comisión adicional, el precio que ves es el precio final. Para desarrolladores: aplicamos una comisión del 15% sobre los pagos recibidos, que cubre soporte, protección de pagos, y acceso a herramientas de la plataforma.'
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Back Button */}
        <div className="mb-8">
          <a
            href="/"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-emerald-600 transition-colors group"
          >
            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform duration-200" />
            <span className="font-medium">Volver al inicio</span>
          </a>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Centro de <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Ayuda</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Encuentra respuestas rápidas a tus preguntas
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Busca tu pregunta..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-200 cursor-pointer group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                <category.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{category.title}</h3>
              <p className="text-gray-600 mb-3">{category.description}</p>
              <div className="text-sm text-emerald-600 font-medium">
                {category.articles} artículos
              </div>
            </div>
          ))}
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Preguntas Frecuentes
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden hover:border-emerald-300 transition-colors duration-200"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <span className="font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-5 pt-2 bg-gray-50 border-t border-gray-200">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl shadow-xl p-8 text-center text-white">
          <Mail className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">¿No encontraste lo que buscabas?</h2>
          <p className="text-emerald-100 mb-6 text-lg">
            Nuestro equipo de soporte está aquí para ayudarte
          </p>
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200"
          >
            <MessageCircle className="h-5 w-5" />
            <span>Contactar Soporte</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
