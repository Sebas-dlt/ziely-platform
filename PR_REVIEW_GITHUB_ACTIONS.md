# 🤖 GitHub PR Review Automático con Gemini 2.5 Flash

Guía completa para configurar revisiones automáticas de Pull Requests usando GitHub Actions y Google Gemini AI.

---

## 🎯 ¿Qué hace este sistema?

Cada vez que creas o actualizas un Pull Request, **GitHub Actions ejecuta automáticamente**:

1. ✅ Detecta archivos de código modificados
2. ✅ Analiza los cambios con Gemini 2.5 Flash
3. ✅ Publica un comentario detallado en el PR
4. ✅ Asigna un score de 0-100
5. ✅ Identifica bugs, vulnerabilidades y code smells
6. ✅ Sugiere mejoras específicas
7. ✅ **Bloquea el merge** si hay issues críticos

---

## 📦 ¿Qué está incluido?

### Archivos del sistema:

```
.github/
├── workflows/
│   └── ai-code-review.yml    # GitHub Actions workflow
└── scripts/
    ├── ai-review.js          # Script de revisión con Gemini
    └── package.json          # Dependencias (@google/generative-ai, @octokit/rest)
```

---

## 🚀 Setup Rápido (5 minutos)

### **Paso 1: Obtener API Key de Gemini** (1 min)

1. Ve a: **https://aistudio.google.com/app/apikey**
2. Haz clic en **"Create API key in new project"**
3. Copia la API key generada (empieza con `AIza...`)

---

### **Paso 2: Agregar Secret a GitHub** (2 min)

1. Ve a tu repositorio en GitHub
2. Click en **Settings** (⚙️)
3. En el menú izquierdo: **Secrets and variables** → **Actions**
4. Click **"New repository secret"**
5. **Name:** `GEMINI_API_KEY`
6. **Secret:** Pega tu API key de Gemini
7. Click **"Add secret"** ✅

