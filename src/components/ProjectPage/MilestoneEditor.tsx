import React, { useState } from 'react';
import { CreditCard as Edit2, Trash2, Plus, Save, X, GripVertical, AlertCircle } from 'lucide-react';
import Button from '../UI/Button';

interface Milestone {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  bountyPercentage: number;
  orderIndex: number;
}

interface MilestoneEditorProps {
  milestones: Milestone[];
  totalBounty: number;
  onSave: (milestones: Milestone[]) => void;
  onCancel: () => void;
}

const MilestoneEditor: React.FC<MilestoneEditorProps> = ({
  milestones: initialMilestones,
  totalBounty,
  onSave,
  onCancel
}) => {
  const [milestones, setMilestones] = useState<Milestone[]>(initialMilestones);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const totalPercentage = milestones.reduce((sum, m) => sum + m.bountyPercentage, 0);
  const isValid = totalPercentage === 100;

  const handleAddMilestone = () => {
    const newMilestone: Milestone = {
      id: `new-${Date.now()}`,
      title: 'Nuevo Hito',
      description: 'Descripción del hito',
      deliverables: ['Entregable 1'],
      bountyPercentage: 0,
      orderIndex: milestones.length
    };
    setMilestones([...milestones, newMilestone]);
    setEditingId(newMilestone.id);
  };

  const handleDeleteMilestone = (id: string) => {
    if (milestones.length <= 1) {
      alert('Debe haber al menos un hito en el proyecto.');
      return;
    }
    setMilestones(milestones.filter(m => m.id !== id));
  };

  const handleUpdateMilestone = (id: string, updates: Partial<Milestone>) => {
    setMilestones(milestones.map(m =>
      m.id === id ? { ...m, ...updates } : m
    ));
  };

  const handleAddDeliverable = (milestoneId: string) => {
    const milestone = milestones.find(m => m.id === milestoneId);
    if (milestone) {
      handleUpdateMilestone(milestoneId, {
        deliverables: [...milestone.deliverables, `Nuevo entregable ${milestone.deliverables.length + 1}`]
      });
    }
  };

  const handleDeleteDeliverable = (milestoneId: string, index: number) => {
    const milestone = milestones.find(m => m.id === milestoneId);
    if (milestone && milestone.deliverables.length > 1) {
      handleUpdateMilestone(milestoneId, {
        deliverables: milestone.deliverables.filter((_, i) => i !== index)
      });
    }
  };

  const handleUpdateDeliverable = (milestoneId: string, index: number, value: string) => {
    const milestone = milestones.find(m => m.id === milestoneId);
    if (milestone) {
      const newDeliverables = [...milestone.deliverables];
      newDeliverables[index] = value;
      handleUpdateMilestone(milestoneId, { deliverables: newDeliverables });
    }
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newMilestones = [...milestones];
    const draggedItem = newMilestones[draggedIndex];
    newMilestones.splice(draggedIndex, 1);
    newMilestones.splice(index, 0, draggedItem);

    setMilestones(newMilestones.map((m, i) => ({ ...m, orderIndex: i })));
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleSave = () => {
    if (!isValid) {
      alert('La suma de los porcentajes debe ser igual a 100%');
      return;
    }
    onSave(milestones);
  };

  const calculateMilestoneAmount = (percentage: number) => {
    return Math.round(totalBounty * (percentage / 100));
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-blue-900 text-sm mb-1">
              Editor de Hitos
            </h4>
            <p className="text-blue-800 text-xs leading-relaxed">
              Personaliza los hitos de tu proyecto. Asegúrate de que la suma de porcentajes sea 100%. Puedes arrastrar y soltar para reordenar.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Hitos del Proyecto</h3>
            <p className="text-sm text-gray-600">Total Bounty: ${totalBounty.toLocaleString()}</p>
          </div>
          <div className={`text-sm font-semibold ${isValid ? 'text-emerald-600' : 'text-red-600'}`}>
            Total: {totalPercentage}% {!isValid && '(debe ser 100%)'}
          </div>
        </div>

        <div className="space-y-4">
          {milestones.map((milestone, index) => (
            <div
              key={milestone.id}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              className={`border-2 rounded-xl p-4 transition-all ${
                draggedIndex === index
                  ? 'border-emerald-400 bg-emerald-50 shadow-lg'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="cursor-move mt-1">
                  <GripVertical className="h-5 w-5 text-gray-400" />
                </div>

                <div className="flex-1 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 flex-1">
                      <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      {editingId === milestone.id ? (
                        <input
                          type="text"
                          value={milestone.title}
                          onChange={(e) => handleUpdateMilestone(milestone.id, { title: e.target.value })}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="Título del hito"
                        />
                      ) : (
                        <h4 className="text-lg font-semibold text-gray-900">{milestone.title}</h4>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      {editingId === milestone.id ? (
                        <button
                          onClick={() => setEditingId(null)}
                          className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                        >
                          <Save className="h-4 w-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => setEditingId(milestone.id)}
                          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteMilestone(milestone.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {editingId === milestone.id ? (
                    <textarea
                      value={milestone.description}
                      onChange={(e) => handleUpdateMilestone(milestone.id, { description: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      rows={2}
                      placeholder="Descripción del hito"
                    />
                  ) : (
                    <p className="text-gray-600 text-sm">{milestone.description}</p>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-gray-700">Entregables:</label>
                      {editingId === milestone.id && (
                        <button
                          onClick={() => handleAddDeliverable(milestone.id)}
                          className="text-xs text-emerald-600 hover:text-emerald-700 font-medium flex items-center space-x-1"
                        >
                          <Plus className="h-3 w-3" />
                          <span>Agregar</span>
                        </button>
                      )}
                    </div>
                    <div className="space-y-2">
                      {milestone.deliverables.map((deliverable, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          {editingId === milestone.id ? (
                            <>
                              <input
                                type="text"
                                value={deliverable}
                                onChange={(e) => handleUpdateDeliverable(milestone.id, idx, e.target.value)}
                                className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                              />
                              <button
                                onClick={() => handleDeleteDeliverable(milestone.id, idx)}
                                className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </>
                          ) : (
                            <span className="text-sm text-gray-700">• {deliverable}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        Porcentaje del Bounty:
                      </label>
                      <div className="flex items-center space-x-3">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={milestone.bountyPercentage}
                          onChange={(e) => handleUpdateMilestone(milestone.id, { bountyPercentage: parseInt(e.target.value) })}
                          className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                          disabled={editingId !== milestone.id}
                        />
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={milestone.bountyPercentage}
                          onChange={(e) => handleUpdateMilestone(milestone.id, { bountyPercentage: Math.min(100, Math.max(0, parseInt(e.target.value) || 0)) })}
                          className="w-16 px-2 py-1 text-sm border border-gray-300 rounded text-center focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          disabled={editingId !== milestone.id}
                        />
                        <span className="text-sm font-medium text-gray-700">%</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500">Monto</div>
                      <div className="text-lg font-bold text-emerald-600">
                        ${calculateMilestoneAmount(milestone.bountyPercentage).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleAddMilestone}
          className="mt-4 w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-emerald-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors flex items-center justify-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span className="font-medium">Agregar Nuevo Hito</span>
        </button>

        <div className="mt-6 flex items-center justify-end space-x-3">
          <Button
            variant="secondary"
            onClick={onCancel}
          >
            Cancelar
          </Button>
          <Button
            variant="primary"
            onClick={handleSave}
            disabled={!isValid}
          >
            Guardar Cambios
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MilestoneEditor;
