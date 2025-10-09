# 🐛 Troubleshooting - AI Code Review

## Cómo Debuggear Errores

### Paso 1: Abre la Consola del Navegador

1. Presiona **F12** en tu navegador
2. Ve a la pestaña **Console**
3. Haz click en "AI Review"
4. Observa los logs que aparecen

---

## 🔍 Interpretando los Logs

### ✅ Logs Correctos (Todo Funciona):

```
🔧 Inicializando AICodeReviewer...
📝 VITE_GEMINI_API_KEY presente: true
✅ API Key detectada (primeros 10 chars): AIzaSyBxoi...
✅ AICodeReviewer inicializado correctamente
🏗️ Inicializando PocReviewService...
✅ PocReviewService inicializado con Gemini
🔍 Iniciando revisión de PoC submission: poc_001
✅ Revisor disponible, procediendo...
📁 Filtrando archivos relevantes...
📊 Archivos después de filtrar: 2
📝 Archivos preparados para revisión: ['src/App.tsx', 'src/components/ProductList.tsx']
⏳ Ejecutando revisión con Gemini...
🔍 Iniciando revisión con Gemini...
📁 Archivos a revisar: 2
⏳ Enviando solicitud a Gemini API...
✅ Respuesta recibida de Gemini
📄 Texto de respuesta (longitud): 1234 caracteres
✅ Review parseado exitosamente. Score: 85
✅ Revisión completada. Score: 85
📊 Tokens estimados: 2500
✅ PocReviewResult creado: { score: 85, passedThreshold: true, ... }
```

---

## ❌ Errores Comunes y Soluciones

### Error 1: "VITE_GEMINI_API_KEY no está configurada"

**Log que verás:**
```
🔧 Inicializando AICodeReviewer...
📝 VITE_GEMINI_API_KEY presente: false
❌ VITE_GEMINI_API_KEY no está configurada en .env
```

**Solución:**
1. Abre el archivo `.env` en la raíz del proyecto
2. Verifica que tenga esta línea:
   ```env
   VITE_GEMINI_API_KEY=AIzaSyBxoix1fJqglYOmXrPm1axt7xfwbbXJek4
   ```
3. **IMPORTANTE**: Reinicia el servidor (`Ctrl+C` y luego `npm run dev`)
4. Recarga la página en el navegador

---

### Error 2: "API Key de Gemini inválida"

**Log que verás:**
```
✅ API Key detectada (primeros 10 chars): AIzaSy1234...
⏳ Enviando solicitud a Gemini API...
❌ Error en Gemini API: API_KEY_INVALID
```

**Posibles causas:**
- La API key es incorrecta o fue revocada
- La API key no tiene acceso a Gemini 1.5 Pro

**Solución:**
1. Ve a https://makersuite.google.com/app/apikey
2. Verifica que tu API key existe y está activa
3. Si fue eliminada, crea una nueva
4. Actualiza `.env` con la nueva key
5. Reinicia el servidor

---

### Error 3: "Cuota de Gemini excedida"

**Log que verás:**
```
⏳ Enviando solicitud a Gemini API...
❌ Error en Gemini API: quota exceeded
```

**Solución (Tier Gratuito):**
- Espera 24 horas para que se resetee
- El tier gratuito permite ~50 requests por día
- Si necesitas más, configura billing en Google Cloud

**Solución (Tier Pago):**
- Verifica que tienes créditos en tu cuenta
- Revisa https://console.cloud.google.com/billing

---

### Error 4: "Permiso denegado"

**Log que verás:**
```
❌ Error en Gemini API: PERMISSION_DENIED
```

**Solución:**
1. Verifica que la API key tenga permisos para Generative AI
2. En Google Cloud Console, habilita la "Generative Language API"
3. Regenera la API key si es necesario

---

### Error 5: "No hay archivos válidos para revisar"

**Log que verás:**
```
📁 Filtrando archivos relevantes...
📊 Archivos después de filtrar: 0
❌ No hay archivos válidos para revisar
```

**Causa:**
Los archivos mock están vacíos o fueron filtrados

**Solución:**
Este es un problema del código mock. Verifica que los archivos en `handleReviewWithAI` tengan contenido:

```typescript
files: [
  {
    path: 'src/App.tsx',
    content: '// código aquí debe tener contenido real',
    size: 450  // debe ser > 0
  }
]
```

---

### Error 6: "Cannot find name 'useState'"

