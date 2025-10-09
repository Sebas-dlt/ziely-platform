import { GoogleGenerativeAI } from '@google/generative-ai';

export interface CodeFile {
  filename: string;
  content: string;
  language?: string;
}

export interface CodeIssue {
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  type: 'bug' | 'security' | 'performance' | 'style' | 'best-practice';
  line?: number;
  message: string;
  suggestion?: string;
  file: string;
}

export interface CodeReview {
  score: number; // 0-100
  summary: string;
  issues: CodeIssue[];
  strengths: string[];
  recommendations: string[];
  estimatedEffort?: string;
  reviewedAt: Date;
  provider: 'gemini';
}

export class AICodeReviewer {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor() {
    const geminiKey = import.meta.env.VITE_GEMINI_API_KEY;
    
    console.log('🔧 Inicializando AICodeReviewer...');
    console.log('📝 VITE_GEMINI_API_KEY presente:', !!geminiKey);
    
    if (!geminiKey) {
      console.error('❌ VITE_GEMINI_API_KEY no está configurada en .env');
      throw new Error('VITE_GEMINI_API_KEY no está configurada en .env');
    }

    console.log('✅ API Key detectada (primeros 10 chars):', geminiKey.substring(0, 10) + '...');

    this.genAI = new GoogleGenerativeAI(geminiKey);
    this.model = this.genAI.getGenerativeModel({ 
      model: 'models/gemini-2.5-flash',
      generationConfig: {
        temperature: 0.2,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 8192,
      }
    });
    
    console.log('✅ AICodeReviewer inicializado correctamente');
  }

  /**
   * Revisa código usando Gemini 2.5 Pro
   */
  async reviewCode(
    files: CodeFile[],
    context?: string
  ): Promise<CodeReview> {
    console.log('🔍 Iniciando revisión con Gemini...');
    console.log('📁 Archivos a revisar:', files.length);
    console.log('📝 Contexto:', context?.substring(0, 100));
    
    const prompt = this.buildReviewPrompt(files, context);
    console.log('📋 Prompt generado (longitud):', prompt.length, 'caracteres');

    try {
      console.log('⏳ Enviando solicitud a Gemini API...');
      const result = await this.model.generateContent(prompt);
      console.log('✅ Respuesta recibida de Gemini');
      
      const response = await result.response;
      const responseText = response.text();
      console.log('📄 Texto de respuesta (longitud):', responseText.length, 'caracteres');
      console.log('📄 Primeros 200 chars:', responseText.substring(0, 200));

      const parsedReview = this.parseReviewResponse(responseText);
      console.log('✅ Review parseado exitosamente. Score:', parsedReview.score);
      
      return parsedReview;
    } catch (error) {
      console.error('❌ Error en Gemini API:', error);
      
      // Mejorar el mensaje de error
      if (error instanceof Error) {
        console.error('Error name:', error.name);
        console.error('Error message:', error.message);
        console.error('Error stack:', error.stack);
        
        // Errores comunes de Gemini
        if (error.message.includes('API_KEY_INVALID')) {
          throw new Error('API Key de Gemini inválida. Verifica tu VITE_GEMINI_API_KEY en .env');
        } else if (error.message.includes('quota')) {
          throw new Error('Cuota de Gemini excedida. Espera unos minutos o verifica tu cuenta.');
        } else if (error.message.includes('PERMISSION_DENIED')) {
          throw new Error('Permiso denegado. Verifica que tu API Key tenga acceso a Gemini 2.5 Pro');
        }
      }
      
      throw new Error(`Error al revisar código con Gemini: ${(error as Error).message}`);
    }
  }

