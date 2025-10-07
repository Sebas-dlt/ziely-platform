import React from 'react';
import { Code, Download, FileText } from 'lucide-react';

interface ProjectImplementationProps {
  projectData: any;
  isProjectActive: boolean;
  onStartProject: () => void;
}

const ProjectImplementation: React.FC<ProjectImplementationProps> = ({
  projectData,
  isProjectActive,
  onStartProject
}) => {

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900 flex items-center">
            <FileText className="h-5 w-5 mr-2 text-blue-500" />
            Guía de Implementación y Documentación
          </h3>
          <div className="flex space-x-2">
            <button className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
              <Download className="h-4 w-4" />
              <span className="text-xs sm:text-sm">Descargar Guía</span>
            </button>
          </div>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          Esta guía describe la documentación técnica profesional que recibirás al finalizar tu proyecto. Incluye especificaciones de arquitectura, documentación de APIs, manuales de usuario, guías de deployment y mantenimiento.
        </p>

        {/* Info Alert */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Code className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-blue-900 text-sm mb-1">¿Qué documentación recibirás?
              </h4>
              <p className="text-blue-800 text-xs leading-relaxed">
                Al completar tu proyecto, recibirás documentación exhaustiva que facilita el mantenimiento, escalabilidad y transferencia de conocimiento. Todos los entregables siguen estándares profesionales de la industria y mejores prácticas de documentación.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Architecture Documentation */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
          <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-3">
            <Code className="h-4 w-4" />
          </div>
          1. Arquitectura del Sistema
        </h4>
        <div className="bg-gray-50 p-4 rounded-lg mb-3">
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            Documentación exhaustiva de la arquitectura del sistema, incluyendo diagramas técnicos y especificaciones:
          </p>
          <ul className="text-sm text-gray-700 space-y-2 ml-4">
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              <span><strong>Diagramas de arquitectura:</strong> Representación visual de componentes, servicios y sus relaciones</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              <span><strong>Decisiones arquitectónicas:</strong> Fundamentación de tecnologías, frameworks y patrones de diseño seleccionados</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              <span><strong>Flujo de datos:</strong> Cómo la información fluye a través del sistema</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              <span><strong>Infraestructura:</strong> Configuración de servidores, bases de datos y servicios cloud</span>
            </li>
          </ul>
        </div>
        <div className="text-xs text-gray-500 bg-gray-100 p-3 rounded border-l-4 border-blue-400">
          <strong>Ejemplo de entregable:</strong> "Arquitectura distribuida basada en microservicios con frontend React, backend Node.js/Express, base de datos relacional PostgreSQL, sistema de caché Redis, orquestación mediante Kubernetes, y despliegue en infraestructura AWS con contenedores Docker."
        </div>
      </div>

      {/* API Documentation */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
          <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mr-3">
            <FileText className="h-4 w-4" />
          </div>
          2. Documentación de API
        </h4>
        <div className="bg-gray-50 p-4 rounded-lg mb-3">
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            Especificación completa de la interfaz de programación de aplicaciones (API), incluyendo:
          </p>
          <ul className="text-sm text-gray-700 space-y-2 ml-4">
            <li className="flex items-start">
              <span className="text-emerald-500 mr-2">•</span>
              <span><strong>Especificación de endpoints:</strong> Documentación detallada de rutas, métodos HTTP, parámetros y respuestas</span>
            </li>
            <li className="flex items-start">
              <span className="text-emerald-500 mr-2">•</span>
              <span><strong>Request/Response:</strong> Ejemplos de solicitudes y respuestas con estructuras JSON</span>
            </li>
            <li className="flex items-start">
              <span className="text-emerald-500 mr-2">•</span>
              <span><strong>Autenticación y autorización:</strong> Implementación de seguridad, manejo de tokens JWT y control de acceso</span>
            </li>
            <li className="flex items-start">
              <span className="text-emerald-500 mr-2">•</span>
              <span><strong>Códigos de error:</strong> Lista de errores posibles y cómo manejarlos</span>
            </li>
          </ul>
        </div>
        <div className="text-xs text-gray-500 bg-gray-100 p-3 rounded border-l-4 border-emerald-400 font-mono">
          <strong>Ejemplo:</strong><br/>
          POST /api/v1/users<br/>
          Body: &#123; "email": "user@example.com", "name": "John Doe" &#125;<br/>
          Response: &#123; "id": "uuid", "email": "user@example.com", "created_at": "2025-10-01" &#125;
        </div>
      </div>

      {/* Developer Guide */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
          <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mr-3">
            <Code className="h-4 w-4" />
          </div>
          3. Guía de Desarrollo
        </h4>
        <div className="bg-gray-50 p-4 rounded-lg mb-3">
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            Manual para desarrolladores que necesiten extender o mantener el proyecto:
          </p>
          <ul className="text-sm text-gray-700 space-y-2 ml-4">
            <li className="flex items-start">
              <span className="text-orange-500 mr-2">•</span>
              <span><strong>Setup del proyecto:</strong> Pasos para instalar dependencias y configurar el entorno local</span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-2">•</span>
              <span><strong>Estructura de carpetas:</strong> Organización del código y propósito de cada directorio</span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-2">•</span>
              <span><strong>Convenciones de código:</strong> Estándares de nomenclatura, formato y buenas prácticas</span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-2">•</span>
              <span><strong>Testing:</strong> Cómo ejecutar tests y escribir nuevas pruebas</span>
            </li>
          </ul>
        </div>
      </div>

      {/* User Guide */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
          <div className="w-8 h-8 bg-teal-100 text-teal-600 rounded-lg flex items-center justify-center mr-3">
            <FileText className="h-4 w-4" />
          </div>
          4. Manual de Usuario
        </h4>
        <div className="bg-gray-50 p-4 rounded-lg mb-3">
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            Guía completa para usuarios finales de tu aplicación:
          </p>
          <ul className="text-sm text-gray-700 space-y-2 ml-4">
            <li className="flex items-start">
              <span className="text-teal-500 mr-2">•</span>
              <span><strong>Primeros pasos:</strong> Cómo registrarse y comenzar a usar la aplicación</span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-500 mr-2">•</span>
              <span><strong>Funcionalidades:</strong> Descripción detallada de cada característica y cómo usarla</span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-500 mr-2">•</span>
              <span><strong>Screenshots:</strong> Imágenes de la interfaz con anotaciones explicativas</span>
            </li>
            <li className="flex items-start">
              <span className="text-teal-500 mr-2">•</span>
              <span><strong>FAQ:</strong> Preguntas frecuentes y soluciones a problemas comunes</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Deployment Guide */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
          <div className="w-8 h-8 bg-red-100 text-red-600 rounded-lg flex items-center justify-center mr-3">
            <Download className="h-4 w-4" />
          </div>
          5. Guía de Deployment
        </h4>
        <div className="bg-gray-50 p-4 rounded-lg mb-3">
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            Instrucciones paso a paso para desplegar la aplicación:
          </p>
          <ul className="text-sm text-gray-700 space-y-2 ml-4">
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              <span><strong>Configuración de producción:</strong> Variables de entorno y configuraciones necesarias</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              <span><strong>Proceso de deployment:</strong> Comandos y pasos para desplegar en producción</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              <span><strong>CI/CD:</strong> Configuración de pipelines de integración y despliegue continuo</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              <span><strong>Monitoreo:</strong> Herramientas y prácticas para monitorear la aplicación en producción</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProjectImplementation;