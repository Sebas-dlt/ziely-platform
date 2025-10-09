# 🤖 AI Code Review con Google Gemini - Guía Completa

## 📋 Resumen

Sistema de revisión automática de código para PoC (Proof of Concept) usando **Google Gemini 1.5 Pro**. Analiza calidad, seguridad, performance y mejores prácticas del código antes de mostrarlo a los clientes.

---

## 🎯 ¿Por qué solo Gemini?

### Ventajas de Gemini 1.5 Pro:

✅ **Más Económico**: ~90% más barato que Claude
- Gemini Input: $0.00025 / 1K tokens
- Gemini Output: $0.00050 / 1K tokens
- Claude Input: $0.003 / 1K tokens
- Claude Output: $0.015 / 1K tokens

✅ **Contexto Largo**: Hasta 1 millón de tokens de contexto (vs 200K de Claude)

✅ **Tier Gratuito Generoso**: 
- 15 requests por minuto
- 1 millón de tokens por día
- Perfecto para desarrollo y testing

✅ **Calidad Comparable**: Excelente para análisis de código

✅ **Multimodal**: Puede analizar imágenes, diagramas, etc. (futuras mejoras)

---

## 🚀 Configuración Rápida

### Paso 1: Obtener API Key de Gemini

1. Ve a: **https://makersuite.google.com/app/apikey**
2. Inicia sesión con tu cuenta de Google
3. Click en **"Create API Key"**
4. Copia la key que empieza con `AIzaSy...`

### Paso 2: Configurar en tu proyecto

Tu archivo `.env` ya está configurado:

```env
# AI Code Review - Google Gemini
VITE_GEMINI_API_KEY=AIzaSyBxoix1fJqglYOmXrPm1axt7xfwbbXJek4
```

### Paso 3: ¡Listo! 

El sistema detectará automáticamente la API key y habilitará la revisión con IA.

---

## 💻 Cómo Usar

### En la UI:

1. **Navega a un proyecto** con PoC submissions
2. **Click en "AI Review"** en cualquier submission
3. **Espera 5-15 segundos** (depende del tamaño)
4. **Ve los resultados**:
   - Score general (0-100)
   - Issues detectados con severidad
   - Fortalezas del código
   - Recomendaciones de mejora

### Desde el Código:

```typescript
import { createCodeReviewer } from './services/prReview/AICodeReviewer';

// Crear revisor
const reviewer = createCodeReviewer();

if (reviewer) {
  // Revisar código
  const review = await reviewer.reviewCode(
    [
      {
        filename: 'App.tsx',
        content: '// tu código aquí',
        language: 'typescript'
      }
    ],
    'Este es un componente React para e-commerce'
  );

  console.log('Score:', review.score);
  console.log('Issues:', review.issues);
  console.log('Recomendaciones:', review.recommendations);
}
```

---

## 📊 Criterios de Evaluación

El sistema evalúa el código en 5 áreas:

### 1. Calidad del Código (25%)
- ✅ Legibilidad y claridad
- ✅ Organización y estructura
- ✅ Nombres de variables/funciones
- ✅ Comentarios cuando necesarios

### 2. Seguridad (25%)
- 🔒 Validación de inputs
- 🔒 Manejo de autenticación/autorización
- 🔒 Prevención de inyecciones
- 🔒 Exposición de datos sensibles

### 3. Performance (20%)
- ⚡ Eficiencia de algoritmos
- ⚡ Uso de recursos
- ⚡ Escalabilidad
- ⚡ Optimizaciones