![Add GitHub Secret](https://docs.github.com/assets/cb-45848/mw-1440/images/help/settings/actions-secrets-add-secret.webp)

---

### **Paso 3: Activar GitHub Actions** (1 min)

1. Ve a la pestaña **Actions** de tu repo
2. Si está deshabilitado, click **"I understand my workflows, go ahead and enable them"**
3. ✅ Listo! El workflow se activará automáticamente

---

### **Paso 4: Probar con un PR de prueba** (1 min)

```bash
# Crea una rama de prueba
git checkout -b test/ai-review

# Modifica cualquier archivo .ts o .js
echo "// Test AI review" >> src/App.tsx

# Commit y push
git add .
git commit -m "test: AI code review"
git push origin test/ai-review
```

Luego:
1. Ve a GitHub y crea un Pull Request
2. **¡Espera 1-2 minutos!** ⏳
3. Verás un comentario del bot con el review 🤖

---

## 📊 Ejemplo de Comentario de Review

Cuando crees un PR, verás algo así:

```markdown
## 🤖 AI Code Review (Gemini 2.5 Flash)

🟡 Score: 78/100

### 📊 Summary
El PR introduce mejoras en autenticación con buen manejo de errores.
Se detectaron issues de seguridad que deben corregirse antes del merge.

### 🐛 Issues Found (3)

#### 🔴 CRITICAL (1)
- **`src/auth/login.ts`** (line 45)
  - **Type:** security
  - **Issue:** Contraseña se logea en consola en producción
  - **💡 Suggestion:** Remover console.log o usar sanitización

#### 🟠 HIGH (1)
- **`src/api/users.ts`** (line 112)
  - **Type:** bug
  - **Issue:** Falta validación de input puede causar SQL injection
  - **💡 Suggestion:** Usar prepared statements o ORM

#### 🟡 MEDIUM (1)
- **`src/utils/validator.ts`** (line 23)
  - **Type:** best-practice
  - **Issue:** Regex de email no maneja casos edge
  - **💡 Suggestion:** Usar librería validator.js

### ✨ Strengths
- Excelente uso de TypeScript con tipos bien definidos
- Manejo de errores robusto con try-catch
- Tests unitarios incluidos
- Código bien documentado con JSDoc

### 💡 Recommendations
- Implementar rate limiting en endpoints de auth
- Agregar tests para edge cases
- Considerar usar React Hook Form
- Extraer constantes mágicas a config

---
⏱️ *Estimated effort: 2-3 hours* | 🔋 *Powered by Gemini 2.5 Flash*
```

---

## ⚙️ Configuración del Workflow

### Cuándo se ejecuta:

El workflow se dispara automáticamente en:
- ✅ PR nuevo (`opened`)
- ✅ Nuevos commits en PR existente (`synchronize`)
- ✅ PR reabierto (`reopened`)

### Branches monitoreados:

Por defecto, revisa PRs hacia:
- `main`
- `master`
- `develop`

**Para agregar más branches**, edita `.github/workflows/ai-code-review.yml`:

```yaml
on:
  pull_request:
    branches:
      - main
      - master
      - develop
      - staging  # <-- Agrega aquí
```

---

## 🎯 Qué archivos revisa

### ✅ Lenguajes soportados:

- JavaScript/TypeScript (`.js`, `.jsx`, `.ts`, `.tsx`)
- Python (`.py`)
- Java (`.java`)
- Go (`.go`)
- Rust (`.rs`)
- C/C++ (`.c`, `.cpp`, `.h`, `.hpp`)
- C# (`.cs`)
- PHP (`.php`)
- Ruby (`.rb`)
- Swift (`.swift`)
- Kotlin (`.kt`, `.kts`)
- Scala (`.scala`)
- SQL (`.sql`)
- Shell (`.sh`, `.bash`)

### ❌ Archivos ignorados:

- Archivos de configuración (`.json`, `.yaml`, `.toml`)
- Documentación (`.md`, `.txt`)
- Assets (`.png`, `.jpg`, `.svg`)
- Archivos eliminados
- Binarios

---

## 🔒 Bloqueo de Merge por Issues Críticos

Si el AI detecta **issues CRITICAL**, el workflow **falla** y bloquea el merge.

### Ejemplo de workflow fallido:

```
❌ Critical issues found!
Issues:
  - [src/auth/login.ts] Password logged in production
  - [src/api/payment.ts] Unvalidated user input in query

⚠️  PR should not be merged until critical issues are resolved.
```

Para **desbloquear el merge**:
1. Corrige los issues críticos
2. Haz commit y push
3. El AI review se ejecutará de nuevo automáticamente
4. Si no hay issues críticos, el check pasará ✅

---

## 💰 Costos y Límites

### Google Gemini API - Free Tier:

| Métrica | Límite FREE |
|---------|-------------|
| **Requests por minuto** | 15 RPM |
| **Tokens por día** | 1,000,000 |
| **Tokens por minuto** | 32,000 |
| **Precio** | **$0 USD** |

### Consumo estimado por PR:

- **PR pequeño** (1-3 archivos): ~2,000 tokens → **GRATIS**
- **PR mediano** (4-10 archivos): ~8,000 tokens → **GRATIS**
- **PR grande** (10+ archivos): ~20,000 tokens → **GRATIS**

**Conclusión:** Con el free tier puedes revisar **~50 PRs por día** sin costo.

---

## 🔧 Troubleshooting

### ❌ Error: "GEMINI_API_KEY not found"

**Solución:**
1. Verifica que agregaste el secret en GitHub Settings → Secrets
2. El nombre debe ser exactamente: `GEMINI_API_KEY`
3. Reintenta el workflow

---

### ❌ Error: "API_KEY_INVALID"

**Solución:**
1. Tu API key expiró o es inválida
2. Genera una nueva en: https://aistudio.google.com/app/apikey
3. Actualiza el secret en GitHub

---

### ❌ Error: "404 - Model not found"

**Solución:**
1. Tu API key no tiene habilitada la Generative Language API
2. Genera una nueva key usando "Create API key in new project"
3. Esto habilitará automáticamente la API

---

### ⚠️ El workflow no se ejecuta

**Solución:**
1. Verifica que GitHub Actions esté habilitado en Settings
2. Asegúrate de que el PR apunte a `main`, `master`, o `develop`
3. Revisa que haya archivos de código modificados (no solo .md o .json)

---

### 🐌 El review es muy lento

**Causas:**
- PR muy grande (20+ archivos)
- API de Gemini saturada

**Soluciones:**
- Divide PRs grandes en PRs más pequeños
- El review normalmente toma 30-60 segundos

---

## 🎨 Personalización Avanzada

### Cambiar modelo de Gemini:

Edita `.github/scripts/ai-review.js`:

```javascript
this.model = this.genAI.getGenerativeModel({ 
  model: 'models/gemini-2.5-flash',  // ← Modelo actual
  // Opciones: 
  // - models/gemini-2.5-flash (recomendado, rápido)
  // - models/gemini-2.5-pro (más inteligente, más lento)
  // - models/gemini-2.0-flash (alternativa)
});
```

---

### Ajustar temperatura del modelo:

```javascript
generationConfig: {
  temperature: 0.2,  // 0 = determinístico, 1 = creativo
  topK: 40,
  topP: 0.95,
}
```

---

### Customizar criterios de severidad:

Edita el prompt en `.github/scripts/ai-review.js`:

```javascript
**CRITERIOS DE SEVERIDAD:**
- critical: Bugs graves, vulnerabilidades SQL/XSS, breaking changes
- high: Bugs importantes, problemas de performance significativos
- medium: Code smells, violaciones de best practices
- low: Sugerencias de estilo, mejoras menores
- info: Comentarios informativos, sugerencias opcionales
```

---

## 📈 Métricas y Analytics

### Ver resultados de reviews:

1. Ve a la pestaña **Actions** de tu repo
2. Click en cualquier workflow **"AI Code Review"**
3. Expande el step **"Run AI Code Review"** para ver logs detallados

### Descargar resultados JSON:

Cada review genera un archivo `review-result.json` que puedes descargar:

1. Ve al workflow completado
2. Scroll hasta **Artifacts**
3. Download **ai-review-results**
4. Descomprime y analiza el JSON

---

## 🚀 Mejoras Futuras

### En desarrollo:

- [ ] Inline comments en líneas específicas del código
- [ ] Auto-fix suggestions como commits
- [ ] Integración con ESLint/Prettier
- [ ] Dashboard de métricas de código
- [ ] Comparación entre PRs
- [ ] Review de commits individuales

---

## 💡 Best Practices

### ✅ DO:

- Usa PRs pequeños (1-5 archivos) para reviews más rápidos
- Lee el feedback del AI y aplica sugerencias
- Usa el AI como primer filtro, luego revisa manualmente
- Configura branch protection rules basados en el check

### ❌ DON'T:

- No ignores issues CRITICAL (bloquean merge por seguridad)
- No hagas PRs gigantes (20+ archivos) - el AI tarda más
- No uses el AI como única revisión - combina con human review
- No modifiques archivos no relacionados en un PR

---

## 🤝 Contribuir

¿Encontraste un bug o tienes una sugerencia?

1. Crea un issue en GitHub
2. Describe el problema/mejora
3. Si es un bug, incluye:
   - Logs del workflow
   - Ejemplo de PR que falló
   - Mensaje de error completo

---

## 📞 Soporte

**Documentación:**
- [Gemini API Docs](https://ai.google.dev/docs)
- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Octokit REST API](https://octokit.github.io/rest.js)

**¿Preguntas?** Abre un issue en el repositorio.

---

## 📝 Changelog

### v1.0.0 (2025-01-09)
- ✅ Initial release
- ✅ Gemini 2.5 Flash integration
- ✅ Automatic PR comments
- ✅ Critical issue blocking
- ✅ Multi-language support (15+ languages)
- ✅ Detailed issue categorization
- ✅ Score system (0-100)

---

**¡Listo!** 🎉 Tu sistema de PR review automático está configurado.

Cada PR ahora será revisado por Gemini 2.5 Flash en segundos. 🚀
