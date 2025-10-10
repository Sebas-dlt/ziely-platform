const { GoogleGenerativeAI } = require('@google/generative-ai');
const { Octokit } = require('@octokit/rest');
const fs = require('fs');

/**
 * GitHub PR AI Reviewer using Gemini 2.5 Flash
 * Automatically reviews Pull Requests and posts comments
 */
class GitHubPRReviewer {
  constructor() {
    // Validate environment variables
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    if (!process.env.GITHUB_TOKEN) {
      throw new Error('GITHUB_TOKEN environment variable is required');
    }
    if (!process.env.PR_NUMBER) {
      throw new Error('PR_NUMBER environment variable is required');
    }
    if (!process.env.GITHUB_REPOSITORY) {
      throw new Error('GITHUB_REPOSITORY environment variable is required');
    }

    // Initialize Gemini
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({ 
      model: 'models/gemini-2.5-flash',
      generationConfig: {
        temperature: 0.2,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 8192,
      }
    });
    
    // Initialize GitHub client
    this.octokit = new Octokit({
      auth: process.env.GITHUB_TOKEN
    });
    
    // Parse repository info
    this.prNumber = parseInt(process.env.PR_NUMBER);
    const [owner, repo] = process.env.GITHUB_REPOSITORY.split('/');
    this.owner = owner;
    this.repo = repo;

    console.log(`🔧 Initialized reviewer for ${this.owner}/${this.repo} PR #${this.prNumber}`);
  }

  /**
   * Get PR information and files from GitHub
   */
  async getPRData() {
    console.log('📥 Fetching PR data from GitHub...');
    
    try {
      // Get PR details
      const { data: pr } = await this.octokit.pulls.get({
        owner: this.owner,
        repo: this.repo,
        pull_number: this.prNumber
      });

      console.log(`📝 PR Title: "${pr.title}"`);
      console.log(`👤 Author: ${pr.user.login}`);
      console.log(`🌿 Base: ${pr.base.ref} ← Head: ${pr.head.ref}`);

      // Get changed files
      const { data: files } = await this.octokit.pulls.listFiles({
        owner: this.owner,
        repo: this.repo,
        pull_number: this.prNumber
      });

      console.log(`📁 Total files changed: ${files.length}`);
      
      // Filter reviewable files
      const reviewableFiles = files.filter(f => 
        f.status !== 'removed' && 
        this.isReviewableFile(f.filename)
      );

      console.log(`✅ Reviewable files: ${reviewableFiles.length}`);
      
      if (reviewableFiles.length === 0) {
        console.log('ℹ️  No code files to review (only config/docs/assets)');
      }

      return {
        title: pr.title,
        description: pr.body || '',
        author: pr.user.login,
        baseBranch: pr.base.ref,
        headBranch: pr.head.ref,
        files: reviewableFiles
      };
    } catch (error) {
      console.error('❌ Error fetching PR data:', error.message);
      throw error;
    }
  }

  /**
   * Check if file should be reviewed based on extension
   */
  isReviewableFile(filename) {
    const reviewableExtensions = [
      '.ts', '.tsx', '.js', '.jsx',     // JavaScript/TypeScript
      '.py',                             // Python
      '.java',                           // Java
      '.go',                             // Go
      '.rs',                             // Rust
      '.c', '.cpp', '.h', '.hpp',       // C/C++
      '.cs',                             // C#
      '.php',                            // PHP
      '.rb',                             // Ruby
      '.swift',                          // Swift
      '.kt', '.kts',                    // Kotlin
      '.scala',                          // Scala
      '.sql',                            // SQL
      '.sh', '.bash',                    // Shell
    ];
    
    // Exclude test files and mocks (but still review them, just with different weight)
    // const excludePatterns = [/test/, /spec/, /mock/, /__tests__/, /\.test\./];
    
    return reviewableExtensions.some(ext => filename.endsWith(ext));
  }

