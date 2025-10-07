import React from 'react';
import { CircleUser as UserCircle, MessageCircle, CheckCircle, Clock, Shield } from 'lucide-react';
import ProjectChat from './ProjectChat';

interface ProjectAIAssistantProps {
  projectId: string;
  isProjectActive: boolean;
  onStartProject: () => void;
}

const ProjectAIAssistant: React.FC<ProjectAIAssistantProps> = ({
  projectId,
  isProjectActive,
  onStartProject
}) => {
  if (!isProjectActive) {
    return (
      <div className="space-y-6">
        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <UserCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-blue-900 text-sm mb-1">
                Vista Previa del Agente PM
              </h4>
              <p className="text-blue-800 text-xs leading-relaxed">
                Este chat se activará después del pago inicial. Aquí podrás comunicarte directamente con tu Agente de Gestión de Proyectos asignado para coordinar con el equipo de desarrollo, recibir actualizaciones de progreso, resolver dudas técnicas y gestionar cambios en el proyecto.
              </p>
            </div>
          </div>
        </div>

      <div className="relative">
        {/* Blurred Content */}
        <div className="filter blur-sm pointer-events-none">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full animate-pulse"></div>
                <div>
                  <div className="h-4 w-32 bg-white/20 rounded animate-pulse mb-1"></div>
                  <div className="h-3 w-48 bg-white/20 rounded animate-pulse"></div>
                </div>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-3/4"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Preview Card */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Funcionalidades del Agente PM</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3 p-4 bg-emerald-50 rounded-lg">
              <MessageCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-emerald-900 text-sm mb-1">Chat Directo</h4>
                <p className="text-emerald-700 text-xs">Comunicación instantánea con tu PM dedicado 24/7</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg">
              <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-blue-900 text-sm mb-1">Actualizaciones de Progreso</h4>
                <p className="text-blue-700 text-xs">Reportes regulares del estado del proyecto</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-orange-50 rounded-lg">
              <Clock className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-orange-900 text-sm mb-1">Coordinación de Equipo</h4>
                <p className="text-orange-700 text-xs">Gestión del equipo de desarrollo asignado</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-teal-50 rounded-lg">
              <Shield className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-teal-900 text-sm mb-1">Soporte Técnico</h4>
                <p className="text-teal-700 text-xs">Resolución de dudas y consultas técnicas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Example Chat Preview */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Vista Previa del Chat</h3>
          <div className="border border-gray-200 rounded-lg p-4 space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                PM
              </div>
              <div className="flex-1 bg-emerald-50 rounded-lg p-3">
                <p className="text-sm text-gray-700">
                  ¡Hola! Soy tu Agente PM asignado. Una vez que inicies el proyecto, estaré aquí para ayudarte con cualquier consulta, coordinar con el equipo de desarrollo y mantener el proyecto en marcha.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3 justify-end">
              <div className="flex-1 bg-blue-50 rounded-lg p-3 max-w-md">
                <p className="text-sm text-gray-700 text-right">
                  Ejemplo: ¿Cómo va el progreso del primer hito?
                </p>
              </div>
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                Tú
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    );
  }

  return <ProjectChat projectId={projectId} userRole="client" />;
};

export default ProjectAIAssistant;