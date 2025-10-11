# 📝 Conventional Commits - Guía de Uso

Esta guía explica cómo escribir mensajes de commit siguiendo las convenciones de [Conventional Commits](https://www.conventionalcommits.org/).

## 🎯 Formato Básico

```
<type>(<scope>): <subject>

<body>

<footer>
```

## 📋 Tipos de Commit

### Cambios de Versión

| Tipo | Descripción | Versión | Emoji |
|------|-------------|---------|-------|
| `feat` | Nueva funcionalidad | **MINOR** (1.0.0 → 1.1.0) | 🚀 |
| `fix` | Corrección de bug | **PATCH** (1.0.0 → 1.0.1) | 🐛 |
| `perf` | Mejora de rendimiento | **PATCH** | ⚡ |
| `BREAKING CHANGE` | Cambio incompatible | **MAJOR** (1.0.0 → 2.0.0) | 💥 |

### Sin Cambio de Versión

| Tipo | Descripción | Emoji |
|------|-------------|-------|
| `docs` | Documentación | 📝 |
| `style` | Formato de código | 💄 |
| `refactor` | Refactorización | ♻️ |
| `test` | Tests | ✅ |
| `build` | Sistema de build | 📦 |
| `ci` | Integración continua | 👷 |
| `chore` | Tareas de mantenimiento | 🔧 |
| `revert` | Revertir cambios | ⏪ |

## ✍️ Ejemplos

### Nueva Funcionalidad (feat)

```bash
# Simple
git commit -m "feat: add user authentication"

# Con scope
git commit -m "feat(auth): add JWT token validation"

# Completo
git commit -m "feat(pr-review): add AI chat interface

- Implement real-time chat with Gemini
- Add suggested questions feature
- Include export to Markdown functionality
- Integrate with existing review system"
```

### Corrección de Bug (fix)

```bash
# Simple
git commit -m "fix: resolve memory leak in chat component"

# Con scope y descripción
git commit -m "fix(chat): prevent duplicate message rendering

The chat was rendering duplicate messages when scrolling.
This fix ensures unique message IDs are used."
```

### Breaking Change (MAJOR)

```bash
git commit -m "feat(api)!: redesign authentication system

BREAKING CHANGE: The authentication API has been completely redesigned.
All existing tokens will be invalidated and users must re-authenticate.

Migration guide:
1. Update client to use new /auth/v2 endpoint
2. Replace old token format with new JWT tokens
3. Update refresh token logic"
```

### Mejora de Rendimiento (perf)

```bash
git commit -m "perf(review): optimize code analysis algorithm

Reduced analysis time by 60% through:
- Implementing parallel processing
- Caching frequently accessed data
- Optimizing regex patterns"
```

### Refactorización (refactor)

```bash
git commit -m "refactor(components): extract reusable UI components

- Create shared Button component
- Extract Modal logic to hook
- Centralize theme configuration"
```

### Documentación (docs)

```bash
git commit -m "docs: add API documentation for PR review endpoints"

git commit -m "docs(readme): update installation instructions"
```

### Tests (test)

```bash
git commit -m "test(chat): add unit tests for message handling"

git commit -m "test: increase coverage to 80%"
```

### CI/CD (ci)

```bash
git commit -m "ci: add semantic-release workflow"

git commit -m "ci(github): update deployment pipeline"
```

### Build (build)

```bash
git commit -m "build: upgrade vite to v5.0"

git commit -m "build(deps): update dependencies"
```

### Chore (chore)

```bash
git commit -m "chore: update .gitignore"

git commit -m "chore(release): 1.2.0 [skip ci]"
```

## 🎨 Scopes Recomendados

Para este proyecto, usa estos scopes:

```
- auth          → Autenticación
- pr-review     → Sistema de PR Review
- chat          → Chat con IA
- ui            → Componentes UI
- api           → APIs y servicios
- docs          → Documentación
- tests         → Tests
- ci            → CI/CD
- build         → Build system
- deps          → Dependencies
- config        → Configuración
```

## 🚫 Malas Prácticas

❌ **NO HACER:**

```bash
git commit -m "fix stuff"
git commit -m "wip"
git commit -m "updates"
git commit -m "fixed bug"
git commit -m "changes"
```

✅ **HACER:**

```bash
git commit -m "fix(auth): resolve token expiration issue"
git commit -m "feat(chat): add message export feature"
git commit -m "docs: update PR review documentation"
git commit -m "refactor(ui): extract Button component"
```

## 📐 Reglas de Escritura

1. **Type**: minúsculas, requerido
2. **Scope**: minúsculas, opcional pero recomendado
3. **Subject**: 
   - Presente imperativo: "add" no "added" o "adds"
   - Sin punto final
   - Máximo 72 caracteres
   - Primera letra minúscula

4. **Body**: 
   - Separado del subject por línea en blanco
   - Explica QUÉ y POR QUÉ, no CÓMO
   - Máximo 100 caracteres por línea

5. **Footer**:
   - Breaking changes
   - Issues cerrados
   - Referencias

## 🔄 Flujo de Trabajo

```bash
# 1. Hacer cambios
git add .

# 2. Commit con mensaje convencional
git commit -m "feat(chat): add real-time notifications"

# 3. Push
git push origin master

# 4. Semantic Release se ejecuta automáticamente
# - Analiza commits
# - Genera versión
# - Actualiza CHANGELOG
# - Crea GitHub Release
```

## 🎯 Beneficios

✅ **Versionado automático** basado en tipos de commits
✅ **CHANGELOG generado** automáticamente
✅ **GitHub Releases** creados automáticamente
✅ **Historial claro** y estructurado
✅ **Mejor colaboración** entre desarrolladores
✅ **Búsqueda fácil** de cambios específicos

## 📚 Referencias

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)
- [Keep a Changelog](https://keepachangelog.com/)
- [Semantic Release](https://semantic-release.gitbook.io/)

---

**Recuerda:** Buenos commits = Mejor código = Equipo feliz 😊
