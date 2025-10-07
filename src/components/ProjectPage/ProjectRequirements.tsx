import React, { useState } from 'react';
import { Settings, HelpCircle, Plus, CreditCard as Edit2, Upload, Github, Package } from 'lucide-react';
import Button from '../UI/Button';

interface ProjectRequirementsProps {
  projectData: any;
  isProjectActive: boolean;
  onStartProject: () => void;
}

const ProjectRequirements: React.FC<ProjectRequirementsProps> = ({
  projectData,
  isProjectActive,
  onStartProject
}) => {
  const [isEditingQuestions, setIsEditingQuestions] = useState(false);
  const [isEditingRequirements, setIsEditingRequirements] = useState(false);
  const [showAddRequirement, setShowAddRequirement] = useState(false);
  const [newRequirement, setNewRequirement] = useState({
    title: '',
    description: '',
    priority: 'medium'
  });
  const [codebaseUrl, setCodebaseUrl] = useState('');
  const [codebaseType, setCodebaseType] = useState<'github' | 'zip' | null>(null);

  const handleAddRequirement = () => {
    if (newRequirement.title && newRequirement.description) {
      alert(`Requisito agregado: ${newRequirement.title}`);
      setNewRequirement({ title: '', description: '', priority: 'medium' });
      setShowAddRequirement(false);
    }
  };

  const handleSaveCodebase = () => {
    if (codebaseUrl) {
      alert(`Código base guardado: ${codebaseUrl}`);
      setCodebaseType(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <HelpCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-blue-900 text-sm mb-1">
              Define los Requisitos de tu Proyecto
            </h4>
            <p className="text-blue-800 text-xs leading-relaxed">
              Define y ajusta los requisitos técnicos de tu proyecto. Especifica decisiones tecnológicas clave, estándares de calidad, y expectativas de desarrollo que guiarán al equipo durante la implementación.
            </p>
          </div>
        </div>
      </div>

      {/* Key Questions */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900 flex items-center">
            <HelpCircle className="h-5 w-5 mr-2 text-orange-500" />
            Preguntas Clave del Proyecto
          </h3>
          <button
            onClick={() => setIsEditingQuestions(!isEditingQuestions)}
            className="flex items-center space-x-2 px-3 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors text-sm"
          >
            <Edit2 className="h-4 w-4" />
            <span>{isEditingQuestions ? 'Guardar' : 'Modificar'}</span>
          </button>
        </div>

        <div className="space-y-4">
          {projectData.aiAnalysis?.keyQuestions?.map((question: any, index: number) => (
            <div key={question.id || index} className="bg-orange-50 p-4 rounded-lg">
              <p className="text-orange-900 font-semibold text-sm sm:text-base mb-3">
                {question.question}
              </p>
              <div className="flex flex-wrap gap-2">
                {question.options?.map((option: string, idx: number) => (
                  <button
                    key={idx}
                    disabled={!isEditingQuestions}
                    className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                      option === question.selected
                        ? 'bg-orange-600 text-white font-medium shadow-sm'
                        : 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                    } ${isEditingQuestions ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {isEditingQuestions && (
          <div className="mt-4 p-3 bg-orange-100 rounded-lg">
            <p className="text-xs text-orange-800">
              💡 Selecciona las opciones que mejor se ajusten a tus necesidades. Las modificaciones se aplicarán automáticamente al guardar.
            </p>
          </div>
        )}
      </div>

      {/* Advanced Requirements */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 flex items-center">
              <Settings className="h-5 w-5 mr-2 text-blue-500" />
              Requisitos Avanzados
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              Especificaciones técnicas, estándares de calidad y mejores prácticas que debe seguir tu equipo de desarrollo
            </p>
          </div>
          <button
            onClick={() => setShowAddRequirement(!showAddRequirement)}
            className="flex items-center space-x-2 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm"
          >
            <Plus className="h-4 w-4" />
            <span>Agregar</span>
          </button>
        </div>

        {/* Add New Requirement Form */}
        {showAddRequirement && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-semibold text-gray-900 text-sm mb-3">Nuevo Requisito</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Título</label>
                <input
                  type="text"
                  value={newRequirement.title}
                  onChange={(e) => setNewRequirement({ ...newRequirement, title: e.target.value })}
                  placeholder="Ej: Cobertura mínima de tests unitarios del 80%"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Descripción</label>
                <textarea
                  value={newRequirement.description}
                  onChange={(e) => setNewRequirement({ ...newRequirement, description: e.target.value })}
                  placeholder="Describe el requisito técnico con el nivel de detalle necesario para su correcta implementación..."
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Prioridad</label>
                <select
                  value={newRequirement.priority}
                  onChange={(e) => setNewRequirement({ ...newRequirement, priority: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="low">Baja</option>
                  <option value="medium">Media</option>
                  <option value="high">Alta</option>
                  <option value="critical">Crítica</option>
                </select>
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleAddRequirement}
                >
                  Agregar Requisito
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowAddRequirement(false)}
                >
                  Cancelar
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
          {projectData.advancedRequirements?.map((requirement: any, index: number) => (
            <div key={requirement.id || index} className={`p-3 sm:p-4 rounded-lg border-l-4 ${
              requirement.priority === 'critical' ? 'bg-red-50 border-red-400' :
              requirement.priority === 'high' ? 'bg-orange-50 border-orange-400' :
              requirement.priority === 'medium' ? 'bg-blue-50 border-blue-400' :
              'bg-gray-50 border-gray-400'
            }`}>
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-gray-900 text-sm">{requirement.title}</h4>
                <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${
                  requirement.priority === 'critical' ? 'bg-red-200 text-red-800' :
                  requirement.priority === 'high' ? 'bg-orange-200 text-orange-800' :
                  requirement.priority === 'medium' ? 'bg-blue-200 text-blue-800' :
                  'bg-gray-200 text-gray-800'
                }`}>
                  {requirement.priority}
                </span>
              </div>
              <p className="text-gray-700 text-xs">{requirement.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Codebase Section */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 flex items-center">
              <Package className="h-5 w-5 mr-2 text-teal-500" />
              Código Base Existente
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              Proporciona repositorios, librerías propietarias o ejemplos de código que sirvan como base o referencia para el proyecto
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {!codebaseType ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => setCodebaseType('github')}
                className="flex items-center justify-center space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-teal-400 hover:bg-teal-50 transition-all"
              >
                <Github className="h-5 w-5 text-gray-700" />
                <span className="font-medium text-gray-900">Repositorio GitHub</span>
              </button>
              <button
                onClick={() => setCodebaseType('zip')}
                className="flex items-center justify-center space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-teal-400 hover:bg-teal-50 transition-all"
              >
                <Upload className="h-5 w-5 text-gray-700" />
                <span className="font-medium text-gray-900">Subir Archivo ZIP</span>
              </button>
            </div>
          ) : (
            <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg">
              {codebaseType === 'github' ? (
                <>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    URL del Repositorio GitHub
                  </label>
                  <input
                    type="url"
                    value={codebaseUrl}
                    onChange={(e) => setCodebaseUrl(e.target.value)}
                    placeholder="https://github.com/usuario/repositorio"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 mb-3"
                  />
                </>
              ) : (
                <>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Subir Archivo ZIP
                  </label>
                  <div className="border-2 border-dashed border-teal-300 rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 text-teal-500 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-2">Arrastra tu archivo ZIP aquí</p>
                    <input
                      type="file"
                      accept=".zip"
                      className="hidden"
                      id="zip-upload"
                    />
                    <label
                      htmlFor="zip-upload"
                      className="inline-block px-4 py-2 bg-teal-500 text-white rounded-lg text-sm cursor-pointer hover:bg-teal-600 transition-colors"
                    >
                      Seleccionar Archivo
                    </label>
                  </div>
                </>
              )}
              <div className="flex space-x-2 mt-3">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleSaveCodebase}
                >
                  Guardar
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setCodebaseType(null);
                    setCodebaseUrl('');
                  }}
                >
                  Cancelar
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600">
            💡 El código compartido estará disponible para tu equipo de desarrollo. Útsalo para proporcionar componentes reutilizables, arquitecturas de referencia, o ejemplos de implementación que deban replicarse.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProjectRequirements;
