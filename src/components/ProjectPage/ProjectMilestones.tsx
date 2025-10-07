import React, { useState } from 'react';
import { CheckCircle, Clock, DollarSign, Calendar, FileText, AlertCircle, Play, Award, ChevronUp, ChevronDown, Lock, Unlock, Sparkles, CreditCard as Edit3 } from 'lucide-react';
import Button from '../UI/Button';
import MilestoneEditor from './MilestoneEditor';
import TokenScopeModal from './TokenScopeModal';

interface Milestone {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  status: 'pending' | 'in_progress' | 'completed' | 'approved' | 'paid';
  bountyPercentage: number;
  paymentStatus: 'pending' | 'paid';
  dueDate: string;
  completionDate?: string;
  isLocked?: boolean;
  orderIndex?: number;
}

interface ProjectMilestonesProps {
  milestones: Milestone[];
  totalBounty: number;
  tokens: number;
  isProjectActive: boolean;
  onApproveMilestone: (milestoneId: string) => void;
  onPayMilestone: (milestoneId: string, amount: number) => void;
  onBeginMilestone?: (milestoneId: string) => void;
  onIncreaseBounty?: (amount: number) => void;
  onDecreaseBounty?: (amount: number) => void;
  onTokensChange?: (tokens: number) => void;
  onMilestonesUpdate?: (milestones: Milestone[]) => void;
  onStartProject: () => void;
}