  /**
   * Construye el prompt para la revisión de código
   */
  private buildReviewPrompt(files: CodeFile[], context?: string): string {
    const filesContent = files
      .map(
        (file) => `
### Archivo: ${file.filename} ${file.language ? `(${file.language})` : ''}
\`\`\`${file.language || ''}
${file.content}
\`\`\`
`
      )
      .join('\n');

    return `Eres un experto revisor de código senior. Analiza el siguiente código y proporciona una revisión detallada y profesional.

${context ? `**Contexto:** ${context}\n` : ''}

**Archivos de Código:**
${filesContent}

**IMPORTANTE: Debes responder ÚNICAMENTE con JSON válido, sin bloques markdown, sin texto adicional. Solo el objeto JSON puro.**

**Formato de respuesta (JSON):**
{
  "score": <número entre 0-100>,
  "summary": "<evaluación general breve en español>",
  "issues": [
    {
      "severity": "<critical|high|medium|low|info>",
      "type": "<bug|security|performance|style|best-practice>",
      "line": <número de línea o null>,
      "message": "<descripción del problema en español>",
      "suggestion": "<cómo solucionarlo en español>",
      "file": "<nombre del archivo>"
    }
  ],
  "strengths": ["<aspectos positivos del código en español>"],
  "recommendations": ["<sugerencias de mejora en español>"],
  "estimatedEffort": "<tiempo estimado para resolver issues, ej: '2-4 horas'>"
}

**Criterios de Evaluación:**
1. **Calidad del Código (25%)**: Legibilidad, mantenibilidad, organización
2. **Seguridad (25%)**: Vulnerabilidades, validación de inputs, autenticación
3. **Rendimiento (20%)**: Eficiencia, escalabilidad, uso de recursos
4. **Mejores Prácticas (15%)**: Patrones de diseño, principios SOLID, convenciones
5. **Testing (15%)**: Cobertura de tests, casos edge, manejo de errores

**Instrucciones:**
- Sé minucioso pero constructivo
- Prioriza seguridad y bugs críticos
- Proporciona sugerencias accionables con ejemplos
- Considera el contexto y requisitos
- Responde en español
- Retorna SOLO JSON válido, sin markdown

Comienza tu revisión:`;
  }

  /**
   * Parsea la respuesta de Gemini y la convierte en CodeReview
   */
  private parseReviewResponse(response: string): CodeReview {
    try {
      // Limpiar respuesta de Gemini (a veces incluye markdown)
      let cleanResponse = response.trim();
      
      // Remover bloques de código markdown si existen
      cleanResponse = cleanResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      
      // Extraer JSON
      const jsonMatch = cleanResponse.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No se encontró JSON en la respuesta de Gemini');
      }

      const parsed = JSON.parse(jsonMatch[0]);

      return {
        score: parsed.score || 0,
        summary: parsed.summary || 'No se proporcionó resumen',
        issues: Array.isArray(parsed.issues) ? parsed.issues : [],
        strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
        recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : [],
        estimatedEffort: parsed.estimatedEffort || 'No estimado',
        reviewedAt: new Date(),
        provider: 'gemini',
      };
    } catch (error) {
      console.error('Error parseando respuesta de Gemini:', error);
      console.error('Respuesta recibida:', response);
      
      // Fallback si el parsing falla
      return {
        score: 50,
        summary: 'No se pudo analizar la respuesta de Gemini. Se recomienda revisión manual.',
        issues: [
          {
            severity: 'info',
            type: 'best-practice',
            message: 'El análisis automático falló. Se recomienda revisión manual del código.',
            file: 'unknown',
          },
        ],
        strengths: [],
        recommendations: ['Revisar el código manualmente', 'Verificar que los archivos sean válidos'],
        estimatedEffort: 'Manual',
        reviewedAt: new Date(),
        provider: 'gemini',
      };
    }
  }

  /**
   * Revisa un solo archivo de código
   */
  async reviewSingleFile(
    filename: string,
    content: string,
    context?: string
  ): Promise<CodeReview> {
    const language = this.detectLanguage(filename);
    return this.reviewCode(
      [{ filename, content, language }],
      context
    );
  }

  /**
   * Detecta el lenguaje de programación por extensión de archivo
   */
  private detectLanguage(filename: string): string {
    const ext = filename.split('.').pop()?.toLowerCase();
    const languageMap: Record<string, string> = {
      js: 'javascript',
      jsx: 'javascript',
      ts: 'typescript',
      tsx: 'typescript',
      py: 'python',
      java: 'java',
      cpp: 'cpp',
      c: 'c',
      cs: 'csharp',
      go: 'go',
      rs: 'rust',
      rb: 'ruby',
      php: 'php',
      swift: 'swift',
      kt: 'kotlin',
      html: 'html',
      css: 'css',
      scss: 'scss',
      json: 'json',
      yaml: 'yaml',
      yml: 'yaml',
      md: 'markdown',
    };
    return languageMap[ext || ''] || '';
  }

  /**
   * Verifica si Gemini está disponible
   */
  isAvailable(): boolean {
    return !!this.genAI;
  }

  /**
   * Obtiene información del proveedor
   */
  getProviderInfo(): { name: string; model: string } {
    return {
      name: 'Google Gemini',
      model: 'gemini-1.5-pro'
    };
  }
}

// Función helper para crear instancia con manejo de errores
export function createCodeReviewer(): AICodeReviewer | null {
  try {
    return new AICodeReviewer();
  } catch (error) {
    console.warn('No se pudo inicializar AICodeReviewer:', (error as Error).message);
    return null;
  }
}