  /**
   * Build comprehensive review prompt for Gemini
   */
  buildPrompt(prData) {
    const filesContent = prData.files.map(file => {
      const statusEmoji = {
        'added': '✨',
        'modified': '📝',
        'renamed': '🔄',
        'removed': '🗑️'
      }[file.status] || '📄';

      return `
${statusEmoji} **Archivo: ${file.filename}**
Status: ${file.status} | Additions: +${file.additions} | Deletions: -${file.deletions}

\`\`\`diff
${file.patch || '(binary file or no changes)'}
\`\`\`
`;
    }).join('\n---\n');

    return `Eres un experto revisor de código senior con 10+ años de experiencia revisando Pull Requests en GitHub.

**Contexto del Pull Request:**
- **Título:** ${prData.title}
- **Autor:** ${prData.author}
- **Branch base:** ${prData.baseBranch}
- **Branch de trabajo:** ${prData.headBranch}
${prData.description ? `- **Descripción:** ${prData.description}` : ''}

**Archivos modificados (${prData.files.length}):**
${filesContent}

**INSTRUCCIONES IMPORTANTES:**
1. Analiza ÚNICAMENTE el DIFF (los cambios), no todo el archivo
2. Enfócate en el impacto de los cambios en el sistema existente
3. Identifica:
   - 🐛 Bugs potenciales introducidos
   - 🔒 Vulnerabilidades de seguridad
   - 🚀 Problemas de performance
   - 💡 Violaciones de best practices
   - 🔄 Breaking changes
   - 📝 Código duplicado o innecesario
   - ⚠️ Edge cases no manejados
   - ✅ Aspectos positivos del cambio

4. Sé constructivo y específico en tus comentarios
5. Si hay issues, propón soluciones concretas

**FORMATO DE RESPUESTA (JSON ESTRICTO):**
Responde ÚNICAMENTE con un objeto JSON válido, sin texto adicional, markdown, ni comentarios.

{
  "score": <número entre 0-100 basado en calidad general>,
  "summary": "<evaluación general del PR en 2-3 oraciones en español>",
  "issues": [
    {
      "severity": "<critical|high|medium|low|info>",
      "type": "<bug|security|performance|style|best-practice|breaking-change>",
      "line": <número de línea si aplica, null si es general>,
      "message": "<descripción clara del problema>",
      "suggestion": "<cómo solucionarlo específicamente>",
      "file": "<nombre del archivo>"
    }
  ],
  "strengths": [
    "<aspecto positivo del PR>",
    "<otro aspecto positivo>"
  ],
  "recommendations": [
    "<sugerencia de mejora no crítica>",
    "<otra sugerencia>"
  ],
  "estimatedEffort": "<tiempo estimado para implementar los cambios sugeridos (ej: '30 min', '2-3 hours')>"
}

**CRITERIOS DE SEVERIDAD:**
- critical: Bugs graves, vulnerabilidades de seguridad, breaking changes no documentados
- high: Bugs importantes, problemas de performance significativos
- medium: Code smells, violaciones de best practices
- low: Sugerencias de estilo, mejoras menores
- info: Comentarios informativos, sugerencias opcionales

Responde ahora con el JSON de review:`;
  }

