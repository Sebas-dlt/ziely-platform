import React from 'react';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, className = '' }) => {
  const renderMarkdown = (text: string) => {
    const lines = text.split('\n');
    const elements: JSX.Element[] = [];
    let inCodeBlock = false;
    let codeBlockContent: string[] = [];
    let codeLanguage = '';

    lines.forEach((line, index) => {
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          elements.push(
            <pre key={`code-${index}`} className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto my-4">
              <code className={`language-${codeLanguage}`}>{codeBlockContent.join('\n')}</code>
            </pre>
          );
          codeBlockContent = [];
          codeLanguage = '';
          inCodeBlock = false;
        } else {
          codeLanguage = line.substring(3).trim();
          inCodeBlock = true;
        }
        return;
      }

      if (inCodeBlock) {
        codeBlockContent.push(line);
        return;
      }

      if (line.startsWith('# ')) {
        elements.push(
          <h1 key={index} className="text-3xl font-bold text-gray-900 mt-8 mb-4">
            {line.substring(2)}
          </h1>
        );
      } else if (line.startsWith('## ')) {
        elements.push(
          <h2 key={index} className="text-2xl font-bold text-gray-900 mt-6 mb-3">
            {line.substring(3)}
          </h2>
        );
      } else if (line.startsWith('### ')) {
        elements.push(
          <h3 key={index} className="text-xl font-semibold text-gray-800 mt-5 mb-2">
            {line.substring(4)}
          </h3>
        );
      } else if (line.startsWith('#### ')) {
        elements.push(
          <h4 key={index} className="text-lg font-semibold text-gray-800 mt-4 mb-2">
            {line.substring(5)}
          </h4>
        );
      } else if (line.startsWith('- ') || line.startsWith('* ')) {
        elements.push(
          <li key={index} className="ml-6 my-1 text-gray-700 leading-relaxed">
            {renderInlineMarkdown(line.substring(2))}
          </li>
        );
      } else if (/^\d+\.\s/.test(line)) {
        const match = line.match(/^(\d+)\.\s(.+)/);
        if (match) {
          elements.push(
            <li key={index} className="ml-6 my-1 text-gray-700 leading-relaxed list-decimal">
              {renderInlineMarkdown(match[2])}
            </li>
          );
        }
      } else if (line.startsWith('> ')) {
        elements.push(
          <blockquote key={index} className="border-l-4 border-emerald-500 pl-4 py-2 my-3 text-gray-700 italic bg-gray-50 rounded-r">
            {renderInlineMarkdown(line.substring(2))}
          </blockquote>
        );
      } else if (line.startsWith('---') || line.startsWith('***')) {
        elements.push(
          <hr key={index} className="my-6 border-t border-gray-300" />
        );
      } else if (line.startsWith('| ')) {
        const cells = line.split('|').filter(cell => cell.trim());
        elements.push(
          <tr key={index}>
            {cells.map((cell, i) => (
              <td key={i} className="border border-gray-300 px-4 py-2 text-gray-700">
                {renderInlineMarkdown(cell.trim())}
              </td>
            ))}
          </tr>
        );
      } else if (line.trim() === '') {
        elements.push(<div key={index} className="h-2"></div>);
      } else {
        elements.push(
          <p key={index} className="text-gray-700 leading-relaxed my-2">
            {renderInlineMarkdown(line)}
          </p>
        );
      }
    });

    return elements;
  };

  const renderInlineMarkdown = (text: string): React.ReactNode => {
    let result: React.ReactNode = text;

    result = text.split(/(\*\*[^*]+\*\*|__[^_]+__)/g).map((part, i) => {
      if (/^\*\*[^*]+\*\*$/.test(part) || /^__[^_]+__$/.test(part)) {
        return <strong key={i} className="font-semibold text-gray-900">{part.slice(2, -2)}</strong>;
      }
      return part;
    });

    const processedResult: React.ReactNode[] = [];
    React.Children.forEach(result, (child, i) => {
      if (typeof child === 'string') {
        const parts = child.split(/(\*[^*]+\*|_[^_]+_)/g);
        parts.forEach((part, j) => {
          if (/^\*[^*]+\*$/.test(part) || /^_[^_]+_$/.test(part)) {
            processedResult.push(<em key={`${i}-${j}`} className="italic">{part.slice(1, -1)}</em>);
          } else if (/`[^`]+`/.test(part)) {
            const codeParts = part.split(/(`[^`]+`)/g);
            codeParts.forEach((codePart, k) => {
              if (/^`[^`]+`$/.test(codePart)) {
                processedResult.push(
                  <code key={`${i}-${j}-${k}`} className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded text-sm font-mono">
                    {codePart.slice(1, -1)}
                  </code>
                );
              } else {
                processedResult.push(codePart);
              }
            });
          } else {
            processedResult.push(part);
          }
        });
      } else {
        processedResult.push(child);
      }
    });

    return processedResult;
  };

  return (
    <div className={`markdown-content ${className}`}>
      {renderMarkdown(content)}
    </div>
  );
};

export default MarkdownRenderer;
