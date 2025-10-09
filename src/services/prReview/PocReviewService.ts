import {
  AICodeReviewer,
  CodeFile,
  CodeReview,
  createCodeReviewer,
} from './AICodeReviewer';
import { PerformanceMonitor } from '../../utils/performanceMonitoring';

export interface PocSubmission {
  id: string;
  developerId: string;
  developerName: string;
  projectId: string;
  files: PocFile[];
  submittedAt: Date;
  description?: string;
  repositoryUrl?: string;
}

export interface PocFile {
  path: string;
  content: string;
  size: number;
}

export interface PocReviewResult extends CodeReview {
  submissionId: string;
  developerId: string;
  passedThreshold: boolean; // Si el score supera el mínimo requerido
  tokensUsed?: number;
  reviewDuration?: number;
}

export interface ReviewOptions {
  minScore?: number; // Score mínimo para considerar el PoC aceptable (default: 70)
  maxFilesToReview?: number; // Máximo de archivos a revisar (default: 20)
  excludePatterns?: string[]; // Patrones de archivos a excluir (ej: node_modules, .git)
}

export class PocReviewService {
  private reviewer: AICodeReviewer | null;
  private performanceMonitor = PerformanceMonitor.getInstance();
  private readonly defaultExcludePatterns = [
    'node_modules',
    '.git',
    'dist',
    'build',
    '.next',
    'coverage',
    '*.min.js',
    '*.map',
    'package-lock.json',
    'yarn.lock',
    'pnpm-lock.yaml',
  ];

  constructor() {
    console.log('🏗️ Inicializando PocReviewService...');
    this.reviewer = createCodeReviewer();
    
    if (this.reviewer) {
      console.log('✅ PocReviewService inicializado con Gemini');
    } else {
      console.warn('⚠️ PocReviewService inicializado SIN revisor (API key no configurada)');
    }
  }

  /**
   * Revisa una submisión de PoC completa
   */
  async reviewPocSubmission(
    submission: PocSubmission,
    options: ReviewOptions = {}
  ): Promise<PocReviewResult> {
    console.log('🔍 Iniciando revisión de PoC submission:', submission.id);
    
    const startTime = Date.now();
    const {
      minScore = 70,
      maxFilesToReview = 20,
      excludePatterns = [],
    } = options;

    // Verificar que el revisor esté disponible
    if (!this.reviewer) {
      console.error('❌ AI Code Reviewer no está disponible');
      throw new Error('AI Code Reviewer no está disponible. Verifica VITE_GEMINI_API_KEY en .env');
    }

    console.log('✅ Revisor disponible, procediendo...');

    try {
      // Filtrar archivos relevantes
      console.log('📁 Filtrando archivos relevantes...');
      const filesToReview = this.filterRelevantFiles(
        submission.files,
        [...this.defaultExcludePatterns, ...excludePatterns],
        maxFilesToReview
      );

      console.log('📊 Archivos después de filtrar:', filesToReview.length);

      if (filesToReview.length === 0) {
        console.error('❌ No hay archivos válidos para revisar');
        throw new Error('No hay archivos válidos para revisar en la submisión');
      }

      // Convertir a formato CodeFile
      const codeFiles: CodeFile[] = filesToReview.map((file) => ({
        filename: file.path,
        content: file.content,
      }));

      console.log('📝 Archivos preparados para revisión:', codeFiles.map(f => f.filename));

      // Construir contexto del PoC
      const context = this.buildPocContext(submission);

      // Ejecutar revisión con monitoreo de performance
      console.log('⏳ Ejecutando revisión con Gemini...');
      const review = await this.performanceMonitor.monitorAsyncOperation(
        'poc-review',
        () => this.reviewer!.reviewCode(codeFiles, context),
        {
          submissionId: submission.id,
          developerId: submission.developerId,
          filesCount: filesToReview.length,
        }
      );

      console.log('✅ Revisión completada. Score:', review.score);

      const duration = Date.now() - startTime;

      // Rastrear consumo de tokens (estimado basado en contenido)
      const estimatedTokens = this.estimateTokensUsed(codeFiles, review);
      console.log('📊 Tokens estimados:', estimatedTokens);
      
      this.performanceMonitor.trackTokenConsumption(
        'poc-review-gemini',
        estimatedTokens,
        0,
        estimatedTokens * 0.0001 // Gemini cuesta aprox $0.0001 por 1k tokens
      );

      const result = {
        ...review,
        submissionId: submission.id,
        developerId: submission.developerId,
        passedThreshold: review.score >= minScore,
        tokensUsed: estimatedTokens,
        reviewDuration: duration,
      };

      console.log('✅ PocReviewResult creado:', {
        submissionId: result.submissionId,
        score: result.score,
        passedThreshold: result.passedThreshold,
        issuesCount: result.issues.length,
        duration: duration + 'ms'
      });

      return result;
    } catch (error) {
      console.error('❌ Error revisando submisión de PoC:', error);
      throw error;
    }
  }