  /**
   * Review PR with Gemini AI
   */
  async reviewPR() {
    console.log('🤖 Starting AI code review with Gemini 2.5 Flash...');
    
    try {
      // 1. Get PR data
      const prData = await this.getPRData();
      
      // Handle case with no reviewable files
      if (prData.files.length === 0) {
        console.log('ℹ️  No code files to review');
        return {
          score: 100,
          summary: 'Este PR no contiene archivos de código para revisar (solo configuración, documentación o assets).',
          issues: [],
          strengths: ['PR enfocado en archivos no-código'],
          recommendations: [],
          estimatedEffort: '0 min'
        };
      }

      // 2. Build prompt
      const prompt = this.buildPrompt(prData);
      
      console.log(`📊 Prompt size: ${prompt.length} characters`);
      console.log('⏳ Sending request to Gemini...');

      // 3. Call Gemini API
      const startTime = Date.now();
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const responseText = response.text();
      const duration = ((Date.now() - startTime) / 1000).toFixed(2);
      
      console.log(`✅ Received response in ${duration}s`);
      console.log(`📝 Response length: ${responseText.length} characters`);

      // 4. Parse response
      const review = this.parseReview(responseText);
      
      console.log(`\n📊 Review Results:`);
      console.log(`   Score: ${review.score}/100`);
      console.log(`   Issues: ${review.issues.length}`);
      console.log(`   - Critical: ${review.issues.filter(i => i.severity === 'critical').length}`);
      console.log(`   - High: ${review.issues.filter(i => i.severity === 'high').length}`);
      console.log(`   - Medium: ${review.issues.filter(i => i.severity === 'medium').length}`);
      console.log(`   - Low: ${review.issues.filter(i => i.severity === 'low').length}`);
      console.log(`   - Info: ${review.issues.filter(i => i.severity === 'info').length}`);
      console.log(`   Strengths: ${review.strengths.length}`);
      console.log(`   Recommendations: ${review.recommendations.length}`);
      
      // 5. Generate inline comments for issues with file/line info
      const inlineComments = await this.generateInlineComments(review.issues, prData);
      review.inlineComments = inlineComments;
      
      return review;

    } catch (error) {
      console.error('❌ Error during review:', error.message);
      console.error(error.stack);
      
      // Return fallback review
      return {
        score: 50,
        summary: `Error al analizar el PR: ${error.message}. Por favor, revisa manualmente.`,
        issues: [{
          severity: 'info',
          type: 'bug',
          line: null,
          message: 'El análisis automático falló. Se requiere revisión manual.',
          suggestion: 'Verifica los logs del workflow para más detalles.',
          file: 'N/A'
        }],
        strengths: [],
        recommendations: ['Revisar manualmente el PR'],
        estimatedEffort: 'Manual'
      };
    }
  }

