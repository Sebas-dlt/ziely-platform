# GitHub Actions Scripts

Este directorio contiene los scripts que ejecutan el sistema de AI Code Review automático.

## 📁 Archivos

- **`ai-review.js`** - Script principal que analiza PRs con Gemini 2.5 Flash
- **`package.json`** - Dependencias necesarias para el script
- **`.gitignore`** - Archivos a ignorar en git

## 🚀 Ejecución

Estos scripts son ejecutados automáticamente por GitHub Actions.
**No es necesario ejecutarlos manualmente.**

## 🧪 Testing Local (Opcional)

Si quieres probar el script localmente:

```bash
cd .github/scripts
npm install

# Set environment variables
export GEMINI_API_KEY="your_api_key"
export GITHUB_TOKEN="your_github_token"
export PR_NUMBER="123"
export GITHUB_REPOSITORY="owner/repo"

# Run
node ai-review.js
```

## 📦 Dependencias

- `@google/generative-ai` - Cliente de Gemini API
- `@octokit/rest` - Cliente de GitHub API

## 🔒 Seguridad

- ❌ **NO** hagas commit de API keys
- ❌ **NO** subas `review-result.json` al repo
- ✅ Usa GitHub Secrets para API keys
- ✅ Los tokens están en `.gitignore`

## 📚 Documentación

Ver: [`PR_REVIEW_GITHUB_ACTIONS.md`](../../PR_REVIEW_GITHUB_ACTIONS.md)