**Log que verás:**
```javascript
SyntaxError: Cannot find name 'useState'
```

**Causa:**
El código mock de ejemplo tiene un error de sintaxis

**Solución:**
Ya está corregido en la última versión. Si persiste, actualiza el mock data en `PocSubmissions.tsx`

---

### Error 7: "Network error" o timeout

**Log que verás:**
```
⏳ Enviando solicitud a Gemini API...
❌ Error en Gemini API: Network error
```

**Causas posibles:**
- Sin conexión a Internet
- Firewall bloqueando Google APIs
- Gemini API temporalmente caída

**Solución:**
1. Verifica tu conexión a Internet
2. Intenta acceder a https://generativelanguage.googleapis.com
3. Desactiva VPN/proxy si los usas
4. Espera unos minutos y vuelve a intentar

---

### Error 8: "JSON parsing failed"

**Log que verás:**
```
✅ Respuesta recibida de Gemini
📄 Texto de respuesta (longitud): 500 caracteres
📄 Primeros 200 chars: Error: Something went wrong...
❌ No se encontró JSON en la respuesta de Gemini
```

**Causa:**
Gemini retornó un error en vez de JSON

**Solución:**
- Revisa el log completo para ver qué error retornó Gemini
- Puede ser rate limit, quota, o error temporal
- El sistema usa fallback automático con score 50

---

## 🔧 Herramientas de Debug

### Ver el Prompt Enviado a Gemini:

Agrega este código temporalmente en `AICodeReviewer.ts`:

```typescript
async reviewCode(files: CodeFile[], context?: string): Promise<CodeReview> {
  const prompt = this.buildReviewPrompt(files, context);
  
  // DEBUG: Ver el prompt completo
  console.log('🔍 PROMPT COMPLETO:');
  console.log(prompt);
  console.log('🔍 FIN DEL PROMPT');
  
  // ...resto del código
}
```

### Ver la Respuesta Completa de Gemini:

```typescript
const responseText = response.text();
console.log('📄 RESPUESTA COMPLETA DE GEMINI:');
console.log(responseText);
console.log('📄 FIN DE RESPUESTA');
```

---

## ✅ Checklist de Verificación

Antes de reportar un bug, verifica:

- [ ] `.env` existe y tiene `VITE_GEMINI_API_KEY`
- [ ] Reiniciaste el servidor después de agregar la key
- [ ] La API key es válida (comienza con `AIzaSy`)
- [ ] Tienes conexión a Internet
- [ ] La consola del navegador está abierta (F12)
- [ ] Copiaste TODO el log de error
- [ ] Probaste esperar 1 minuto y volver a intentar

---

## 📞 Soporte

Si el error persiste después de estas soluciones:

1. **Copia TODO el log de la consola** (desde el inicio hasta el error)
2. **Toma screenshot** del error en la UI
3. **Comparte**:
   - El mensaje de error completo
   - Los logs de la consola
   - Tu archivo `.env` (SIN la API key, solo mostrar si existe)
   - Qué pasos seguiste

---

## 💡 Tips Adicionales

### Reiniciar Correctamente:

```powershell
# En la terminal donde corre el servidor:
Ctrl+C  # Detener el servidor

# Limpiar cache si es necesario
npm run build

# Reiniciar
npm run dev
```

### Verificar Variables de Entorno en Runtime:

Abre la consola del navegador y escribe:

```javascript
console.log('API Key presente:', !!import.meta.env.VITE_GEMINI_API_KEY);
console.log('Primeros 10 chars:', import.meta.env.VITE_GEMINI_API_KEY?.substring(0, 10));
```

Si retorna `undefined`, el `.env` no está siendo leído.

---

## 🎯 Casos de Éxito

### "Funcionó después de reiniciar"

**Problema:** API key agregada pero no detectada  
**Solución:** Reiniciar servidor  
**Lección:** Vite solo lee `.env` al iniciar

### "Funcionó con una nueva API key"

**Problema:** API key antigua revocada  
**Solución:** Generar nueva key en Google AI Studio  
**Lección:** Keys pueden expirar o ser revocadas

### "Funcionó después de esperar"

**Problema:** Rate limit temporal  
**Solución:** Esperar 1 hora  
**Lección:** Tier gratuito tiene límites por hora

---

**¿Sigue sin funcionar?** Comparte los logs completos y te ayudo a diagnosticar. 🚀