  /**
   * Revisa múltiples PoCs y los ordena por score
   */
  async reviewMultiplePocs(
    submissions: PocSubmission[],
    options: ReviewOptions = {}
  ): Promise<PocReviewResult[]> {
    const reviews = await Promise.all(
      submissions.map((submission) =>
        this.reviewPocSubmission(submission, options)
      )
    );

    // Ordenar por score (mayor a menor)
    return reviews.sort((a, b) => b.score - a.score);
  }

  /**
   * Filtra archivos relevantes para la revisión
   */
  private filterRelevantFiles(
    files: PocFile[],
    excludePatterns: string[],
    maxFiles: number
  ): PocFile[] {
    const filtered = files.filter((file) => {
      // Excluir archivos muy grandes (>1MB)
      if (file.size > 1024 * 1024) return false;

      // Excluir basado en patrones
      const shouldExclude = excludePatterns.some((pattern) => {
        if (pattern.includes('*')) {
          const regex = new RegExp(
            pattern.replace(/\*/g, '.*').replace(/\./g, '\\.')
          );
          return regex.test(file.path);
        }
        return file.path.includes(pattern);
      });

      return !shouldExclude;
    });

    // Priorizar archivos de código fuente
    const prioritized = this.prioritizeSourceFiles(filtered);

    // Limitar cantidad
    return prioritized.slice(0, maxFiles);
  }

  /**
   * Prioriza archivos de código fuente sobre otros tipos
   */
  private prioritizeSourceFiles(files: PocFile[]): PocFile[] {
    const sourceExtensions = [
      '.ts',
      '.tsx',
      '.js',
      '.jsx',
      '.py',
      '.java',
      '.cpp',
      '.c',
      '.cs',
      '.go',
      '.rs',
      '.rb',
      '.php',
    ];

    const sourceFiles = files.filter((file) =>
      sourceExtensions.some((ext) => file.path.endsWith(ext))
    );

    const otherFiles = files.filter(
      (file) => !sourceExtensions.some((ext) => file.path.endsWith(ext))
    );

    return [...sourceFiles, ...otherFiles];
  }

  /**
   * Construye el contexto del PoC para el revisor
   */
  private buildPocContext(submission: PocSubmission): string {
    let context = `This is a Proof of Concept (PoC) submission for a project competition.\n`;
    context += `Developer: ${submission.developerName} (ID: ${submission.developerId})\n`;
    context += `Submitted: ${submission.submittedAt.toISOString()}\n`;

    if (submission.description) {
      context += `\nDescription: ${submission.description}\n`;
    }

    if (submission.repositoryUrl) {
      context += `Repository: ${submission.repositoryUrl}\n`;
    }

    context += `\nTotal files: ${submission.files.length}\n`;
    context += `\nEvaluate this submission for:
- Code quality and organization
- Security best practices
- Performance considerations
- Adherence to modern development standards
- Completeness and functionality
- Professional presentation

This review will help determine if this PoC should be shown to the client.`;

    return context;
  }

  /**
   * Estima tokens usados basado en el contenido
   */
  private estimateTokensUsed(files: CodeFile[], review: CodeReview): number {
    // Estimación aproximada: 1 token ≈ 4 caracteres
    const inputChars = files.reduce(
      (sum, file) => sum + file.content.length + file.filename.length,
      0
    );

    const outputChars =
      review.summary.length +
      review.issues.reduce((sum, i) => sum + i.message.length, 0) +
      review.strengths.reduce((sum, s) => sum + s.length, 0) +
      review.recommendations.reduce((sum, r) => sum + r.length, 0);

    return Math.ceil((inputChars + outputChars) / 4);
  }

  /**
   * Obtiene un resumen rápido del PoC sin revisión completa
   */
  async quickAnalysis(submission: PocSubmission): Promise<{
    fileCount: number;
    totalSize: number;
    languages: string[];
    complexity: 'low' | 'medium' | 'high';
  }> {
    const languages = new Set<string>();
    let totalSize = 0;

    submission.files.forEach((file) => {
      totalSize += file.size;
      const ext = file.path.split('.').pop()?.toLowerCase();
      if (ext) languages.add(ext);
    });

    const complexity: 'low' | 'medium' | 'high' =
      submission.files.length > 20
        ? 'high'
        : submission.files.length > 10
          ? 'medium'
          : 'low';

    return {
      fileCount: submission.files.length,
      totalSize,
      languages: Array.from(languages),
      complexity,
    };
  }

  /**
   * Verifica si el servicio está disponible
   */
  isAvailable(): boolean {
    return this.reviewer !== null && this.reviewer.isAvailable();
  }

  /**
   * Obtiene información del proveedor de IA
   */
  getProviderInfo(): { name: string; model: string } | null {
    return this.reviewer ? this.reviewer.getProviderInfo() : null;
  }
}

// Export singleton instance
export const pocReviewService = new PocReviewService();
