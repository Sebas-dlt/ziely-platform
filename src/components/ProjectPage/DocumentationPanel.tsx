import React from 'react';
import { FileText, BookmarkPlus } from 'lucide-react';
import DocumentationWidget from './DocumentationWidget';
import { DocumentationSection } from '../../utils/mockAIService';

interface DocumentationPanelProps {
  documentation: DocumentationSection[];
  onExportSection?: (sectionId: string, format: 'pdf' | 'markdown' | 'json') => void;
  onRefineSection?: (sectionId: string) => void;
  onContentChange?: (sectionId: string, newContent: string) => void;
}

const DocumentationPanel: React.FC<DocumentationPanelProps> = ({
  documentation,
  onExportSection,
  onRefineSection,
  onContentChange
}) => {
  const handleExport = (sectionId: string, format: 'pdf' | 'markdown' | 'json') => {
    if (onExportSection) {
      onExportSection(sectionId, format);
    }
    console.log(`Exporting section ${sectionId} as ${format}`);
  };

  const handleRefine = (sectionId: string) => {
    if (onRefineSection) {
      onRefineSection(sectionId);
    }
  };

  const handleContentChange = (sectionId: string, newContent: string) => {
    if (onContentChange) {
      onContentChange(sectionId, newContent);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-shrink-0 bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <FileText className="h-6 w-6 text-emerald-600" />
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Documentación del Hito
              </h2>
              <p className="text-sm text-gray-600">
                {documentation.length} secciones generadas
              </p>
            </div>
          </div>
          <button className="px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2">
            <BookmarkPlus className="h-4 w-4" />
            <span>Marcar Favorito</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
        {documentation.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <FileText className="h-16 w-16 text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No hay documentación disponible
            </h3>
            <p className="text-gray-600 max-w-md">
              La IA está generando la documentación para este hito. Por favor espera un momento.
            </p>
          </div>
        ) : (
          documentation.map((doc) => (
            <DocumentationWidget
              key={doc.id}
              id={doc.id}
              type={doc.type}
              title={doc.title}
              content={doc.content}
              version={doc.version}
              lastUpdated={new Date(doc.lastUpdated).toLocaleString('es-ES')}
              onExport={(format) => handleExport(doc.id, format)}
              onRefine={() => handleRefine(doc.id)}
              onContentChange={(newContent) => handleContentChange(doc.id, newContent)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default DocumentationPanel;
