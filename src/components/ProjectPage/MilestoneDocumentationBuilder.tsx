import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, Clock, Sparkles, RefreshCw, Zap, AlertCircle, CreditCard } from 'lucide-react';
import DocumentationPanel from './DocumentationPanel';
import AIInteractionPanel from './AIInteractionPanel';
import { DocumentationSection, generateInitialDocumentation, processAIRequest } from '../../utils/mockAIService';
import { useAnalyticsContext } from '../../contexts/AnalyticsContext';
import { performanceMonitor } from '../../utils/performanceMonitoring';

interface Milestone {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
}

interface MilestoneDocumentationBuilderProps {
  milestone: Milestone;
  projectId: string;
  onBack: () => void;
  onSave?: (documentation: DocumentationSection[]) => void;
  availableTokens?: number;
  onTokensUpdate?: (newAmount: number) => void;
}

interface AIMessage {
  id: string;
  type: 'user' | 'ai' | 'system';
  content: string;
  timestamp: string;
  tokensConsumed?: number;
}

interface TokenTransaction {
  id: string;
  action: string;
  tokensConsumed: number;
  timestamp: string;
}

const MilestoneDocumentationBuilder: React.FC<MilestoneDocumentationBuilderProps> = ({
  milestone,
  projectId,
  onBack,
  onSave,
  availableTokens = 50,
  onTokensUpdate
}) => {
  const { analytics } = useAnalyticsContext();
  const [sessionStartTime] = useState(Date.now());
  const [aiInteractionCount, setAiInteractionCount] = useState(0);
  const [documentation, setDocumentation] = useState<DocumentationSection[]>([]);
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [isGenerating, setIsGenerating] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [generationStage, setGenerationStage] = useState('');
  const [generationProgress, setGenerationProgress] = useState(0);

  // Token management
  const [tokensRemaining, setTokensRemaining] = useState(availableTokens);
  const [tokenTransactions, setTokenTransactions] = useState<TokenTransaction[]>([]);
  const [showLowTokensWarning, setShowLowTokensWarning] = useState(false);

  // Modals
  const [showReplanModal, setShowReplanModal] = useState(false);
  const [showRefineModal, setShowRefineModal] = useState(false);
  const [selectedSectionForRefine, setSelectedSectionForRefine] = useState<string | null>(null);
  const [replanInput, setReplanInput] = useState('');
  const [refineInput, setRefineInput] = useState('');

  useEffect(() => {
    // Track page view when component mounts
    analytics.trackPageView('milestone_documentation_builder', {
      milestoneId: milestone.id,
      milestoneTitle: milestone.title,
      projectId,
      availableTokens
    });

    initializeDocumentation();
  }, []);

  useEffect(() => {
    if (tokensRemaining < availableTokens * 0.2 && tokensRemaining > 0) {
      setShowLowTokensWarning(true);
    } else {
      setShowLowTokensWarning(false);
    }
  }, [tokensRemaining, availableTokens]);

  const consumeTokens = (action: string, amount: number) => {
    const newBalance = Math.max(0, tokensRemaining - amount);
    setTokensRemaining(newBalance);

    const transaction: TokenTransaction = {
      id: Date.now().toString(),
      action,
      tokensConsumed: amount,
      timestamp: new Date().toISOString()
    };

    setTokenTransactions(prev => [transaction, ...prev]);

    // Track token consumption
    performanceMonitor.trackTokenConsumption(
      action,
      amount,
      newBalance,
      amount * 0.002 // estimado de costo por token
    );

    if (onTokensUpdate) {
      onTokensUpdate(newBalance);
    }

    return newBalance;
  };

  const initializeDocumentation = async () => {
    try {
      analytics.trackEvent({
        name: 'documentation_generation_started',
        properties: {
          milestoneId: milestone.id,
          milestoneTitle: milestone.title,
          projectId,
          deliverablesCount: milestone.deliverables.length
        }
      });

      const initialDocs = await performanceMonitor.monitorAsyncOperation(
        'documentation_initial_generation',
        () => generateInitialDocumentation(
          milestone.title,
          milestone.description,
          milestone.deliverables,
          (stage, progress) => {
            setGenerationStage(stage);
            setGenerationProgress(progress);
          }
        ),
        {
          milestoneId: milestone.id,
          deliverablesCount: milestone.deliverables.length
        }
      );

      setDocumentation(initialDocs);
      setIsGenerating(false);

      // Consume tokens for initial generation (5M tokens = 5 units)
      const tokensUsed = 5;
      consumeTokens('Generación inicial de documentación', tokensUsed);

      analytics.trackEvent({
        name: 'documentation_generation_completed',
        properties: {
          milestoneId: milestone.id,
          sectionsGenerated: initialDocs.length,
          tokensConsumed: tokensUsed,
          success: true
        }
      });

      const systemMessage: AIMessage = {
        id: Date.now().toString(),
        type: 'system',
        content: `✅ Documentación inicial generada exitosamente (${tokensUsed}M tokens consumidos)`,
        timestamp: new Date().toISOString(),
        tokensConsumed: tokensUsed
      };

      const aiGreeting: AIMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: `¡Hola! He generado la documentación inicial para "${milestone.title}". Incluye PRD, historias de usuario, especificaciones técnicas, criterios de aceptación y más. ¿Hay algo que te gustaría que modifique o detalle más?`,
        timestamp: new Date().toISOString()
      };

      setMessages([systemMessage, aiGreeting]);

      if (onSave) {
        onSave(initialDocs);
      }
    } catch (error) {
      console.error('Error generating documentation:', error);
      
      analytics.trackError({
        error: error as Error,
        context: {
          operation: 'documentation_initial_generation',
          milestoneId: milestone.id,
          projectId
        },
        level: 'error'
      });
      
      setIsGenerating(false);
    }
  };

  const handleSendMessage = async (messageContent: string) => {
    if (tokensRemaining <= 0) {
      alert('No tienes tokens suficientes. Por favor recarga tus tokens ZLT para continuar.');
      return;
    }

    const interactionStartTime = Date.now();
    const userMessage: AIMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: messageContent,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsProcessing(true);

    analytics.trackEvent({
      name: 'ai_interaction_started',
      properties: {
        milestoneId: milestone.id,
        messageLength: messageContent.length,
        interactionNumber: aiInteractionCount + 1,
        sessionDuration: Date.now() - sessionStartTime,
        tokensRemaining
      }
    });

    try {
      const { updatedDocumentation, aiResponse } = await performanceMonitor.monitorAsyncOperation(
        'milestone_ai_interaction',
        () => processAIRequest(messageContent, documentation),
        {
          milestoneId: milestone.id,
          messageLength: messageContent.length,
          currentDocLength: documentation.length
        }
      );

      setDocumentation(updatedDocumentation);

      // Consume tokens for chat interaction (1-2M tokens)
      const tokensUsed = Math.floor(Math.random() * 2) + 1;
      consumeTokens('Interacción con chat de Ziely', tokensUsed);

      const interactionDuration = Date.now() - interactionStartTime;

      analytics.trackEvent({
        name: 'ai_interaction_completed',
        properties: {
          milestoneId: milestone.id,
          duration: interactionDuration,
          tokensConsumed: tokensUsed,
          responseLength: aiResponse.length,
          interactionNumber: aiInteractionCount + 1,
          success: true
        }
      });

      setAiInteractionCount(prev => prev + 1);

      const aiMessage: AIMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        timestamp: new Date().toISOString(),
        tokensConsumed: tokensUsed
      };

      setMessages((prev) => [...prev, aiMessage]);

      if (onSave) {
        onSave(updatedDocumentation);
      }
    } catch (error) {
      console.error('Error processing AI request:', error);
      
      const interactionDuration = Date.now() - interactionStartTime;
      
      analytics.trackError({
        error: error as Error,
        context: {
          operation: 'ai_interaction',
          milestoneId: milestone.id,
          duration: interactionDuration,
          messageLength: messageContent.length,
          interactionNumber: aiInteractionCount + 1
        },
        level: 'error'
      });
      
      const errorMessage: AIMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: 'Lo siento, hubo un error al procesar tu solicitud. Por favor intenta de nuevo.',
        timestamp: new Date().toISOString()
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReplanAnalysis = async () => {
    if (tokensRemaining <= 0) {
      alert('No tienes tokens suficientes. Por favor recarga tus tokens ZLT para continuar.');
      return;
    }

    if (!replanInput.trim()) {
      alert('Por favor ingresa tus apreciaciones para replantear el análisis.');
      return;
    }

    setShowReplanModal(false);
    setIsProcessing(true);

    try {
      // Simulate reanalysis with new context
      const { updatedDocumentation, aiResponse } = await processAIRequest(
        `Replantea el análisis completo considerando lo siguiente: ${replanInput}`,
        documentation
      );

      setDocumentation(updatedDocumentation);

      // Consume tokens for replanning (8M tokens - major operation)
      const tokensUsed = 8;
      consumeTokens('Replanteamiento completo de análisis', tokensUsed);

      const systemMessage: AIMessage = {
        id: Date.now().toString(),
        type: 'system',
        content: `🔄 Análisis replanteado exitosamente (${tokensUsed}M tokens consumidos)`,
        timestamp: new Date().toISOString(),
        tokensConsumed: tokensUsed
      };

      const aiMessage: AIMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        timestamp: new Date().toISOString()
      };

      setMessages((prev) => [...prev, systemMessage, aiMessage]);
      setReplanInput('');

      if (onSave) {
        onSave(updatedDocumentation);
      }
    } catch (error) {
      console.error('Error replanning analysis:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRefineSection = async (sectionId: string) => {
    if (tokensRemaining <= 0) {
      alert('No tienes tokens suficientes. Por favor recarga tus tokens ZLT para continuar.');
      return;
    }

    if (!refineInput.trim()) {
      alert('Por favor ingresa tus instrucciones para refinar este documento.');
      return;
    }

    const section = documentation.find(doc => doc.id === sectionId);
    if (!section) return;

    setShowRefineModal(false);
    setIsProcessing(true);

    try {
      const { updatedDocumentation, aiResponse } = await processAIRequest(
        `Refina el documento "${section.title}" con las siguientes instrucciones: ${refineInput}`,
        documentation
      );

      setDocumentation(updatedDocumentation);

      // Consume tokens for section refinement (3M tokens)
      const tokensUsed = 3;
      consumeTokens(`Refinamiento de "${section.title}"`, tokensUsed);

      const systemMessage: AIMessage = {
        id: Date.now().toString(),
        type: 'system',
        content: `✨ "${section.title}" refinado exitosamente (${tokensUsed}M tokens consumidos)`,
        timestamp: new Date().toISOString(),
        tokensConsumed: tokensUsed
      };

      const aiMessage: AIMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        timestamp: new Date().toISOString()
      };

      setMessages((prev) => [...prev, systemMessage, aiMessage]);
      setRefineInput('');
      setSelectedSectionForRefine(null);

      if (onSave) {
        onSave(updatedDocumentation);
      }
    } catch (error) {
      console.error('Error refining section:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleExportSection = (sectionId: string, format: 'pdf' | 'markdown' | 'json') => {
    const section = documentation.find(doc => doc.id === sectionId);
    if (!section) return;

    if (format === 'markdown') {
      const blob = new Blob([section.content], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${section.type}_${milestone.id}.md`;
      a.click();
      URL.revokeObjectURL(url);
    } else if (format === 'json') {
      const blob = new Blob([JSON.stringify(section, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${section.type}_${milestone.id}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } else {
      alert('PDF export coming soon! For now, you can export as Markdown.');
    }
  };

  const handleOpenRefineModal = (sectionId: string) => {
    setSelectedSectionForRefine(sectionId);
    setShowRefineModal(true);
  };

  const handleRechargeTokens = () => {
    alert('Redirigiendo a la página de recarga de tokens ZLT...');
    // This would navigate to token purchase page
  };

  const handleBackClick = () => {
    const sessionDuration = Date.now() - sessionStartTime;
    
    analytics.trackEvent({
      name: 'milestone_documentation_session_ended',
      properties: {
        milestoneId: milestone.id,
        sessionDuration,
        aiInteractions: aiInteractionCount,
        tokensConsumed: availableTokens - tokensRemaining,
        tokensRemaining,
        documentationSectionsCount: documentation.length,
        messagesCount: messages.length
      }
    });
    
    onBack();
  };

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Sparkles className="h-8 w-8 text-white animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Ziely está trabajando...
            </h2>
            <p className="text-gray-600 mb-6">{generationStage}</p>

            <div className="w-full bg-gray-200 rounded-full h-3 mb-2 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500 ease-out rounded-full"
                style={{ width: `${generationProgress}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-500">{generationProgress}% completado</p>

            <div className="mt-8 space-y-2 text-left">
              <div className="flex items-center space-x-3 text-sm">
                <CheckCircle className="h-5 w-5 text-emerald-500" />
                <span className="text-gray-700">Analizando requisitos del hito</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                {generationProgress >= 30 ? (
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                ) : (
                  <Clock className="h-5 w-5 text-gray-400" />
                )}
                <span className={generationProgress >= 30 ? 'text-gray-700' : 'text-gray-400'}>
                  Generando documentación técnica
                </span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                {generationProgress >= 70 ? (
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                ) : (
                  <Clock className="h-5 w-5 text-gray-400" />
                )}
                <span className={generationProgress >= 70 ? 'text-gray-700' : 'text-gray-400'}>
                  Creando historias de usuario
                </span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                {generationProgress >= 90 ? (
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                ) : (
                  <Clock className="h-5 w-5 text-gray-400" />
                )}
                <span className={generationProgress >= 90 ? 'text-gray-700' : 'text-gray-400'}>
                  Finalizando detalles
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header with Token Counter */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-full mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBackClick}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-xl font-bold text-gray-900">{milestone.title}</h1>
                  <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded">
                    Documentación con IA
                  </span>
                </div>
                <p className="text-sm text-gray-600">Proyecto #{projectId.toUpperCase()}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Token Counter */}
              <div className={`px-4 py-2 rounded-lg border-2 ${
                tokensRemaining < availableTokens * 0.2
                  ? 'bg-red-50 border-red-200'
                  : 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200'
              }`}>
                <div className="flex items-center space-x-2">
                  <Zap className={`h-5 w-5 ${
                    tokensRemaining < availableTokens * 0.2 ? 'text-red-600' : 'text-emerald-600'
                  }`} />
                  <div>
                    <div className="text-xs text-gray-500 font-medium">Tokens ZLT Disponibles</div>
                    <div className={`text-lg font-bold ${
                      tokensRemaining < availableTokens * 0.2 ? 'text-red-600' : 'text-emerald-600'
                    }`}>
                      {tokensRemaining}M / {availableTokens}M
                    </div>
                  </div>
                </div>
              </div>

              {/* Replan Button */}
              <button
                onClick={() => setShowReplanModal(true)}
                disabled={tokensRemaining <= 0 || isProcessing}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className="h-4 w-4" />
                <span className="text-sm font-medium">Replantear Análisis</span>
              </button>

              {/* Ziely AI Active Indicator */}
              <div className="flex items-center space-x-2 px-3 py-2 bg-emerald-50 rounded-lg">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-emerald-700">Ziely AI Activo</span>
              </div>
            </div>
          </div>

          {/* Low Tokens Warning */}
          {showLowTokensWarning && (
            <div className="mt-3 flex items-center justify-between p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-amber-600" />
                <p className="text-sm text-amber-800">
                  <span className="font-semibold">Tokens bajos:</span> Te quedan {tokensRemaining}M tokens. Considera recargar para continuar sin interrupciones.
                </p>
              </div>
              <button
                onClick={handleRechargeTokens}
                className="flex items-center space-x-2 px-3 py-1.5 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors text-sm font-medium"
              >
                <CreditCard className="h-4 w-4" />
                <span>Recargar Tokens</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Documentation Panel - 70% - Scrollable */}
        <div className="w-[70%] border-r border-gray-200 overflow-y-auto">
          <DocumentationPanel
            documentation={documentation}
            onExportSection={handleExportSection}
            onRefineSection={handleOpenRefineModal}
            onContentChange={(sectionId, newContent) => {
              const updatedDocs = documentation.map(doc =>
                doc.id === sectionId ? { ...doc, content: newContent } : doc
              );
              setDocumentation(updatedDocs);
              if (onSave) {
                onSave(updatedDocs);
              }
            }}
          />
        </div>

        {/* Chat Panel - 30% - Fixed Height */}
        <div className="w-[30%] flex flex-col" style={{ height: 'calc(100vh - 140px)' }}>
          <AIInteractionPanel
            messages={messages}
            onSendMessage={handleSendMessage}
            isProcessing={isProcessing}
            tokenTransactions={tokenTransactions}
          />
        </div>
      </div>

      {/* Replan Modal */}
      {showReplanModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <RefreshCw className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Replantear Análisis Completo</h3>
                <p className="text-sm text-gray-600">Ziely regenerará toda la documentación con tus apreciaciones</p>
              </div>
            </div>

            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-blue-900">Costo estimado:</span>
                <span className="text-lg font-bold text-blue-600">8M tokens ZLT</span>
              </div>
              <p className="text-xs text-blue-700">Esta es una operación mayor que regenerará toda la documentación</p>
            </div>

            <textarea
              value={replanInput}
              onChange={(e) => setReplanInput(e.target.value)}
              placeholder="Describe en lenguaje natural qué aspectos quieres que Ziely reconsidere en el análisis. Por ejemplo: 'Enfócate más en la seguridad y rendimiento', 'Simplifica las especificaciones técnicas', 'Agrega más detalles sobre la arquitectura de microservicios'..."
              className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
            />

            <div className="flex items-center justify-end space-x-3 mt-4">
              <button
                onClick={() => {
                  setShowReplanModal(false);
                  setReplanInput('');
                }}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleReplanAnalysis}
                disabled={!replanInput.trim() || isProcessing}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                Replantear con Ziely
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Refine Section Modal */}
      {showRefineModal && selectedSectionForRefine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Refinar Documento con Ziely</h3>
                <p className="text-sm text-gray-600">
                  {documentation.find(d => d.id === selectedSectionForRefine)?.title}
                </p>
              </div>
            </div>

            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-emerald-900">Costo estimado:</span>
                <span className="text-lg font-bold text-emerald-600">3M tokens ZLT</span>
              </div>
              <p className="text-xs text-emerald-700">Ziely refinará este documento específico según tus instrucciones</p>
            </div>

            <textarea
              value={refineInput}
              onChange={(e) => setRefineInput(e.target.value)}
              placeholder="Describe qué quieres que Ziely modifique en este documento. Por ejemplo: 'Agrega más ejemplos prácticos', 'Hazlo más conciso', 'Incluye métricas de éxito específicas', 'Detalla más los casos de error'..."
              className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none text-sm"
            />

            <div className="flex items-center justify-end space-x-3 mt-4">
              <button
                onClick={() => {
                  setShowRefineModal(false);
                  setRefineInput('');
                  setSelectedSectionForRefine(null);
                }}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleRefineSection(selectedSectionForRefine)}
                disabled={!refineInput.trim() || isProcessing}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                Refinar con Ziely
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MilestoneDocumentationBuilder;
