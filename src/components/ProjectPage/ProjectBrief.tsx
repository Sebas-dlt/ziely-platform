import React, { useState } from 'react';
import { FileText, Target, Users, Image, CreditCard as Edit2, Save } from 'lucide-react';
import Button from '../UI/Button';

interface ProjectBriefProps {
  projectData: any;
}

const ProjectBrief: React.FC<ProjectBriefProps> = ({ projectData }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [briefData, setBriefData] = useState({
    description: projectData.description || '',
    objectives: projectData.objectives || [''],
    useCases: projectData.useCases || [''],
    targetAudience: projectData.targetAudience || '',
    designReferences: projectData.designReferences || ['']
  });

  const handleSave = () => {
    setIsEditing(false);
    alert('Brief actualizado correctamente');
  };

  const addItem = (field: 'objectives' | 'useCases' | 'designReferences') => {
    setBriefData({
      ...briefData,
      [field]: [...briefData[field], '']
    });
  };

  const updateItem = (field: 'objectives' | 'useCases' | 'designReferences', index: number, value: string) => {
    const newItems = [...briefData[field]];
    newItems[index] = value;
    setBriefData({
      ...briefData,
      [field]: newItems
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-semibold text-gray-900 flex items-center">
            <FileText className="h-6 w-6 mr-3 text-blue-500" />
            Brief del Proyecto
          </h3>
          <button
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
          >
            {isEditing ? (
              <>
                <Save className="h-4 w-4" />
                <span>Guardar</span>
              </>
            ) : (
              <>
                <Edit2 className="h-4 w-4" />
                <span>Editar Brief</span>
              </>
            )}
          </button>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed">
          Este documento define la visión general, objetivos y contexto de tu proyecto. Será compartido con tu equipo de desarrollo para asegurar una comprensión completa de tus expectativas y requisitos.
        </p>
      </div>

      {/* Project Description */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
          <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-3">
            <FileText className="h-4 w-4" />
          </div>
          Descripción del Proyecto
        </h4>
        {isEditing ? (
          <textarea
            value={briefData.description}
            onChange={(e) => setBriefData({ ...briefData, description: e.target.value })}
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Describe tu proyecto en detalle: ¿Qué problema resuelve? ¿Cuál es su propósito principal? ¿Qué valor aporta a los usuarios finales?"
          />
        ) : (
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-700 leading-relaxed text-sm">
              {briefData.description || 'No hay descripción disponible. Haz clic en "Editar Brief" para agregar una.'}
            </p>
          </div>
        )}
      </div>

      {/* Objectives & Goals */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
          <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mr-3">
            <Target className="h-4 w-4" />
          </div>
          Objetivos y Metas
        </h4>
        <div className="space-y-3">
          {briefData.objectives.map((objective, index) => (
            <div key={index} className="flex items-start space-x-3">
              <span className="text-emerald-500 font-bold mt-1">•</span>
              {isEditing ? (
                <input
                  type="text"
                  value={objective}
                  onChange={(e) => updateItem('objectives', index, e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Ej: Aumentar la retención de usuarios en un 30% durante el primer trimestre"
                />
              ) : (
                <p className="flex-1 text-gray-700 text-sm">{objective || 'Objetivo no definido'}</p>
              )}
            </div>
          ))}
          {isEditing && (
            <button
              onClick={() => addItem('objectives')}
              className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
            >
              + Agregar objetivo
            </button>
          )}
        </div>
      </div>

      {/* Use Cases */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
          <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mr-3">
            <Users className="h-4 w-4" />
          </div>
          Casos de Uso Principales
        </h4>
        <p className="text-xs text-gray-600 mb-4">
          Describe cómo los usuarios interactuarán con tu aplicación
        </p>
        <div className="space-y-3">
          {briefData.useCases.map((useCase, index) => (
            <div key={index} className="bg-orange-50 p-3 rounded-lg">
              {isEditing ? (
                <textarea
                  value={useCase}
                  onChange={(e) => updateItem('useCases', index, e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Ej: Un usuario ingresa a la plataforma, explora productos mediante recomendaciones personalizadas, y completa la compra de forma intuitiva en menos de 3 pasos"
                />
              ) : (
                <p className="text-gray-700 text-sm">{useCase || 'Caso de uso no definido'}</p>
              )}
            </div>
          ))}
          {isEditing && (
            <button
              onClick={() => addItem('useCases')}
              className="text-sm text-orange-600 hover:text-orange-700 font-medium"
            >
              + Agregar caso de uso
            </button>
          )}
        </div>
      </div>

      {/* Target Audience */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
          <div className="w-8 h-8 bg-teal-100 text-teal-600 rounded-lg flex items-center justify-center mr-3">
            <Users className="h-4 w-4" />
          </div>
          Audiencia Objetivo
        </h4>
        {isEditing ? (
          <textarea
            value={briefData.targetAudience}
            onChange={(e) => setBriefData({ ...briefData, targetAudience: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            placeholder="Describe tu audiencia objetivo: demografía, ubicación geográfica, necesidades específicas, comportamientos de compra, nivel de alfabetización digital, etc."
          />
        ) : (
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-700 leading-relaxed text-sm">
              {briefData.targetAudience || 'No hay audiencia definida. Haz clic en "Editar Brief" para agregar información.'}
            </p>
          </div>
        )}
      </div>

      {/* Design References & Mood Board */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
          <div className="w-8 h-8 bg-rose-100 text-rose-600 rounded-lg flex items-center justify-center mr-3">
            <Image className="h-4 w-4" />
          </div>
          Referencias de Diseño
        </h4>
        <p className="text-xs text-gray-600 mb-4">
          Comparte enlaces de sitios web, aplicaciones o ejemplos de diseño que sirvan como referencia visual para tu proyecto
        </p>
        <div className="space-y-3">
          {briefData.designReferences.map((reference, index) => (
            <div key={index} className="flex items-center space-x-3">
              {isEditing ? (
                <input
                  type="url"
                  value={reference}
                  onChange={(e) => updateItem('designReferences', index, e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                  placeholder="https://ejemplo.com o descripción del estilo"
                />
              ) : (
                <a
                  href={reference}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-blue-600 hover:text-blue-700 text-sm underline"
                >
                  {reference || 'Referencia no definida'}
                </a>
              )}
            </div>
          ))}
          {isEditing && (
            <button
              onClick={() => addItem('designReferences')}
              className="text-sm text-rose-600 hover:text-rose-700 font-medium"
            >
              + Agregar referencia
            </button>
          )}
        </div>
      </div>

      {/* Info Footer */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <FileText className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-blue-900 text-sm mb-1">
              ¿Por qué es importante el Brief?
            </h4>
            <p className="text-blue-800 text-xs leading-relaxed">
              Un brief detallado permite a tu equipo de desarrollo comprender tu visión desde el inicio, reduciendo ambigüedades y asegurando que las soluciones propuestas se alineen con tus objetivos estratégicos. Puedes actualizar este documento en cualquier momento antes de procesar el pago inicial.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectBrief;
