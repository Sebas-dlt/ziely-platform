import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Download, BookOpen, FileText, Code, CheckSquare, Network, AlertTriangle, TestTube, Copy, Check, Sparkles, CreditCard as Edit3, Eye } from 'lucide-react';
import MDEditor from '@uiw/react-md-editor';

interface DocumentationWidgetProps {
  id: string;
  type: 'prd' | 'user_stories' | 'technical_specs' | 'acceptance_criteria' | 'api_contracts' | 'validation_rules' | 'edge_cases' | 'testing_scenarios';
  title: string;
  content: string;
  version: number;
  lastUpdated: string;
  onExport?: (format: 'pdf' | 'markdown' | 'json') => void;
  onRefine?: () => void;
  onContentChange?: (newContent: string) => void;
}

const DocumentationWidget: React.FC<DocumentationWidgetProps> = ({
  type,
  title,
  content,
  version,
  lastUpdated,
  onExport,
  onRefine,
  onContentChange
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedContent, setEditedContent] = useState(content);

  const getIcon = () => {
    switch (type) {
      case 'prd': return BookOpen;
      case 'user_stories': return FileText;
      case 'technical_specs': return Code;
      case 'acceptance_criteria': return CheckSquare;
      case 'api_contracts': return Network;
      case 'validation_rules': return AlertTriangle;
      case 'edge_cases': return AlertTriangle;
      case 'testing_scenarios': return TestTube;
      default: return FileText;
    }
  };

  const getColorClasses = () => {
    switch (type) {
      case 'prd': return 'bg-blue-50 border-blue-200 text-blue-700';
      case 'user_stories': return 'bg-emerald-50 border-emerald-200 text-emerald-700';
      case 'technical_specs': return 'bg-purple-50 border-purple-200 text-purple-700';
      case 'acceptance_criteria': return 'bg-teal-50 border-teal-200 text-teal-700';
      case 'api_contracts': return 'bg-orange-50 border-orange-200 text-orange-700';
      case 'validation_rules': return 'bg-red-50 border-red-200 text-red-700';
      case 'edge_cases': return 'bg-yellow-50 border-yellow-200 text-yellow-700';
      case 'testing_scenarios': return 'bg-pink-50 border-pink-200 text-pink-700';
      default: return 'bg-gray-50 border-gray-200 text-gray-700';
    }
  };

  const Icon = getIcon();
  const colorClasses = getColorClasses();

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleExport = (format: 'pdf' | 'markdown' | 'json') => {
    if (onExport) {
      onExport(format);
    }
  };

  const handleSaveEdit = () => {
    if (onContentChange) {
      onContentChange(editedContent);
    }
    setIsEditMode(false);
  };

  const handleCancelEdit = () => {
    setEditedContent(content);
    setIsEditMode(false);
  };

  return (
    <div className={`rounded-xl border-2 ${colorClasses} transition-all duration-200 overflow-hidden`}>
      <div
        className="p-4 cursor-pointer hover:bg-opacity-80 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 bg-white rounded-lg flex items-center justify-center`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{title}</h3>
              <div className="flex items-center space-x-3 text-xs opacity-75 mt-0.5">
                <span>v{version}</span>
                <span>•</span>
                <span>Actualizado: {lastUpdated}</span>
                {isEditMode && (
                  <>
                    <span>•</span>
                    <span className="text-amber-600 font-medium">Editando</span>
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {isExpanded ? (
              <ChevronUp className="h-5 w-5" />
            ) : (
              <ChevronDown className="h-5 w-5" />
            )}
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t-2 border-current">
          <div className="bg-white">
            {isEditMode ? (
              <div className="p-2" data-color-mode="light">
                <MDEditor
                  value={editedContent}
                  onChange={(val) => setEditedContent(val || '')}
                  height={500}
                  preview="live"
                  hideToolbar={false}
                  enableScroll={true}
                  visibleDragbar={false}
                />
              </div>
            ) : (
              <div className="p-6 prose prose-sm max-w-none" data-color-mode="light">
                <MDEditor.Markdown source={content} />
              </div>
            )}
          </div>

          <div className="bg-gray-50 p-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {!isEditMode ? (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsEditMode(true);
                      }}
                      className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Editar</span>
                    </button>
                    <button
                      onClick={handleCopyToClipboard}
                      className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span className="text-emerald-600">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                    {onRefine && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRefine();
                        }}
                        className="px-3 py-1.5 text-xs font-medium text-white bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg hover:from-emerald-600 hover:to-teal-600 transition-colors flex items-center space-x-2 shadow-sm"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Refinar con Ziely</span>
                      </button>
                    )}
                  </>
                ) : (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSaveEdit();
                      }}
                      className="px-3 py-1.5 text-xs font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors flex items-center space-x-2"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Guardar Cambios</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCancelEdit();
                      }}
                      className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancelar
                    </button>
                  </>
                )}
              </div>

              {!isEditMode && (
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500 mr-2">Exportar:</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExport('markdown');
                    }}
                    className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-1"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>MD</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExport('pdf');
                    }}
                    className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-1"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>PDF</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExport('json');
                    }}
                    className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-1"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>JSON</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentationWidget;
