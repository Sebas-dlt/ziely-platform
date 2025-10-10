import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, 
  Send, 
  X, 
  Sparkles, 
  Download,
  Trash2,
  Copy,
  Check
} from 'lucide-react';
import { AIChatService, ChatMessage } from '../../services/prReview/AIChatService';
import type { CodeReview } from '../../services/prReview/AICodeReviewer';

interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
  chatService: AIChatService | null;
  reviewResult: CodeReview | null;
}

export const ChatPanel: React.FC<ChatPanelProps> = ({
  isOpen,
  onClose,
  chatService,
  reviewResult
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [quickQuestions, setQuickQuestions] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Initialize chat when opened
  useEffect(() => {
    if (isOpen && chatService && reviewResult && !chatService.isInitialized()) {
      chatService.initializeChat(reviewResult);
      setQuickQuestions(chatService.getQuickQuestions());
    }
  }, [isOpen, chatService, reviewResult]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !chatService || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    setIsLoading(true);

    try {
      // Add user message immediately
      const tempUserMessage: ChatMessage = {
        id: `temp-${Date.now()}`,
        role: 'user',
        content: userMessage,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, tempUserMessage]);

      // Get AI response
      const aiResponse = await chatService.sendMessage(userMessage);
      
      // Update with actual messages from service
      setMessages(chatService.getHistory());
      
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Add error message
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: '❌ Lo siento, hubo un error al procesar tu mensaje. Por favor intenta de nuevo.',
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
    inputRef.current?.focus();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearChat = () => {
    if (chatService && window.confirm('¿Estás seguro de que quieres limpiar el chat?')) {
      chatService.clearHistory();
      setMessages([]);
    }
  };

  const handleExportChat = () => {
    if (!chatService) return;
    
    const exportText = chatService.exportHistory();
    const blob = new Blob([exportText], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-chat-export-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyMessage = (messageId: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(messageId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!isOpen) return null;

  const stats = chatService?.getStats();

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end p-4 pointer-events-none">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm pointer-events-auto"
        onClick={onClose}
      />
      
      {/* Chat Panel */}
      <div className="relative w-full max-w-2xl h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col pointer-events-auto animate-slide-up">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-blue-50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">AI Code Assistant</h3>
              <p className="text-xs text-gray-500">
                Pregúntame sobre el código revisado
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {stats && (
              <div className="text-xs text-gray-500 mr-2">
                {stats.totalMessages} mensajes
              </div>
            )}
            
            <button
              onClick={handleExportChat}
              disabled={messages.length === 0}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
              title="Exportar chat"
            >
              <Download className="w-4 h-4 text-gray-600" />
            </button>
            
            <button
              onClick={handleClearChat}
              disabled={messages.length === 0}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
              title="Limpiar chat"
            >
              <Trash2 className="w-4 h-4 text-gray-600" />
            </button>
            
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Quick Questions */}
        {messages.length === 0 && quickQuestions.length > 0 && (
          <div className="p-4 border-b border-gray-100 bg-gray-50">
            <p className="text-xs font-medium text-gray-600 mb-2">
              💡 Preguntas sugeridas:
            </p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.slice(0, 3).map((question, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickQuestion(question)}
                  className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs text-gray-700 hover:bg-purple-50 hover:border-purple-300 transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="p-4 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full mb-4">
                <MessageCircle className="w-12 h-12 text-purple-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                ¡Hola! Soy tu asistente AI
              </h4>
              <p className="text-sm text-gray-600 max-w-md">
                Puedo ayudarte a entender el código revisado, explicar issues, 
                sugerir soluciones y responder tus preguntas.
              </p>
              <p className="text-xs text-gray-500 mt-4">
                Escribe una pregunta abajo para empezar 👇
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-br from-purple-500 to-blue-500 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <div className="flex-1">
                      <p className="text-sm whitespace-pre-wrap break-words">
                        {message.content}
                      </p>
                      <p className={`text-xs mt-2 ${
                        message.role === 'user' ? 'text-purple-100' : 'text-gray-500'
                      }`}>
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                    
                    {message.role === 'assistant' && (
                      <button
                        onClick={() => handleCopyMessage(message.id, message.content)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors shrink-0"
                        title="Copiar mensaje"
                      >
                        {copiedId === message.id ? (
                          <Check className="w-3.5 h-3.5 text-green-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-gray-600" />
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-2xl px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="text-xs text-gray-500">AI está pensando...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex gap-2">
            <textarea
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Escribe tu pregunta aquí... (Enter para enviar, Shift+Enter para nueva línea)"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={2}
              disabled={isLoading}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isLoading}
              className="px-4 py-2 bg-gradient-to-br from-purple-500 to-blue-500 text-white rounded-xl hover:from-purple-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="font-medium">Enviar</span>
            </button>
          </div>
          
          <p className="text-xs text-gray-500 mt-2 text-center">
            Powered by Gemini 2.5 Flash • {reviewResult?.score || 0}/100 score
          </p>
        </div>
      </div>
    </div>
  );
};
