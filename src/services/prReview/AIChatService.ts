import { GoogleGenerativeAI } from '@google/generative-ai';
import type { CodeReview, CodeIssue } from './AICodeReviewer';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  relatedIssue?: string; // ID del issue relacionado
}

export interface ChatContext {
  reviewResult: CodeReview;
  fileContents?: Map<string, string>;
  conversationHistory: ChatMessage[];
}

export class AIChatService {
  private genAI: GoogleGenerativeAI;
  private model: any;
  private context: ChatContext | null = null;

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is required for AIChatService');
    }

    console.log('🤖 Initializing AI Chat Service...');
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ 
      model: 'models/gemini-2.5-flash',
      generationConfig: {
        temperature: 0.7, // Más conversacional
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 2048,
      }
    });
  }

  /**
   * Initialize chat with review context
   */
  initializeChat(reviewResult: CodeReview, fileContents?: Map<string, string>): void {
    console.log('💬 Initializing chat with review context');
    
    this.context = {
      reviewResult,
      fileContents,
      conversationHistory: []
    };

    console.log(`✅ Chat initialized with ${reviewResult.issues.length} issues`);
  }

  /**
   * Send a message and get AI response
   */
  async sendMessage(userMessage: string): Promise<ChatMessage> {
    if (!this.context) {
      throw new Error('Chat not initialized. Call initializeChat() first.');
    }

    console.log('📤 Sending message to AI:', userMessage.substring(0, 50) + '...');

    // Add user message to history
    const userChatMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: userMessage,
      timestamp: Date.now()
    };
    
    this.context.conversationHistory.push(userChatMessage);

    try {
      // Build prompt with context
      const prompt = this.buildChatPrompt(userMessage);
      
      // Get AI response
      const startTime = Date.now();
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const responseText = response.text();
      const duration = Date.now() - startTime;

      console.log(`✅ AI responded in ${duration}ms`);

      // Add assistant message to history
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: responseText,
        timestamp: Date.now()
      };

      this.context.conversationHistory.push(assistantMessage);

      return assistantMessage;

    } catch (error) {
      console.error('❌ Error getting AI response:', error);
      throw new Error('Failed to get AI response. Please try again.');
    }
  }

  /**
   * Build chat prompt with full context
   */
  private buildChatPrompt(userMessage: string): string {
    if (!this.context) {
      throw new Error('No context available');
    }

    const { reviewResult, conversationHistory } = this.context;

    // Build conversation history
    const historyText = conversationHistory
      .slice(-6) // Solo últimos 6 mensajes para no saturar
      .map(msg => `${msg.role === 'user' ? 'Developer' : 'AI'}: ${msg.content}`)
      .join('\n\n');

    // Build issues summary
    // @ts-ignore - Tipos definidos explícitamente
    const issuesSummary = reviewResult.issues.map((issue: CodeIssue, idx: number) => 
      `${idx + 1}. [${issue.severity.toUpperCase()}] ${issue.file}${issue.line ? `:${issue.line}` : ''}\n   ${issue.message}\n   Suggestion: ${issue.suggestion || 'N/A'}`
    ).join('\n\n');

    const prompt = `Eres un asistente AI experto en desarrollo de software y code review.

**CONTEXTO DEL CODE REVIEW:**

**Score general:** ${reviewResult.score}/100

**Issues detectados (${reviewResult.issues.length}):**
${issuesSummary || 'No hay issues'}

**Fortalezas identificadas:**
${reviewResult.strengths.map((s: any) => `- ${s}`).join('\n') || '- Ninguna identificada'}

**Recomendaciones:**
${reviewResult.recommendations.map((r: any) => `- ${r}`).join('\n') || '- Ninguna'}

---

**HISTORIAL DE CONVERSACIÓN:**
${historyText || 'Esta es la primera pregunta'}

---

**NUEVA PREGUNTA DEL DEVELOPER:**
${userMessage}

---

**INSTRUCCIONES PARA RESPONDER:**

1. **Sé conversacional y amigable**, pero profesional
2. **Explica con claridad** conceptos técnicos
3. **Usa ejemplos de código** cuando sea útil
4. **Referencia issues específicos** si la pregunta los menciona
5. **Sé conciso** pero completo (máximo 300 palabras)
6. **Si no tienes suficiente información**, pide más contexto
7. **Usa emojis ocasionalmente** para hacer más amigable la conversación

**TEMAS QUE PUEDES AYUDAR:**
- Explicar por qué se detectó un issue específico
- Sugerir cómo resolver un problema
- Explicar mejores prácticas
- Comparar diferentes enfoques
- Dar contexto sobre patrones de código
- Explicar conceptos de seguridad/performance

Responde ahora de forma natural y útil:`;

    return prompt;
  }

  /**
   * Ask about a specific issue
   */
  async askAboutIssue(issueIndex: number): Promise<ChatMessage> {
    if (!this.context) {
      throw new Error('Chat not initialized');
    }

    const issue = this.context.reviewResult.issues[issueIndex];
    if (!issue) {
      throw new Error(`Issue ${issueIndex} not found`);
    }

    const question = `¿Por qué detectaste este issue?\n\nArchivo: ${issue.file}\nLínea: ${issue.line || 'N/A'}\nMensaje: ${issue.message}`;
    
    return this.sendMessage(question);
  }

  /**
   * Get quick suggestions for common questions
   */
  getQuickQuestions(): string[] {
    if (!this.context) {
      return [];
    }

    const { reviewResult } = this.context;
    const questions: string[] = [];

    // Preguntas basadas en el review
    if (reviewResult.score < 70) {
      questions.push('¿Cuáles son los issues más importantes que debo arreglar primero?');
    }

    if (reviewResult.issues.some((i: any) => i.severity === 'critical' || i.severity === 'high')) {
      questions.push('¿Cómo puedo resolver los issues críticos de seguridad?');
    }

    if (reviewResult.issues.some((i: any) => i.type === 'performance')) {
      questions.push('¿Qué problemas de performance detectaste y cómo optimizarlos?');
    }

    if (reviewResult.issues.some((i: any) => i.type === 'best-practice')) {
      questions.push('¿Qué mejores prácticas debería aplicar en este código?');
    }

    // Preguntas generales
    questions.push('¿Qué aspectos del código están bien implementados?');
    questions.push('Dame un roadmap para mejorar el score a 90+');
    questions.push('¿Hay patrones que debería evitar en futuros commits?');

    return questions.slice(0, 6); // Máximo 6 sugerencias
  }

  /**
   * Clear conversation history
   */
  clearHistory(): void {
    if (this.context) {
      this.context.conversationHistory = [];
      console.log('🗑️ Chat history cleared');
    }
  }

  /**
   * Get conversation history
   */
  getHistory(): ChatMessage[] {
    return this.context?.conversationHistory || [];
  }

  /**
   * Export chat history
   */
  exportHistory(): string {
    if (!this.context) {
      return 'No chat history available';
    }

    const { conversationHistory, reviewResult } = this.context;

    let export_text = `# AI Chat History - Code Review\n\n`;
    export_text += `**Date:** ${new Date().toISOString()}\n`;
    export_text += `**Score:** ${reviewResult.score}/100\n`;
    export_text += `**Issues:** ${reviewResult.issues.length}\n\n`;
    export_text += `---\n\n`;

    conversationHistory.forEach(msg => {
      const role = msg.role === 'user' ? '👤 Developer' : '🤖 AI Assistant';
      const time = new Date(msg.timestamp).toLocaleTimeString();
      
      export_text += `### ${role} (${time})\n\n`;
      export_text += `${msg.content}\n\n`;
      export_text += `---\n\n`;
    });

    return export_text;
  }

  /**
   * Get chat statistics
   */
  getStats() {
    if (!this.context) {
      return null;
    }

    const { conversationHistory } = this.context;
    const userMessages = conversationHistory.filter(m => m.role === 'user').length;
    const aiMessages = conversationHistory.filter(m => m.role === 'assistant').length;

    return {
      totalMessages: conversationHistory.length,
      userMessages,
      aiMessages,
      averageResponseLength: aiMessages > 0 
        ? Math.round(
            conversationHistory
              .filter(m => m.role === 'assistant')
              .reduce((sum, m) => sum + m.content.length, 0) / aiMessages
          )
        : 0
    };
  }

  /**
   * Check if chat is initialized
   */
  isInitialized(): boolean {
    return this.context !== null;
  }
}

/**
 * Factory function to create AIChatService
 */
export function createAIChatService(): AIChatService | null {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    console.error('❌ VITE_GEMINI_API_KEY not found in environment');
    return null;
  }

  try {
    return new AIChatService(apiKey);
  } catch (error) {
    console.error('❌ Error creating AIChatService:', error);
    return null;
  }
}
