import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, MessageCircle, Zap, Users, Clock, CheckCircle } from 'lucide-react';
import Button from '../UI/Button';

interface Message {
  id: string;
  type: 'user' | 'ai' | 'pm' | 'developer' | 'system';
  content: string;
  timestamp: Date;
  sender?: string;
  status?: 'sending' | 'sent' | 'escalated' | 'resolved';
}

interface ProjectChatProps {
  projectId: string;
  userRole: 'client' | 'developer';
}

const ProjectChat: React.FC<ProjectChatProps> = ({ projectId, userRole }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'system',
      content: 'Welcome to your project chat! Ask me anything about implementation, requirements, or project progress. I can help with technical questions or connect you with your development team.',
      timestamp: new Date(Date.now() - 3600000),
      status: 'sent'
    },
    {
      id: '2',
      type: 'ai',
      content: 'Hi! I\'m your AI Project Assistant. I have access to your project documentation, implementation guide, and can help answer technical questions. How can I assist you today?',
      timestamp: new Date(Date.now() - 3500000),
      status: 'sent'
    }
  ]);
  
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateAIResponse = async (userMessage: string): Promise<string> => {
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simple keyword-based responses (in production, this would be a real AI)
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('progress') || lowerMessage.includes('status')) {
      return 'Based on the current milestones, your project is progressing well. Milestone 1 (UI/UX Design) is completed and approved. The development team is currently working on Milestone 2 (Backend API Development). Would you like me to get a detailed update from the developers?';
    }
    
    if (lowerMessage.includes('payment') || lowerMessage.includes('bounty')) {
      return 'Your project has a total bounty of $6,500 distributed across 4 milestones. So far, $1,625 has been paid for completed milestones. The next payment of $1,950 will be due when Milestone 2 is completed and approved.';
    }
    
    if (lowerMessage.includes('technical') || lowerMessage.includes('implementation')) {
      return 'I can help with technical questions! Your project uses React/Next.js for the frontend and Node.js for the backend. The implementation guide includes detailed API documentation and deployment instructions. What specific technical aspect would you like to discuss?';
    }
    
    if (lowerMessage.includes('developer') || lowerMessage.includes('team')) {
      return 'Let me connect you with your development team. I\'ll escalate this question to the project manager who will get a response from Carlos (Lead Developer) and Ana (Frontend Developer). You should receive an update within 2-4 hours.';
    }
    
    return 'I understand your question. Let me analyze the project documentation and get back to you with a detailed response. If I need additional information, I\'ll connect you with the development team or project manager.';
  };

  const simulatePMResponse = async (): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return 'PM Update: I\'ve discussed this with the development team. Carlos confirms that the API integration is on track and will be completed by Friday. Ana is working on the responsive design adjustments you requested. Both developers estimate 95% completion of current milestone.';
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
      status: 'sent'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    try {
      // Simulate AI response
      const aiResponse = await simulateAIResponse(inputMessage);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        timestamp: new Date(),
        status: 'sent'
      };

      setMessages(prev => [...prev, aiMessage]);

      // If the message requires escalation to PM/developers
      if (inputMessage.toLowerCase().includes('developer') || 
          inputMessage.toLowerCase().includes('team') ||
          inputMessage.toLowerCase().includes('urgent')) {
        
        // Add escalation message
        const escalationMessage: Message = {
          id: (Date.now() + 2).toString(),
          type: 'system',
          content: 'Escalating to Project Manager... Connecting with development team via Slack.',
          timestamp: new Date(),
          status: 'escalated'
        };

        setMessages(prev => [...prev, escalationMessage]);

        // Simulate PM response after delay
        setTimeout(async () => {
          const pmResponse = await simulatePMResponse();
          const pmMessage: Message = {
            id: (Date.now() + 3).toString(),
            type: 'pm',
            content: pmResponse,
            sender: 'Project Manager',
            timestamp: new Date(),
            status: 'resolved'
          };

          setMessages(prev => [...prev, pmMessage]);
        }, 3000);
      }

    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getMessageIcon = (type: string) => {
    switch (type) {
      case 'user': return User;
      case 'ai': return Bot;
      case 'pm': return Users;
      case 'developer': return User;
      case 'system': return Zap;
      default: return MessageCircle;
    }
  };

  const getMessageStyle = (type: string) => {
    switch (type) {
      case 'user': return 'bg-emerald-500 text-white ml-auto';
      case 'ai': return 'bg-blue-100 text-blue-900';
      case 'pm': return 'bg-purple-100 text-purple-900';
      case 'developer': return 'bg-orange-100 text-orange-900';
      case 'system': return 'bg-gray-100 text-gray-700 text-center';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-blue-500 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <MessageCircle className="h-6 w-6" />
            <div>
              <h3 className="text-lg font-semibold">AI Project Assistant</h3>
              <p className="text-emerald-100 text-sm">Ask questions, get updates, connect with your team</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-emerald-100">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm">Online</span>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="h-96 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => {
          const MessageIcon = getMessageIcon(message.type);
          const isUser = message.type === 'user';
          
          return (
            <div key={message.id} className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
              {!isUser && (
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.type === 'ai' ? 'bg-blue-100 text-blue-600' :
                  message.type === 'pm' ? 'bg-purple-100 text-purple-600' :
                  message.type === 'system' ? 'bg-gray-100 text-gray-600' :
                  'bg-orange-100 text-orange-600'
                }`}>
                  <MessageIcon className="h-4 w-4" />
                </div>
              )}
              
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${getMessageStyle(message.type)}`}>
                {message.sender && (
                  <div className="text-xs font-medium mb-1 opacity-75">
                    {message.sender}
                  </div>
                )}
                <p className="text-sm">{message.content}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs opacity-75">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  {message.status && (
                    <div className="flex items-center space-x-1">
                      {message.status === 'escalated' && <Clock className="h-3 w-3" />}
                      {message.status === 'resolved' && <CheckCircle className="h-3 w-3" />}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        
        {isTyping && (
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
              <Bot className="h-4 w-4" />
            </div>
            <div className="bg-blue-100 text-blue-900 px-4 py-2 rounded-lg">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex space-x-3">
          <textarea
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about implementation, request updates, or connect with your team..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none"
            rows={2}
          />
          <Button
            variant="primary"
            icon={Send}
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isTyping}
            className="self-end"
          >
            Send
          </Button>
        </div>
        
        <div className="mt-2 text-xs text-gray-500 text-center">
          AI can help with technical questions, project updates, and team communication
        </div>
      </div>
    </div>
  );
};

export default ProjectChat;