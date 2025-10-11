# 📋 Semantic Release - Fase 3: Commitlint + Husky

**Fecha**: 11 de Octubre, 2025  
**Estado**: ✅ COMPLETADO  
**Objetivo**: Validar commits localmente antes de crearlos

---

## 🎯 Objetivo de la Fase 3

Implementar validación de commits en el lado del cliente para:
- ✅ Prevenir commits mal formateados antes de que se creen
- ✅ Proporcionar feedback inmediato al desarrollador
- ✅ Reducir commits rechazados en CI/CD
- ✅ Mejorar la calidad del historial de git

---

## 📦 Paquetes Instalados

### Commitlint

```bash
pnpm add -D @commitlint/cli @commitlint/config-conventional
```

**Versiones instaladas:**
- `@commitlint/cli`: ^20.1.0
- `@commitlint/config-conventional`: ^20.0.0

**Propósito:**
- Valida mensajes de commit contra el estándar de Conventional Commits
- Proporciona mensajes de error claros y útiles
- Configurable para reglas personalizadas

### Husky

```bash
pnpm add -D husky
npx husky init
```

**Versión instalada:**
- `husky`: ^9.1.7

**Propósito:**
- Gestiona git hooks de manera sencilla
- Permite ejecutar scripts antes de commits, push, etc.
- Se instala automáticamente con `pnpm install` gracias al script `prepare`

---

## 🔧 Configuración

### 1. Archivo `commitlint.config.js`

```javascript
export default {
  // Extiende la configuración de conventional commits
  extends: ['@commitlint/config-conventional'],
  
  // Reglas personalizadas
  rules: {
    // Tipos de commit permitidos
    'type-enum': [
      2,
      'always',
      [
        'feat',     // Nueva funcionalidad
        'fix',      // Corrección de bugs
        'docs',     // Solo documentación
        'style',    // Cambios de formato
        'refactor', // Refactorización
        'perf',     // Mejoras de rendimiento
        'test',     // Tests
        'build',    // Sistema de build
        'ci',       // CI/CD
        'chore',    // Mantenimiento
        'revert',   // Revertir commits
      ],
    ],
    
    // Longitud máxima del header
    'header-max-length': [2, 'always', 100],
    
    // Longitud mínima del subject
    'subject-min-length': [2, 'always', 3],
    
    // Scope en formato kebab-case
    'scope-case': [2, 'always', 'kebab-case'],
  },
  
  // Ignora merge commits y reverts automáticos
  ignores: [
    (commit) => commit.includes('Merge'),
    (commit) => commit.startsWith('Revert'),
  ],
  
  // URL de ayuda mostrada en errores
  helpUrl: 'https://github.com/Sebas-dlt/ziely-platform/blob/master/CONTRIBUTING.md',
};
```

### 2. Git Hook: `.husky/commit-msg`

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

# Valida el mensaje de commit con commitlint
npx --no -- commitlint --edit $1
```

Este hook se ejecuta automáticamente cada vez que haces un commit.

### 3. Script en `package.json`

```json
{
  "scripts": {
    "prepare": "husky"
  }
}
```

El script `prepare` se ejecuta automáticamente después de `pnpm install`, asegurando que los hooks de git estén configurados.

---

## ✅ Cómo Funciona

### Flujo de Validación

1. **Desarrollador intenta hacer commit:**
   ```bash
   git commit -m "mensaje del commit"
   ```

2. **Husky intercepta el commit** y ejecuta el hook `commit-msg`

3. **Commitlint valida el mensaje:**
   - ✅ **Válido**: El commit se crea normalmente
   - ❌ **Inválido**: El commit se rechaza con mensaje de error

4. **Si es inválido**, el desarrollador ve:
   ```
   ⧗   input: invalid commit message
   ✖   type must be one of [feat, fix, docs, ...]
   ✖   found 1 problems, 0 warnings
   
   See CONTRIBUTING.md for examples
   ```

---

## 🧪 Ejemplos de Uso

### ✅ Commits Válidos

```bash
git commit -m "feat: add user authentication"
git commit -m "fix: resolve memory leak in chat service"
git commit -m "docs: update API documentation"
git commit -m "feat(auth): implement OAuth2 login"
git commit -m "fix(ui): correct button alignment on mobile"
git commit -m "perf: optimize database queries"
```

### ❌ Commits Inválidos (Rechazados)

```bash
# Tipo inválido
git commit -m "added new feature"
# ✖ subject may not be empty
# ✖ type may not be empty

# Sin descripción
git commit -m "feat:"
# ✖ subject may not be empty

# Descripción muy corta
git commit -m "feat: ok"
# ✖ subject must be at least 3 characters

# Tipo no permitido
git commit -m "update: change config"
# ✖ type must be one of [feat, fix, docs, ...]

# Header muy largo
git commit -m "feat: this is a very long commit message that exceeds the maximum allowed length of 100 characters which will cause validation to fail"
# ✖ header must not be longer than 100 characters
```

### 🔧 Commits Especiales (Ignorados)

```bash
# Merge commits - permitidos sin validación
git merge feature-branch
# Mensaje: "Merge branch 'feature-branch'"