const ProjectMilestones: React.FC<ProjectMilestonesProps> = ({
  milestones,
  totalBounty,
  tokens,
  isProjectActive,
  onApproveMilestone,
  onPayMilestone,
  onBeginMilestone,
  onIncreaseBounty,
  onDecreaseBounty,
  onTokensChange,
  onMilestonesUpdate,
  onStartProject
}) => {
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [showTokenModal, setShowTokenModal] = useState(false);
  const [tempTokens, setTempTokens] = useState(tokens);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-gray-100 text-gray-700';
      case 'in_progress': return 'bg-blue-100 text-blue-700';
      case 'completed': return 'bg-orange-100 text-orange-700';
      case 'approved': return 'bg-emerald-100 text-emerald-700';
      case 'paid': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return Clock;
      case 'in_progress': return Play;
      case 'completed': return AlertCircle;
      case 'approved': return CheckCircle;
      case 'paid': return Award;
      default: return Clock;
    }
  };

  const calculateMilestoneAmount = (percentage: number) => {
    return Math.round(totalBounty * (percentage / 100));
  };

  const toggleExpanded = (milestoneId: string) => {
    setExpandedMilestone(expandedMilestone === milestoneId ? null : milestoneId);
  };

  const handleSaveMilestones = (updatedMilestones: Milestone[]) => {
    if (onMilestonesUpdate) {
      onMilestonesUpdate(updatedMilestones);
    }
    setIsEditMode(false);
  };

  const isMilestoneUnlocked = (milestone: Milestone, index: number) => {
    if (!isProjectActive) return false;
    if (milestone.isLocked === false) return true;
    if (index === 0 && milestone.paymentStatus === 'paid') return true;
    const previousMilestone = milestones[index - 1];
    return previousMilestone && previousMilestone.status === 'paid';
  };

  const handleOpenTokenModal = () => {
    setTempTokens(tokens);
    setShowTokenModal(true);
  };

  const handleSaveTokens = () => {
    if (onTokensChange) {
      onTokensChange(tempTokens);
    }
  };

  if (isEditMode) {
    return (
      <MilestoneEditor
        milestones={milestones.map((m, idx) => ({
          ...m,
          orderIndex: m.orderIndex ?? idx
        }))}
        totalBounty={totalBounty}
        onSave={handleSaveMilestones}
        onCancel={() => setIsEditMode(false)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Info Banner */}
      {!isProjectActive && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <FileText className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-blue-900 text-sm mb-1">
                Vista Previa de Hitos y Pagos
              </h4>
              <p className="text-blue-800 text-xs leading-relaxed">
                Los hitos se activan después de seleccionar un desarrollador y procesar el pago inicial. Aquí verás el desglose completo de entregas, fechas y pagos por hito. Los pagos se liberan progresivamente a medida que apruebas cada hito completado.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Active Project Guide */}
      {isProjectActive && milestones.some(m => m.status === 'pending') && (
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <Sparkles className="h-6 w-6 text-emerald-600 mt-0.5 flex-shrink-0 animate-pulse" />
            <div>
              <h4 className="font-bold text-emerald-900 text-base mb-2">
                🎉 ¡Proyecto Activado! Comienza con Ziely IA
              </h4>
              <p className="text-emerald-800 text-sm leading-relaxed mb-3">
                Tu pago ha sido procesado exitosamente. Ahora puedes comenzar a trabajar en tus hitos con la ayuda de Ziely IA.
              </p>
              <div className="bg-white rounded-lg p-3 mb-3">
                <p className="text-sm text-gray-700 font-medium mb-2">📋 Próximos pasos:</p>
                <ol className="text-sm text-gray-700 space-y-1 list-decimal list-inside">
                  <li>Encuentra el primer hito desbloqueado abajo (con icono <Unlock className="inline h-4 w-4 text-emerald-600" />)</li>
                  <li>Haz clic en el hito para expandirlo</li>
                  <li>Presiona el botón verde <strong>"Comenzar Hito con IA"</strong></li>
                  <li>Ziely generará toda la documentación técnica necesaria para el desarrollador</li>
                </ol>
              </div>
              <div className="flex items-center space-x-2 text-xs text-emerald-700">
                <CheckCircle className="h-4 w-4" />
                <span>El primer hito ya está desbloqueado y listo para comenzar</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Token Scope Modal */}
      {onTokensChange && (
        <TokenScopeModal
          isOpen={showTokenModal}
          onClose={() => setShowTokenModal(false)}
          tokens={tempTokens}
          onTokensChange={setTempTokens}
          onSave={handleSaveTokens}
        />
      )}

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <FileText className="h-5 w-5 mr-2" />
            Hitos y Pagos del Proyecto
          </h2>
        <div className="flex items-center space-x-3">
          {!isProjectActive && onMilestonesUpdate && (
            <Button
              variant="secondary"
              size="sm"
              icon={Edit3}
              onClick={() => setIsEditMode(true)}
            >
              Editar Hitos
            </Button>
          )}
          {onTokensChange && (
            <button
              onClick={handleOpenTokenModal}
              className="px-3 py-2 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors flex items-center space-x-2"
            >
              <Sparkles className="h-4 w-4" />
              <span>Ajustar Alcance</span>
            </button>
          )}
          <div className="text-sm text-gray-600">
            Total Bounty: <span className="font-semibold text-emerald-600">${totalBounty.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {milestones.map((milestone, index) => {
          const StatusIcon = getStatusIcon(milestone.status);
          const milestoneAmount = calculateMilestoneAmount(milestone.bountyPercentage);
          const isExpanded = expandedMilestone === milestone.id;

          return (
            <div
              key={milestone.id}
              className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Milestone Header */}
              <div
                className={`p-4 cursor-pointer hover:bg-gray-50 relative ${
                  !isMilestoneUnlocked(milestone, index) && isProjectActive ? 'opacity-60' : ''
                }`}
                onClick={() => toggleExpanded(milestone.id)}
              >
                {!isMilestoneUnlocked(milestone, index) && isProjectActive && (
                  <div className="absolute top-2 right-2">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                )}
                {isMilestoneUnlocked(milestone, index) && milestone.status === 'pending' && isProjectActive && (
                  <div className="absolute top-2 right-2">
                    <Unlock className="h-5 w-5 text-emerald-500" />
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <StatusIcon className="h-5 w-5 text-gray-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{milestone.title}</h3>
                      <p className="text-gray-600 text-sm">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-lg font-bold text-emerald-600">
                        ${milestoneAmount.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500">
                        {milestone.bountyPercentage}% of bounty
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(milestone.status)}`}>
                      {milestone.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="border-t border-gray-100 p-4 bg-gray-50">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Deliverables */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Deliverables:</h4>
                      <ul className="space-y-2">
                        {milestone.deliverables.map((deliverable, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{deliverable}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Timeline & Actions */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Timeline & Actions:</h4>
                      <div className="space-y-3">
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span>Due: {new Date(milestone.dueDate).toLocaleDateString()}</span>
                        </div>
                        
                        {milestone.completionDate && (
                          <div className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="h-4 w-4 mr-2 text-emerald-500" />
                            <span>Completed: {new Date(milestone.completionDate).toLocaleDateString()}</span>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="space-y-2">
                          {isMilestoneUnlocked(milestone, index) && milestone.status === 'pending' && onBeginMilestone && (
                            <Button
                              variant="primary"
                              size="sm"
                              className="w-full"
                              icon={Sparkles}
                              onClick={() => onBeginMilestone(milestone.id)}
                            >
                              Comenzar Hito con IA
                            </Button>
                          )}

                          {!isMilestoneUnlocked(milestone, index) && milestone.status === 'pending' && (
                            <div className="flex items-center justify-center text-sm text-gray-500 font-medium py-2">
                              <Lock className="h-4 w-4 mr-2" />
                              Bloqueado hasta completar hito anterior
                            </div>
                          )}

                          {isMilestoneUnlocked(milestone, index) && milestone.status === 'in_progress' && (
                            <div className="flex items-center justify-center text-sm text-blue-600 font-medium py-2">
                              <Play className="h-4 w-4 mr-2" />
                              En Progreso
                            </div>
                          )}

                          {milestone.status === 'completed' && (
                            <Button
                              variant="primary"
                              size="sm"
                              className="w-full"
                              onClick={() => onApproveMilestone(milestone.id)}
                            >
                              Aprobar Hito
                            </Button>
                          )}

                          {milestone.status === 'approved' && milestone.paymentStatus === 'pending' && (
                            <Button
                              variant="secondary"
                              size="sm"
                              className="w-full"
                              icon={DollarSign}
                              onClick={() => onPayMilestone(milestone.id, milestoneAmount)}
                            >
                              Pagar ${milestoneAmount.toLocaleString()}
                            </Button>
                          )}

                          {milestone.paymentStatus === 'paid' && (
                            <div className="flex items-center justify-center text-sm text-green-600 font-medium">
                              <Award className="h-4 w-4 mr-2" />
                              Pago Completado
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Progress Summary */}
      <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
        <h4 className="font-semibold text-emerald-900 mb-2">Payment Progress</h4>
        <div className="flex items-center justify-between text-sm">
          <span className="text-emerald-700">
            Paid: ${milestones.filter(m => m.paymentStatus === 'paid').reduce((sum, m) => sum + calculateMilestoneAmount(m.bountyPercentage), 0).toLocaleString()}
          </span>
          <span className="text-emerald-700">
            Remaining: ${milestones.filter(m => m.paymentStatus === 'pending').reduce((sum, m) => sum + calculateMilestoneAmount(m.bountyPercentage), 0).toLocaleString()}
          </span>
        </div>
        <div className="w-full bg-emerald-200 rounded-full h-2 mt-2">
          <div
            className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
            style={{
              width: `${(milestones.filter(m => m.paymentStatus === 'paid').reduce((sum, m) => sum + m.bountyPercentage, 0))}%`
            }}
          ></div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default ProjectMilestones;