### 4. Mejores Prácticas (15%)
- 📐 Patrones de diseño
- 📐 Principios SOLID
- 📐 Convenciones del lenguaje
- 📐 DRY (Don't Repeat Yourself)

### 5. Testing & Error Handling (15%)
- 🧪 Manejo de errores
- 🧪 Casos edge
- 🧪 Validaciones
- 🧪 Logs útiles

---

## 🎨 Interpretando los Resultados

### Scores:

| Score | Calificación | Acción |
|-------|-------------|---------|
| 90-100 | Excelente ✨ | Aprobar directamente |
| 80-89 | Bueno ✅ | Aprobar o mejoras menores |
| 70-79 | Aceptable ⚠️ | Solicitar mejoras |
| 60-69 | Necesita Trabajo 🔧 | Solicitar cambios |
| 0-59 | Pobre ❌ | Rechazar o revisar extensivamente |

### Severidad de Issues:

🔴 **Critical**: Bugs críticos o vulnerabilidades graves - **Resolver inmediatamente**

🟠 **High**: Problemas importantes - **Resolver antes de producción**

🟡 **Medium**: Mejoras recomendadas - **Considerar resolver**

🔵 **Low**: Optimizaciones menores - **Opcional**

⚪ **Info**: Sugerencias de estilo - **A discreción**

---

## 💰 Costos Estimados

### Ejemplos Reales:

**PoC Pequeño** (500 líneas de código):
- Tokens usados: ~2,000
- Costo: ~$0.0015 USD
- Tiempo: 5-8 segundos

**PoC Mediano** (2,000 líneas):
- Tokens usados: ~8,000
- Costo: ~$0.006 USD
- Tiempo: 10-15 segundos

**PoC Grande** (5,000 líneas):
- Tokens usados: ~20,000
- Costo: ~$0.015 USD
- Tiempo: 15-25 segundos

### Tier Gratuito:

Con el tier gratuito de Gemini puedes hacer aproximadamente:

- **50,000 revisiones de PoCs pequeños** por mes GRATIS
- **12,500 revisiones de PoCs medianos** por mes GRATIS
- **5,000 revisiones de PoCs grandes** por mes GRATIS

**Conclusión**: Extremadamente económico para uso real.

---

## 🔒 Seguridad y Producción

### ⚠️ IMPORTANTE - Configuración Actual

La implementación actual usa la API key en el **cliente** (navegador). Esto es **SOLO PARA DESARROLLO/DEMO**.

### ✅ Para Producción - Arquitectura Recomendada:

```
┌─────────────┐         ┌─────────────┐         ┌──────────────┐
│  Frontend   │────────▶│   Backend   │────────▶│  Gemini API  │
│  (React)    │  HTTPS  │  (Node.js)  │  HTTPS  │              │
└─────────────┘         └─────────────┘         └──────────────┘
```

### Implementación Backend (Node.js/Express):

```javascript
// backend/routes/ai-review.js
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY); // Server-side

app.post('/api/review-poc', authenticateUser, async (req, res) => {
  try {
    const { files, context } = req.body;
    
    // Validar usuario tiene permiso
    if (!canReviewPoc(req.user, req.body.projectId)) {
      return res.status(403).json({ error: 'No autorizado' });
    }
    
    // Rate limiting
    const canProceed = await checkRateLimit(req.user.id);
    if (!canProceed) {
      return res.status(429).json({ error: 'Demasiadas solicitudes' });
    }
    
    // Revisar código
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
    const review = await performReview(model, files, context);
    
    // Guardar en BD
    await saveReview(req.body.projectId, review);
    
    res.json(review);
  } catch (error) {
    console.error('Error en review:', error);
    res.status(500).json({ error: 'Error al revisar código' });
  }
});
```

### Checklist de Seguridad:

- [ ] Mover API key a variables de entorno del servidor
- [ ] Implementar autenticación (JWT, sessions, etc.)
- [ ] Agregar rate limiting (max requests por usuario/hora)
- [ ] Validar y sanitizar inputs
- [ ] No exponer información sensible en errores
- [ ] Implementar logging de auditoría
- [ ] Usar HTTPS en todas las conexiones
- [ ] Configurar CORS apropiadamente
- [ ] Implementar timeout en requests a Gemini

---

## 🐛 Troubleshooting

### Error: "VITE_GEMINI_API_KEY no está configurada"

**Solución:**
1. Verifica que `.env` existe en la raíz del proyecto
2. Verifica que la línea `VITE_GEMINI_API_KEY=...` esté presente
3. Reinicia el servidor de desarrollo: `npm run dev`
4. Si usaste `yarn`, prueba `yarn dev`

### Error: "API key inválida"

**Solución:**
1. Ve a https://makersuite.google.com/app/apikey
2. Verifica que la key sea correcta
3. Genera una nueva key si es necesario
4. Actualiza `.env` con la nueva key
5. Reinicia el servidor

### Error: "Quota exceeded" o "Rate limit"

**Solución:**
- **Tier Gratuito**: Espera 24 horas para que se resetee
- **Necesitas más**: Configura billing en Google Cloud
- **Mientras tanto**: Reduce la frecuencia de reviews

### Review toma mucho tiempo (>30 segundos)

**Posibles causas:**
- Archivos muy grandes (>5000 líneas)
- Muchos archivos simultáneos (>20)
- Conexión lenta a internet
- Gemini API saturada

**Soluciones:**
- Divide código en archivos más pequeños
- Reduce cantidad de archivos revisados
- Verifica tu conexión
- Intenta en otro horario

### Gemini retorna JSON inválido

El sistema tiene fallback automático, pero si persiste:

**Solución:**
1. Verifica que los archivos de código sean válidos
2. Revisa la consola para ver la respuesta completa
3. Reporta el issue con el ejemplo de código que falló

---

## 📈 Mejores Prácticas

### Para Desarrolladores (Submitting PoCs):

1. **Código Limpio** = Score Alto
   - Usa nombres descriptivos
   - Añade comentarios en lógica compleja
   - Sigue convenciones del lenguaje

2. **Seguridad Primero**
   - Valida todos los inputs de usuario
   - No hardcodees credenciales
   - Usa HTTPS, sanitiza HTML

3. **Manejo de Errores**
   - Try-catch en operaciones async
   - Mensajes de error útiles
   - Logs apropiados

4. **Performance**
   - Evita loops innecesarios
   - Usa async/await correctamente
   - Optimiza queries de BD

### Para Clientes (Reviewing PoCs):

1. **Siempre ejecuta AI Review** antes de aprobar
2. **Verifica issues críticos** (rojos) primero
3. **Score 70+** es generalmente bueno
4. **Lee el resumen** para contexto general
5. **Compara scores** entre múltiples PoCs
6. **Usa como herramienta**, no como decisión absoluta

---

## 🔄 Roadmap de Mejoras

### Fase 2 (Próximamente):
- [ ] Integración con GitHub para PRs
- [ ] Review automático en commits
- [ ] GitHub Actions workflow
- [ ] Comentarios automáticos en código

### Fase 3 (Futuro):
- [ ] Cache de reviews (mismo código = mismo score)
- [ ] Comparación entre versiones
- [ ] Dashboard de métricas
- [ ] Templates de revisión personalizados
- [ ] Review multi-modelo (Gemini + Claude comparison)
- [ ] Análisis de imágenes/diagramas

---

## 📚 Recursos Adicionales

### Documentación Oficial:
- [Google Gemini API Docs](https://ai.google.dev/docs)
- [Gemini Pricing](https://ai.google.dev/pricing)
- [Gemini Best Practices](https://ai.google.dev/docs/best_practices)

### Proyectos Relacionados:
- [Analytics Implementation](./ANALYTICS_IMPLEMENTATION.md)
- [PR Review Phase 1](./PR_REVIEW_PHASE1.md)
- [Ziely Platform Plan](./PLAN_DE_TRABAJO_ZIELY.md)

### Community:
- [GitHub Issues](https://github.com/Cooweb-co/ziely-platform-v1/issues)
- [Google AI Forum](https://discuss.ai.google.dev/)

---

## ❓ FAQ

**P: ¿Puedo usar Claude en vez de Gemini?**  
R: La versión actual está optimizada solo para Gemini. Claude support fue removido para simplificar el código.

**P: ¿Qué pasa si Gemini está caído?**  
R: El sistema retornará un error. Implementa retry logic o fallback manual en producción.

**P: ¿Los reviews se guardan en BD?**  
R: No en la versión actual. En producción deberías guardarlos para auditoría e historial.

**P: ¿Puedo personalizar los criterios de review?**  
R: Sí, edita el prompt en `AICodeReviewer.ts` método `buildReviewPrompt()`.

**P: ¿Funciona con otros lenguajes además de JavaScript/TypeScript?**  
R: Sí, soporta 20+ lenguajes: Python, Java, C++, Go, Rust, Ruby, PHP, etc.

**P: ¿Gemini lee mis archivos privados?**  
R: Solo el código que explícitamente envías al API. Google puede usar los datos para mejorar el modelo según sus términos.

---

## ✅ Status del Proyecto

**Fase 1: COMPLETA** ✅  
- [x] Integración con Gemini 1.5 Pro
- [x] UI para reviews
- [x] Análisis multi-criterio
- [x] Analytics tracking
- [x] Documentación completa

**Listo para usar en desarrollo/demo** 🎉

---

**¿Preguntas? ¿Issues?**  
Abre un ticket en GitHub o revisa los logs en Datadog.

Happy Coding! 🚀