# Revert commits - permitidos sin validación
git revert HEAD
# Mensaje: "Revert 'feat: add user auth'"
```

---

## 🎯 Beneficios

### Para Desarrolladores

- ✅ **Feedback inmediato**: Errores detectados antes de push
- ✅ **Guía incorporada**: Mensajes de error explican qué está mal
- ✅ **Sin sorpresas en CI**: Los commits ya están validados localmente
- ✅ **Aprendizaje**: Mejora el conocimiento de Conventional Commits

### Para el Proyecto

- ✅ **Historial limpio**: Todos los commits siguen el mismo formato
- ✅ **Releases automáticas**: Semantic release funciona sin problemas
- ✅ **CHANGELOG preciso**: Generación automática más confiable
- ✅ **Menos trabajo en revisión**: Los PRs ya tienen commits bien formateados

---

## 🔧 Comandos Útiles

### Probar Commitlint Manualmente

```bash
# Probar un mensaje específico
echo "feat: add login" | npx commitlint

# Validar el último commit
npx commitlint --from HEAD~1 --to HEAD

# Validar todos los commits en una rama
npx commitlint --from main --to HEAD
```

### Deshabilitar Temporalmente (NO RECOMENDADO)

```bash
# Saltarse commitlint para un commit específico
git commit -m "mensaje" --no-verify

# Deshabilitar husky temporalmente
HUSKY=0 git commit -m "mensaje"
```

⚠️ **Advertencia**: Solo usar en casos excepcionales. Los commits mal formateados pueden romper el flujo de releases.

### Reinstalar Hooks

```bash
# Si los hooks no funcionan
pnpm run prepare

# O manualmente
npx husky install
```

---

## 🐛 Troubleshooting

### Problema: Hook no se ejecuta

**Síntomas**: Los commits se crean sin validación

**Soluciones**:
1. Verificar que `.husky/commit-msg` existe y es ejecutable
2. Ejecutar `pnpm run prepare`
3. Verificar que Git hooks están habilitados: `git config core.hooksPath`

```bash
# Verificar hooks
ls -la .husky/

# Reinstalar
pnpm run prepare
```

### Problema: Error "commitlint: command not found"

**Síntomas**: El hook falla al ejecutar commitlint

**Soluciones**:
1. Verificar que commitlint está instalado: `npx commitlint --version`
2. Reinstalar dependencias: `pnpm install`

```bash
# Verificar instalación
npx commitlint --version

# Reinstalar si es necesario
pnpm install
```

### Problema: Commits válidos son rechazados

**Síntomas**: Mensajes que deberían ser válidos son rechazados

**Soluciones**:
1. Revisar `commitlint.config.js`
2. Probar el mensaje manualmente: `echo "mensaje" | npx commitlint`
3. Verificar la documentación de tipos permitidos

```bash
# Probar manualmente
echo "feat: mi mensaje" | npx commitlint --verbose

# Ver configuración actual
cat commitlint.config.js
```

---

## 📊 Integración con Workflow Existente

### Fase 1: Semantic Release (Base)
- ✅ Configuración de `.releaserc.json`
- ✅ Instalación de plugins
- ✅ CHANGELOG automático

### Fase 2: GitHub Actions
- ✅ Workflow de releases automáticas
- ✅ Validación de PRs en CI
- ✅ Comentarios automáticos

### Fase 3: Commitlint + Husky (Actual)
- ✅ Validación local pre-commit
- ✅ Feedback inmediato
- ✅ Prevención de errores

### Flujo Completo

```
Developer escribe código
       ↓
git add .
       ↓
git commit -m "feat: nueva función"
       ↓
[HOOK] Husky ejecuta commit-msg
       ↓
[VALIDACIÓN] Commitlint valida el mensaje
       ↓
   ✅ Válido?
       ↓
Commit creado localmente
       ↓
git push origin feature-branch
       ↓
[CI] GitHub Actions valida commits
       ↓
Pull Request creado
       ↓
Merge a master
       ↓
[CI] Semantic Release analiza commits
       ↓
Release automático creado
       ↓
CHANGELOG actualizado
```

---

## 🚀 Próximos Pasos Opcionales

### 1. Commitizen (CLI Interactivo)

Agregar un asistente interactivo para crear commits:

```bash
pnpm add -D commitizen cz-conventional-changelog

# Usar con:
npx cz
# o
git cz
```

### 2. Validate Branch Names

Validar que los nombres de ramas sigan un formato:

```bash
# .husky/pre-push
branch=$(git rev-parse --abbrev-ref HEAD)
if ! echo "$branch" | grep -qE "^(feat|fix|docs|chore|refactor|test)/"; then
  echo "❌ Branch name must start with feat/, fix/, docs/, etc."
  exit 1
fi
```

### 3. Pre-commit Linting

Agregar validación de código antes de commits:

```bash
# .husky/pre-commit
pnpm run lint
```

---

## 📝 Resumen

### Instalado
- ✅ `@commitlint/cli` v20.1.0
- ✅ `@commitlint/config-conventional` v20.0.0
- ✅ `husky` v9.1.7

### Configurado
- ✅ `commitlint.config.js` con reglas personalizadas
- ✅ `.husky/commit-msg` hook para validación
- ✅ `prepare` script en package.json

### Resultado
- ✅ Commits validados localmente antes de crearse
- ✅ Feedback inmediato al desarrollador
- ✅ Historial de git consistente
- ✅ Flujo de releases más confiable

---

## 🔗 Referencias

- [Commitlint Documentation](https://commitlint.js.org/)
- [Husky Documentation](https://typicode.github.io/husky/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Release](https://semantic-release.gitbook.io/)
- [CONTRIBUTING.md](../CONTRIBUTING.md)

---

**Fase 3 Completada** ✅

El sistema ahora valida commits en tres niveles:
1. **Local** (Husky + Commitlint) - Antes de crear el commit
2. **PR** (GitHub Actions) - Al abrir Pull Request
3. **Release** (Semantic Release) - Al hacer merge a master
