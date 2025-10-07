import React from 'react';
import { X } from 'lucide-react';
import Button from '../UI/Button';
import TokenScopeSlider from './TokenScopeSlider';

interface TokenScopeModalProps {
  isOpen: boolean;
  onClose: () => void;
  tokens: number;
  onTokensChange: (tokens: number) => void;
  onSave: () => void;
}

const TokenScopeModal: React.FC<TokenScopeModalProps> = ({
  isOpen,
  onClose,
  tokens,
  onTokensChange,
  onSave
}) => {
  if (!isOpen) return null;

  const handleSave = () => {
    onSave();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Ajustar Alcance del Proyecto</h2>
            <p className="text-sm text-gray-600 mt-1">
              Modifica los tokens ZLT para ajustar el alcance y número de hitos recomendados
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          <TokenScopeSlider
            tokens={tokens}
            onTokensChange={onTokensChange}
            minTokens={5}
            maxTokens={100}
          />

          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
            <h4 className="font-semibold text-blue-900 mb-2 text-sm">
              💡 Información Importante
            </h4>
            <ul className="text-blue-800 text-xs space-y-1 leading-relaxed">
              <li>• Al cambiar los tokens, el costo total del proyecto se actualizará automáticamente</li>
              <li>• Más tokens = más hitos recomendados y alcance más amplio</li>
              <li>• Puedes editar los hitos manualmente después de ajustar el alcance</li>
              <li>• Los cambios se guardarán cuando presiones "Guardar Cambios"</li>
            </ul>
          </div>
        </div>

        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-end space-x-3 rounded-b-2xl">
          <Button
            variant="secondary"
            onClick={onClose}
          >
            Cancelar
          </Button>
          <Button
            variant="primary"
            onClick={handleSave}
          >
            Guardar Cambios
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TokenScopeModal;
