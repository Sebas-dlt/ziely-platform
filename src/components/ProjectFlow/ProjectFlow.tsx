import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle, Target, Clock, DollarSign, Users, Code, Zap, X, Coins, Upload, FileText, Lightbulb, Settings, HelpCircle, Sparkles, Brain, BarChart3 } from 'lucide-react';
import Button from '../UI/Button';
import { useAnalyticsContext } from '../../contexts/AnalyticsContext';
import { performanceMonitor } from '../../utils/performanceMonitoring';

interface ProjectFlowProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ProjectData {
  idea: string;
  timeline: string;
  files: File[];
  descriptionMode: 'simple' | 'guided' | null;
  guidedAnswers: {
    problem: string;
    solution: string;
    impact: string;
    users: string;
  };
  aiAnalysis: {
    projectType: string;
    complexity: string;
    recommendedTech: string[];
    keyQuestions: string[];
    estimatedTokens: number;
    recommendedBounty: number;
    deliverables: string[];
    risks: string[];
  } | null;
  finalTokens: number;
  finalBounty: number;
  contactInfo: {
    name: string;
    email: string;
    company: string;
  };
}

const ProjectFlow: React.FC<ProjectFlowProps> = ({ isOpen, onClose }) => {
  const { analytics } = useAnalyticsContext();
  const [currentStep, setCurrentStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [flowStartTime] = useState(Date.now());
  const [stepStartTime, setStepStartTime] = useState(Date.now());
  const [projectData, setProjectData] = useState<ProjectData>({
    idea: '',
    timeline: '',
    files: [],
    descriptionMode: null,
    guidedAnswers: {
      problem: '',
      solution: '',
      impact: '',
      users: ''
    },
    aiAnalysis: null,
    finalTokens: 0,
    finalBounty: 0,
    contactInfo: {
      name: '',
      email: '',
      company: ''
    }
  });

  const totalSteps = 3;

  // Track when flow opens/closes
  useEffect(() => {
    if (isOpen) {
      analytics.trackEvent({
        name: 'project_flow_opened',
        properties: {
          timestamp: Date.now(),
          source: 'dashboard'
        }
      });
      setStepStartTime(Date.now());
    }
  }, [isOpen, analytics]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    
    analytics.trackUserAction('upload', 'project_files', {
      filesCount: files.length,
      totalSize: files.reduce((sum, file) => sum + file.size, 0),
      fileTypes: files.map(file => file.type)
    });
    
    setProjectData(prev => ({
      ...prev,
      files: [...prev.files, ...files]
    }));
  };

  const removeFile = (index: number) => {
    setProjectData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }));
  };

  const handleAIAnalysis = async () => {
    setIsAnalyzing(true);
    
    analytics.trackEvent({
      name: 'ai_analysis_started',
      properties: {
        descriptionMode: projectData.descriptionMode,
        ideaLength: projectData.idea.length,
        filesCount: projectData.files.length,
        timeline: projectData.timeline,
        guidedAnswersComplete: isGuidedModeComplete()
      }
    });
    
    try {
      // Simulate AI analysis with performance monitoring
      const analysisResult = await performanceMonitor.monitorAsyncOperation(
        'project_ai_analysis',
        () => new Promise(resolve => setTimeout(resolve, 3000)),
        {
          descriptionMode: projectData.descriptionMode,
          ideaLength: projectData.idea.length,
          filesCount: projectData.files.length
        }
      );
    
    // Mock AI analysis results
    const mockAnalysis = {
      projectType: 'E-commerce Platform',
      complexity: 'Medium-High',
      recommendedTech: ['React/Next.js', 'Node.js', 'PostgreSQL', 'Stripe API', 'AWS'],
      keyQuestions: [
        '¿Necesitas integración con sistemas de inventario existentes?',
        '¿Qué métodos de pago específicos requieres?',
        '¿El sistema debe manejar múltiples idiomas/monedas?',
        '¿Necesitas funcionalidades de marketplace o es single-vendor?'
      ],
      estimatedTokens: 350,
      recommendedBounty: 4500,
      deliverables: [
        'Frontend responsive con carrito de compras',
        'Panel de administración completo',
        'API REST con autenticación',
        'Integración de pagos',
        'Sistema de gestión de productos',
        'Dashboard de analytics básico'
      ],
      risks: [
        'Complejidad de integración con sistemas legacy',
        'Requisitos de seguridad PCI DSS',
        'Escalabilidad para alto tráfico'
      ]
    };

      setProjectData(prev => ({
        ...prev,
        aiAnalysis: mockAnalysis,
        finalTokens: mockAnalysis.estimatedTokens,
        finalBounty: mockAnalysis.recommendedBounty
      }));

      analytics.trackEvent({
        name: 'ai_analysis_completed',
        properties: {
          projectType: mockAnalysis.projectType,
          complexity: mockAnalysis.complexity,
          estimatedTokens: mockAnalysis.estimatedTokens,
          recommendedBounty: mockAnalysis.recommendedBounty,
          technologiesCount: mockAnalysis.recommendedTech.length,
          deliverablesCount: mockAnalysis.deliverables.length,
          success: true
        }
      });

      setIsAnalyzing(false);
      setCurrentStep(2);
      setStepStartTime(Date.now());
      
    } catch (error) {
      analytics.trackError({
        error: error as Error,
        context: {
          operation: 'ai_analysis',
          descriptionMode: projectData.descriptionMode,
          ideaLength: projectData.idea.length
        },
        level: 'error'
      });
      
      setIsAnalyzing(false);
      // Handle error appropriately
    }
  };

  const getTokenScope = (tokens: number) => {
    if (tokens <= 100) return {
      level: 'MVP Básico',
      features: ['Funcionalidad core', 'UI básica', 'Testing básico'],
      timeline: '1-2 semanas',
      devs: '1-2 desarrolladores',
      qa: 'QA básico',
      support: 'Soporte estándar'
    };
    if (tokens <= 300) return {
      level: 'Proyecto Estándar',
      features: ['Funcionalidad completa', 'UI/UX pulida', 'Testing completo', 'Documentación'],
      timeline: '2-4 semanas',
      devs: '2-3 desarrolladores',
      qa: 'QA completo',
      support: 'Soporte prioritario'
    };
    if (tokens <= 500) return {
      level: 'Proyecto Avanzado',
      features: ['Features avanzadas', 'QA experto', 'Optimización', 'Integración CI/CD', 'Soporte técnico'],
      timeline: '4-6 semanas',
      devs: '3-4 desarrolladores',
      qa: 'QA + Expert Review',
      support: 'Soporte premium'
    };
    return {
      level: 'Proyecto Enterprise',
      features: ['Solución completa', 'Arquitectura escalable', 'QA + Expert Board', 'Mentoring AI', 'Soporte premium'],
      timeline: '6-8 semanas',
      devs: '4-6 desarrolladores',
      qa: 'Expert Board + QA',
      support: 'Soporte 24/7'
    };
  };

  const handleNext = () => {
    const stepDuration = Date.now() - stepStartTime;
    
    analytics.trackEvent({
      name: 'project_flow_step_completed',
      properties: {
        step: currentStep,
        stepName: getStepName(currentStep),
        duration: stepDuration,
        tokens: projectData.finalTokens,
        timeline: projectData.timeline,
        totalSteps,
        progress: (currentStep / totalSteps) * 100
      }
    });
    
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      setStepStartTime(Date.now());
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    const totalFlowDuration = Date.now() - flowStartTime;
    
    try {
      analytics.trackConversion('project_creation_started', projectData.finalBounty, {
        tokens: projectData.finalTokens,
        timeline: projectData.timeline,
        flowDuration: totalFlowDuration,
        contactInfo: projectData.contactInfo,
        projectType: projectData.aiAnalysis?.projectType
      });

      // Simulate project creation
      const result = await performanceMonitor.monitorAsyncOperation(
        'project_creation',
        () => new Promise(resolve => setTimeout(() => resolve({ id: 'proj_' + Math.random().toString(36).substr(2, 9) }), 1000)),
        {
          tokens: projectData.finalTokens,
          bounty: projectData.finalBounty,
          timeline: projectData.timeline
        }
      );

      analytics.trackConversion('project_creation_completed', projectData.finalBounty, {
        projectId: (result as any).id,
        tokens: projectData.finalTokens,
        bounty: projectData.finalBounty,
        timeline: projectData.timeline,
        totalDuration: totalFlowDuration,
        success: true
      });

      console.log('Final Project Data:', projectData);
      setCurrentStep(4); // New success step
      
    } catch (error) {
      analytics.trackError({
        error: error as Error,
        context: {
          step: 'project_creation',
          tokens: projectData.finalTokens,
          bounty: projectData.finalBounty,
          flowDuration: totalFlowDuration
        },
        level: 'error'
      });
      
      // Handle error appropriately
    }
  };

  const handleCreateProject = () => {
    // Generate project ID and redirect
    const projectId = 'proj_' + Math.random().toString(36).substr(2, 9);
    
    analytics.trackUserAction('click', 'view_project_page', {
      projectId,
      source: 'project_flow_success'
    });
    
    window.open(`/project/${projectId}`, '_blank');
    onClose();
  };

  const handleCloseFlow = () => {
    const flowDuration = Date.now() - flowStartTime;
    
    analytics.trackEvent({
      name: 'project_flow_abandoned',
      properties: {
        step: currentStep,
        stepName: getStepName(currentStep),
        duration: flowDuration,
        progress: (currentStep / totalSteps) * 100,
        reason: 'user_closed',
        hadAnalysis: !!projectData.aiAnalysis
      }
    });
    
    onClose();
  };

  // Helper function para obtener nombre del paso
  const getStepName = (step: number) => {
    const stepNames = ['description', 'ai_analysis', 'contact_info', 'success'];
    return stepNames[step - 1] || `step_${step}`;
  };

  const updateProjectData = (field: string, value: any) => {
    setProjectData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateContactInfo = (field: string, value: string) => {
    setProjectData(prev => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo,
        [field]: value
      }
    }));
  };

  const updateGuidedAnswer = (field: string, value: string) => {
    setProjectData(prev => ({
      ...prev,
      guidedAnswers: {
        ...prev.guidedAnswers,
        [field]: value
      }
    }));
  };

  const isGuidedModeComplete = () => {
    const { problem, solution, impact, users } = projectData.guidedAnswers;
    return problem && solution && impact && users;
  };

  if (!isOpen) return null;

  const scope = getTokenScope(projectData.finalTokens);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[100] overflow-y-auto">
      <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="bg-white rounded-2xl w-full max-w-7xl my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Start Your Project</h2>
              <p className="text-gray-600">AI-powered project analysis and developer matching</p>
            </div>
          </div>
          <button
            onClick={handleCloseFlow}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-4 bg-gray-50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Step {currentStep} of {totalSteps}</span>
            <span className="text-sm text-gray-500">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step Content */}
        <div className="p-6">
          {/* Step 1: Choose Description Mode or Enter Details */}
          {currentStep === 1 && (
            <div>
              {!projectData.descriptionMode ? (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">¿Cómo quieres describir tu idea?</h3>
                  <p className="text-gray-600 mb-8">Elige la forma que prefieras para contarnos sobre tu proyecto</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <button
                      onClick={() => updateProjectData('descriptionMode', 'simple')}
                      className="group p-8 border-2 border-gray-200 rounded-2xl hover:border-emerald-500 hover:bg-emerald-50/50 transition-all duration-200 text-left"
                    >
                      <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <FileText className="h-7 w-7" />
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Descripción Simple</h4>
                      <p className="text-gray-600 text-sm mb-4">
                        Describe tu proyecto en tus propias palabras. Ideal si ya tienes claridad sobre lo que necesitas.
                      </p>
                      <div className="flex items-center text-emerald-600 text-sm font-medium">
                        <span>Escribir libremente</span>
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>

                    <button
                      onClick={() => updateProjectData('descriptionMode', 'guided')}
                      className="group p-8 border-2 border-gray-200 rounded-2xl hover:border-emerald-500 hover:bg-emerald-50/50 transition-all duration-200 text-left"
                    >
                      <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Lightbulb className="h-7 w-7" />
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Modo Guiado</h4>
                      <p className="text-gray-600 text-sm mb-4">
                        Responde 4 preguntas clave paso a paso. Perfecto si necesitas ayuda para estructurar tu idea.
                      </p>
                      <div className="flex items-center text-emerald-600 text-sm font-medium">
                        <span>Responder preguntas</span>
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  </div>
                </div>
              ) : projectData.descriptionMode === 'simple' ? (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Cuéntanos tu idea</h3>
                      <p className="text-gray-600">Describe tu proyecto en lenguaje natural. Nuestra IA se encargará del resto.</p>
                    </div>
                    <button
                      onClick={() => updateProjectData('descriptionMode', null)}
                      className="text-sm text-gray-500 hover:text-gray-700 flex items-center"
                    >
                      <ArrowLeft className="h-4 w-4 mr-1" />
                      Cambiar modo
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Describe tu proyecto *
                      </label>
                      <textarea
                        value={projectData.idea}
                        onChange={(e) => updateProjectData('idea', e.target.value)}
                        placeholder="Ejemplo: Necesito una plataforma de e-commerce para vender productos artesanales. Los usuarios deben poder registrarse, ver productos, agregar al carrito y pagar con tarjeta. También necesito un panel para gestionar inventario y ver estadísticas de ventas..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                        rows={8}
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Mientras más detalles proporciones, mejor será el análisis de la IA
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Timeline Preferido *</label>
                      <select
                        value={projectData.timeline}
                        onChange={(e) => updateProjectData('timeline', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      >
                        <option value="">Selecciona timeline</option>
                        <option value="asap">Lo antes posible (Rush)</option>
                        <option value="1-2weeks">1-2 semanas</option>
                        <option value="3-4weeks">3-4 semanas</option>
                        <option value="1-2months">1-2 meses</option>
                        <option value="3+months">3+ meses</option>
                        <option value="flexible">Flexible</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Archivos de referencia (opcional)
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-emerald-400 transition-colors">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600 mb-2">
                          Sube mockups, documentos, o referencias
                        </p>
                        <input
                          type="file"
                          multiple
                          onChange={handleFileUpload}
                          className="hidden"
                          id="file-upload"
                          accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.figma"
                        />
                        <label
                          htmlFor="file-upload"
                          className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer"
                        >
                          Seleccionar archivos
                        </label>
                      </div>

                      {projectData.files.length > 0 && (
                        <div className="mt-4 space-y-2">
                          {projectData.files.map((file, index) => (
                            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                              <div className="flex items-center space-x-2">
                                <FileText className="h-4 w-4 text-gray-500" />
                                <span className="text-sm text-gray-700">{file.name}</span>
                              </div>
                              <button
                                onClick={() => removeFile(index)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Modo Guiado</h3>
                      <p className="text-gray-600">Responde estas 4 preguntas para estructurar tu proyecto</p>
                    </div>
                    <button
                      onClick={() => updateProjectData('descriptionMode', null)}
                      className="text-sm text-gray-500 hover:text-gray-700 flex items-center"
                    >
                      <ArrowLeft className="h-4 w-4 mr-1" />
                      Cambiar modo
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-emerald-50 p-5 rounded-xl border-l-4 border-emerald-600">
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">
                          1
                        </div>
                        <div className="flex-1">
                          <label className="block text-sm font-semibold text-emerald-900 mb-2">
                            ¿Qué problema o necesidad quieres resolver?
                          </label>
                          <textarea
                            value={projectData.guidedAnswers.problem}
                            onChange={(e) => updateGuidedAnswer('problem', e.target.value)}
                            placeholder="Ej: Los clientes de mi tienda no pueden comprar en línea y pierdo ventas. Necesito una forma de vender 24/7..."
                            className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                            rows={3}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-emerald-50 p-5 rounded-xl border-l-4 border-teal-600">
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">
                          2
                        </div>
                        <div className="flex-1">
                          <label className="block text-sm font-semibold text-teal-900 mb-2">
                            ¿Cuál es la solución que imaginas?
                          </label>
                          <textarea
                            value={projectData.guidedAnswers.solution}
                            onChange={(e) => updateGuidedAnswer('solution', e.target.value)}
                            placeholder="Ej: Una plataforma web donde los clientes puedan ver productos, agregar al carrito y pagar con tarjeta..."
                            className="w-full px-4 py-3 border border-teal-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                            rows={3}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-emerald-50 p-5 rounded-xl border-l-4 border-emerald-500">
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">
                          3
                        </div>
                        <div className="flex-1">
                          <label className="block text-sm font-semibold text-emerald-900 mb-2">
                            ¿A quién impacta y cómo?
                          </label>
                          <textarea
                            value={projectData.guidedAnswers.impact}
                            onChange={(e) => updateGuidedAnswer('impact', e.target.value)}
                            placeholder="Ej: Mis clientes podrán comprar desde casa a cualquier hora. Mi equipo de ventas podrá enfocarse en atención personalizada..."
                            className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                            rows={3}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-emerald-50 p-5 rounded-xl border-l-4 border-teal-500">
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-teal-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">
                          4
                        </div>
                        <div className="flex-1">
                          <label className="block text-sm font-semibold text-teal-900 mb-2">
                            ¿Quiénes son los usuarios principales?
                          </label>
                          <textarea
                            value={projectData.guidedAnswers.users}
                            onChange={(e) => updateGuidedAnswer('users', e.target.value)}
                            placeholder="Ej: Clientes finales que buscan productos artesanales, y mi equipo administrativo que gestiona inventario..."
                            className="w-full px-4 py-3 border border-teal-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                            rows={3}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Timeline Preferido *</label>
                      <select
                        value={projectData.timeline}
                        onChange={(e) => updateProjectData('timeline', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      >
                        <option value="">Selecciona timeline</option>
                        <option value="asap">Lo antes posible (Rush)</option>
                        <option value="1-2weeks">1-2 semanas</option>
                        <option value="3-4weeks">3-4 semanas</option>
                        <option value="1-2months">1-2 meses</option>
                        <option value="3+months">3+ meses</option>
                        <option value="flexible">Flexible</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Archivos de referencia (opcional)
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-emerald-400 transition-colors">
                        <Upload className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600 mb-2">
                          Sube mockups, documentos, o referencias
                        </p>
                        <input
                          type="file"
                          multiple
                          onChange={handleFileUpload}
                          className="hidden"
                          id="file-upload-guided"
                          accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.figma"
                        />
                        <label
                          htmlFor="file-upload-guided"
                          className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer"
                        >
                          Seleccionar archivos
                        </label>
                      </div>

                      {projectData.files.length > 0 && (
                        <div className="mt-4 space-y-2">
                          {projectData.files.map((file, index) => (
                            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                              <div className="flex items-center space-x-2">
                                <FileText className="h-4 w-4 text-gray-500" />
                                <span className="text-sm text-gray-700">{file.name}</span>
                              </div>
                              <button
                                onClick={() => removeFile(index)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              )}
            </div>
          )}

          {/* AI Analysis Loading */}
          {isAnalyzing && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                <Brain className="h-10 w-10 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                IA analizando tu proyecto...
              </h3>
              <div className="space-y-2 text-gray-600 max-w-md mx-auto">
                <p className="flex items-center justify-center">
                  <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                  Estructurando el proyecto
                </p>
                <p className="flex items-center justify-center">
                  <Code className="h-4 w-4 mr-2" />
                  Recomendando tecnologías
                </p>
                <p className="flex items-center justify-center">
                  <Lightbulb className="h-4 w-4 mr-2" />
                  Identificando preguntas clave
                </p>
                <p className="flex items-center justify-center">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Calculando alcance y presupuesto
                </p>
              </div>
            </div>
          )}

          {/* Step 2: AI Analysis Results & Token Configuration */}
          {currentStep === 2 && projectData.aiAnalysis && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Análisis IA Completado</h3>
              <p className="text-gray-600 mb-6">Revisa el análisis y ajusta el alcance según tus necesidades</p>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Project Brief Widget */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <FileText className="h-5 w-5 text-emerald-600" />
                    <h4 className="font-semibold text-gray-900">Brief del Proyecto</h4>
                  </div>
                  
                  <div className="space-y-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Tipo:</span>
                      <span className="ml-2 text-gray-600">{projectData.aiAnalysis.projectType}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Complejidad:</span>
                      <span className="ml-2 text-gray-600">{projectData.aiAnalysis.complexity}</span>
                    </div>
                    
                    <div>
                      <span className="font-medium text-gray-700">Tecnologías recomendadas:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {projectData.aiAnalysis.recommendedTech.map((tech, idx) => (
                          <span key={idx} className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="font-medium text-gray-700">Entregables principales:</span>
                      <ul className="mt-1 space-y-1">
                        {projectData.aiAnalysis.deliverables.map((deliverable, idx) => (
                          <li key={idx} className="flex items-start text-xs text-gray-600">
                            <CheckCircle className="h-3 w-3 text-emerald-500 mr-1 mt-0.5 flex-shrink-0" />
                            {deliverable}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Key Questions Widget */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <Lightbulb className="h-5 w-5 text-orange-500" />
                    <h4 className="font-semibold text-gray-900">Preguntas Clave</h4>
                  </div>
                  
                  <div className="space-y-3">
                    {projectData.aiAnalysis.keyQuestions.map((question, idx) => (
                      <div key={idx} className="p-3 bg-orange-50 rounded-lg">
                        <p className="text-sm text-orange-800">{question}</p>
                      </div>
                    ))}
                  </div>
                  
                  <p className="text-xs text-gray-500 mt-3">
                    Estas preguntas se resolverán durante el desarrollo con los desarrolladores asignados.
                  </p>
                </div>
              </div>

              {/* Token Scope Widget */}
              <div className="mt-6 bg-emerald-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Coins className="h-6 w-6 text-emerald-600" />
                    <h4 className="text-lg font-semibold text-emerald-900">Project Scope (Ziely Tokens)</h4>
                  </div>
                  <button className="text-emerald-600 hover:text-emerald-700">
                    <HelpCircle className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-emerald-700">
                      Tokens: {projectData.finalTokens} ZLT
                    </span>
                    <span className="text-sm text-emerald-600 font-medium">{scope.level}</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="1000"
                    step="25"
                    value={projectData.finalTokens}
                    onChange={(e) => updateProjectData('finalTokens', parseInt(e.target.value))}
                    className="w-full h-2 bg-emerald-200 rounded-lg appearance-none cursor-pointer slider-emerald"
                  />
                  <div className="flex justify-between text-xs text-emerald-600 mt-1">
                    <span>MVP (50 ZLT)</span>
                    <span>Enterprise (1000 ZLT)</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <h5 className="font-medium text-emerald-900 mb-2">Incluye:</h5>
                    <ul className="space-y-1">
                      {scope.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-emerald-700">
                          <CheckCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium text-emerald-900 mb-2">Estimación:</h5>
                    <div className="space-y-1 text-emerald-700">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        {scope.timeline}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        {scope.devs}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h5 className="font-medium text-emerald-900 mb-2">Calidad:</h5>
                    <div className="space-y-1 text-emerald-700">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        {scope.qa}
                      </div>
                      <div className="flex items-center">
                        <Settings className="h-4 w-4 mr-2" />
                        {scope.support}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Step 3: Contact Info */}
          {currentStep === 3 && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Recibe tu PoC Visual</h3>
              <p className="text-gray-600 mb-6">Te enviaremos imágenes renderizadas y un PoC de tu proyecto antes de comprometerte</p>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nombre Completo *</label>
                    <input
                      type="text"
                      value={projectData.contactInfo.name}
                      onChange={(e) => updateContactInfo('name', e.target.value)}
                      placeholder="Juan Pérez"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      value={projectData.contactInfo.email}
                      onChange={(e) => updateContactInfo('email', e.target.value)}
                      placeholder="juan@empresa.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Empresa *</label>
                  <input
                    type="text"
                    value={projectData.contactInfo.company}
                    onChange={(e) => updateContactInfo('company', e.target.value)}
                    placeholder="Mi Empresa S.A."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                {/* Project Summary */}
                <div className="bg-emerald-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-emerald-900 mb-3 flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Resumen Final
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-emerald-800">
                    <div>
                      <strong>Proyecto:</strong> {projectData.aiAnalysis?.projectType}
                    </div>
                    <div>
                      <strong>Tokens:</strong> {projectData.finalTokens} ZLT ({scope.level})
                    </div>
                    <div>
                      <strong>Timeline:</strong> {scope.timeline}
                    </div>
                    <div>
                      <strong>Desarrolladores:</strong> {scope.devs}
                    </div>
                  </div>
                </div>

                {/* Next Steps */}
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Próximos Pasos
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-center">
                      <Target className="h-4 w-4 mr-2 flex-shrink-0 text-emerald-500" />
                      <span><strong>15 minutos:</strong> IA genera PoC visual e imágenes renderizadas</span>
                    </li>
                    <li className="flex items-center">
                      <Clock className="h-4 w-4 mr-2 flex-shrink-0 text-emerald-500" />
                      <span><strong>30 minutos:</strong> Recibirás email con link de seguimiento</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 flex-shrink-0 text-emerald-500" />
                      <span><strong>1 hora:</strong> Revisa PoC y decide si continuar con el proyecto</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Step 4: Success & Project Creation */}
        {currentStep === 4 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              ¡Proyecto Enviado Exitosamente!
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Te hemos enviado un email con el link de seguimiento. 
              En 15 minutos recibirás tu PoC visual.
            </p>
            
            <div className="bg-emerald-50 p-6 rounded-xl mb-8">
              <h4 className="font-semibold text-emerald-900 mb-3">
                📧 Revisa tu email: {projectData.contactInfo.email}
              </h4>
              <p className="text-emerald-800 text-sm mb-4">
                Te enviamos el link de seguimiento para que puedas ver el progreso 
                de tu PoC y gestionar tu proyecto.
              </p>
              <Button
                variant="primary"
                size="lg"
                onClick={handleCreateProject}
                className="w-full"
              >
                Ver Página del Proyecto
              </Button>
            </div>

            <div className="text-sm text-gray-500">
              <p>ID del Proyecto: #{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
            </div>
          </div>
        )}

        {/* Footer */}
        {currentStep < 4 && (
          <div className="flex items-center justify-between p-6 border-t border-gray-100">
          <div className="flex items-center space-x-4">
            {currentStep > 1 && !isAnalyzing && (
              <Button
                variant="outline"
                onClick={handlePrev}
                icon={ArrowLeft}
                className="border-emerald-500 text-emerald-500 hover:bg-emerald-500 hover:text-white"
              >
                Anterior
              </Button>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {currentStep === 1 && projectData.descriptionMode && (
              <Button
                variant="primary"
                onClick={handleAIAnalysis}
                icon={Sparkles}
                iconPosition="right"
                disabled={
                  isAnalyzing ||
                  !projectData.timeline ||
                  (projectData.descriptionMode === 'simple' && !projectData.idea) ||
                  (projectData.descriptionMode === 'guided' && !isGuidedModeComplete())
                }
              >
                {isAnalyzing ? 'Analizando...' : 'Analizar con IA'}
              </Button>
            )}
            
            {currentStep === 2 && (
              <Button
                variant="primary"
                onClick={handleNext}
                icon={ArrowRight}
                iconPosition="right"
              >
                Continuar
              </Button>
            )}
            
            {currentStep === 3 && (
              <Button
                variant="primary"
                onClick={handleSubmit}
                icon={CheckCircle}
                iconPosition="right"
                disabled={
                  !projectData.contactInfo.name ||
                  !projectData.contactInfo.email ||
                  !projectData.contactInfo.company
                }
              >
                Crear Proyecto
              </Button>
            )}
          </div>
        </div>
        )}
        </div>
      </div>
    </div>
  );
};

export default ProjectFlow;