  /**
   * Parse Gemini response to extract JSON
   */
  parseReview(responseText) {
    try {
      // Remove markdown code blocks if present
      let cleanResponse = responseText.trim()
        .replace(/```json\n?/g, '')
        .replace(/```\n?/g, '')
        .trim();
      
      // Try to find JSON object in response
      const jsonMatch = cleanResponse.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON object found in response');
      }

      const parsed = JSON.parse(jsonMatch[0]);
      
      // Validate required fields
      if (typeof parsed.score !== 'number') {
        throw new Error('Invalid score in response');
      }
      if (!parsed.summary) {
        throw new Error('Missing summary in response');
      }
      if (!Array.isArray(parsed.issues)) {
        throw new Error('Issues must be an array');
      }

      return parsed;

    } catch (error) {
      console.error('❌ Error parsing Gemini response:', error.message);
      console.error('Raw response:', responseText.substring(0, 500));
      
      // Return default structure on parse error
      return {
        score: 50,
        summary: 'Error al parsear la respuesta del AI. Se requiere revisión manual.',
        issues: [],
        strengths: [],
        recommendations: ['Revisar el PR manualmente'],
        estimatedEffort: 'Manual'
      };
    }
  }

  /**
   * Generate inline comments from issues
   */
  async generateInlineComments(issues, prData) {
    console.log(`\n📍 Generating inline comments for ${issues.length} issues...`);
    
    const comments = [];
    
    for (const issue of issues) {
      try {
        // Extract file and line number from issue
        const fileMatch = issue.file || issue.location || '';
        const lineMatch = issue.line || this.extractLineNumber(issue.description);
        
        if (!fileMatch || !lineMatch) {
          console.log(`⚠️ Skipping issue without file/line: ${issue.description.substring(0, 50)}...`);
          continue;
        }

        // Calculate position in diff
        const position = await this.calculatePosition(fileMatch, lineMatch, prData);
        
        if (!position) {
          console.log(`⚠️ Could not find position for ${fileMatch}:${lineMatch}`);
          continue;
        }

        // Format comment body
        const body = this.formatInlineCommentBody(issue);
        
        comments.push({
          path: fileMatch,
          position: position,
          body: body
        });

        console.log(`✅ Comment created for ${fileMatch}:${lineMatch} (position ${position})`);
        
      } catch (error) {
        console.error(`❌ Error creating inline comment:`, error.message);
      }
    }

    console.log(`✅ Generated ${comments.length} inline comments`);
    return comments;
  }

  /**
   * Extract line number from issue description
   */
  extractLineNumber(description) {
    // Try to find patterns like "line 45" or "línea 45" or "L45"
    const patterns = [
      /line\s+(\d+)/i,
      /línea\s+(\d+)/i,
      /L(\d+)/,
      /:(\d+):/
    ];

    for (const pattern of patterns) {
      const match = description.match(pattern);
      if (match) {
        return parseInt(match[1]);
      }
    }

    return null;
  }

  /**
   * Calculate position in PR diff for a specific line
   */
  async calculatePosition(filename, lineNumber, prData) {
    try {
      // Get the file diff
      const file = prData.files.find(f => f.filename === filename);
      if (!file) {
        console.log(`❌ File not found in PR: ${filename}`);
        return null;
      }

      // Parse the patch to find the line position
      const patch = file.patch;
      if (!patch) {
        console.log(`❌ No patch available for ${filename}`);
        return null;
      }

      const lines = patch.split('\n');
      let currentLine = 0;
      let position = 0;

      for (const line of lines) {
        position++;
        
        // Skip diff headers
        if (line.startsWith('@@')) {
          // Extract the starting line number from @@ -a,b +c,d @@
          const match = line.match(/\+(\d+)/);
          if (match) {
            currentLine = parseInt(match[1]) - 1;
          }
          continue;
        }

        // Track line numbers (only for added/context lines)
        if (line.startsWith('+')) {
          currentLine++;
          if (currentLine === lineNumber) {
            return position;
          }
        } else if (line.startsWith(' ')) {
          // Context line
          currentLine++;
          if (currentLine === lineNumber) {
            return position;
          }
        }
        // Deleted lines (starting with -) don't increment currentLine
      }

      console.log(`❌ Line ${lineNumber} not found in diff for ${filename}`);
      return null;

    } catch (error) {
      console.error(`❌ Error calculating position:`, error.message);
      return null;
    }
  }

  /**
   * Format inline comment body with severity and suggestions
   */
  formatInlineCommentBody(issue) {
    const severityEmojis = {
      critical: '🔴',
      high: '🟠',
      medium: '🟡',
      low: '🔵',
      info: 'ℹ️'
    };

    const emoji = severityEmojis[issue.severity?.toLowerCase()] || '📌';
    
    let body = `${emoji} **${issue.severity?.toUpperCase() || 'ISSUE'}**: ${issue.description}\n\n`;
    
    if (issue.suggestion) {
      body += `💡 **Sugerencia**: ${issue.suggestion}\n\n`;
    }

    if (issue.impact) {
      body += `⚡ **Impacto**: ${issue.impact}\n\n`;
    }

    body += `---\n*AI Code Review powered by Gemini 2.5 Flash*`;
    
    return body;
  }

  /**
   * Save review result to file
   */
  saveResult(review, inlineComments = []) {
    const resultPath = 'review-result.json';
    const result = {
      ...review,
      inlineComments: inlineComments
    };
    
    fs.writeFileSync(
      resultPath,
      JSON.stringify(result, null, 2)
    );
    console.log(`💾 Review result saved to ${resultPath}`);
    console.log(`📊 Total inline comments: ${inlineComments.length}`);
  }
}

// Main execution
(async () => {
  console.log('🚀 GitHub PR AI Reviewer');
  console.log('━'.repeat(60));
  console.log(`📅 Started at: ${new Date().toISOString()}`);
  console.log('━'.repeat(60));
  
  try {
    const reviewer = new GitHubPRReviewer();
    const review = await reviewer.reviewPR();
    reviewer.saveResult(review, review.inlineComments || []);
    
    console.log('━'.repeat(60));
    console.log('✅ Review completed successfully!');
    console.log('━'.repeat(60));
    
    // Exit with code 0 for success
    process.exit(0);
    
  } catch (error) {
    console.error('━'.repeat(60));
    console.error('❌ Fatal error during review:');
    console.error(error.message);
    console.error(error.stack);
    console.error('━'.repeat(60));
    
    // Exit with error code
    process.exit(1);
  }
})();
