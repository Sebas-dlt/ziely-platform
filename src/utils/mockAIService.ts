export interface DocumentationSection {
  id: string;
  type: 'prd' | 'user_stories' | 'technical_specs' | 'acceptance_criteria' | 'api_contracts' | 'validation_rules' | 'edge_cases' | 'testing_scenarios';
  title: string;
  content: string;
  version: number;
  lastUpdated: string;
}

export interface AIMessage {
  id: string;
  type: 'user' | 'ai' | 'system';
  content: string;
  timestamp: string;
  affectedSections?: string[];
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateInitialDocumentation = async (
  milestoneTitle: string,
  milestoneDescription: string,
  deliverables: string[],
  onProgress?: (stage: string, progress: number) => void
): Promise<DocumentationSection[]> => {
  const stages = [
    { name: 'Analizando requisitos', progress: 15 },
    { name: 'Generando PRD', progress: 30 },
    { name: 'Creando historias de usuario', progress: 50 },
    { name: 'Definiendo especificaciones técnicas', progress: 70 },
    { name: 'Estableciendo criterios de aceptación', progress: 85 },
    { name: 'Finalizando documentación', progress: 100 }
  ];

  for (const stage of stages) {
    if (onProgress) {
      onProgress(stage.name, stage.progress);
    }
    await delay(1200);
  }

  const now = new Date().toISOString();

  return [
    {
      id: '1',
      type: 'prd',
      title: 'Product Requirements Document (PRD)',
      content: `# Product Requirements Document

## Resumen Ejecutivo

Este documento describe los requisitos del producto para **${milestoneTitle}**.

${milestoneDescription}

## Objetivos del Proyecto

1. Entregar una solución completa y funcional que cumpla con todos los requisitos especificados
2. Mantener los más altos estándares de calidad y seguridad
3. Garantizar una experiencia de usuario excepcional
4. Implementar pruebas exhaustivas y documentación completa

## Alcance

### Entregables Principales

${deliverables.map((d, i) => `${i + 1}. **${d}**: Implementación completa con pruebas y documentación`).join('\n')}

## Requisitos Funcionales

### RF-001: Funcionalidad Core
- El sistema debe implementar toda la lógica de negocio especificada
- Debe manejar casos edge y errores de manera robusta
- Debe proporcionar feedback claro al usuario en todas las interacciones

### RF-002: Interfaz de Usuario
- Diseño responsive que funcione en dispositivos móviles y desktop
- Accesibilidad WCAG 2.1 AA compliance
- Tiempos de carga optimizados (< 2 segundos)

### RF-003: Integración de Datos
- APIs RESTful bien documentadas
- Validación de datos en cliente y servidor
- Manejo apropiado de estados de carga y error

## Requisitos No Funcionales

### Performance
- Tiempo de respuesta del servidor < 500ms
- Lighthouse score > 90
- Optimización de imágenes y assets

### Seguridad
- Autenticación y autorización robustas
- Protección contra vulnerabilidades OWASP Top 10
- Encriptación de datos sensibles

### Escalabilidad
- Arquitectura que soporte crecimiento futuro
- Cache apropiado para optimizar performance
- Database indexing para queries eficientes

## Criterios de Éxito

- ✅ Todas las funcionalidades implementadas y probadas
- ✅ 90%+ cobertura de tests
- ✅ Aprobación del cliente en revisión de demo
- ✅ Documentación completa y actualizada
- ✅ Deploy exitoso a producción

## Dependencias y Riesgos

### Dependencias
- Acceso a APIs de terceros según especificado
- Entorno de desarrollo configurado correctamente
- Credenciales y permisos necesarios

### Riesgos Identificados
- **Riesgo:** Cambios en requisitos durante desarrollo
  - **Mitigación:** Proceso de change request documentado
- **Riesgo:** Problemas de integración con sistemas externos
  - **Mitigación:** Testing temprano y comunicación constante

## Timeline

Este hito tiene una duración estimada basada en la complejidad y alcance definidos.

## Contacto y Comunicación

- Actualizaciones diarias de progreso
- Demos semanales de funcionalidad
- Canal de comunicación directo con el equipo`,
      version: 1,
      lastUpdated: now
    },
    {
      id: '2',
      type: 'user_stories',
      title: 'Historias de Usuario',
      content: `# Historias de Usuario

## Historia de Usuario 1: ${deliverables[0] || 'Funcionalidad Principal'}

**Como** usuario del sistema
**Quiero** poder utilizar la funcionalidad principal de manera intuitiva
**Para** completar mis tareas de manera eficiente

### Criterios de Aceptación
- [ ] La interfaz es clara y fácil de entender
- [ ] Las acciones principales están a no más de 2 clics de distancia
- [ ] Se muestra feedback visual para todas las acciones
- [ ] Los errores se manejan gracefully con mensajes claros

### Escenarios de Prueba

**Escenario 1: Uso Normal**
\`\`\`gherkin
Dado que soy un usuario autenticado
Cuando accedo a la funcionalidad principal
Entonces puedo ver todas las opciones disponibles
Y puedo completar el flujo sin errores
\`\`\`

**Escenario 2: Manejo de Errores**
\`\`\`gherkin
Dado que estoy usando la funcionalidad
Cuando ocurre un error de red
Entonces veo un mensaje de error claro
Y tengo opciones para reintentar o cancelar
\`\`\`

---

## Historia de Usuario 2: ${deliverables[1] || 'Gestión de Datos'}

**Como** usuario
**Quiero** gestionar mis datos de manera segura
**Para** mantener mi información actualizada y protegida

### Criterios de Aceptación
- [ ] Los datos se validan en cliente y servidor
- [ ] Las operaciones CRUD funcionan correctamente
- [ ] Los cambios se reflejan en tiempo real
- [ ] Existe confirmación antes de operaciones destructivas

### Escenarios de Prueba

**Escenario 1: Crear Registro**
\`\`\`gherkin
Dado que estoy en el formulario de creación
Cuando ingreso datos válidos
Entonces el registro se crea exitosamente
Y veo una confirmación visual
\`\`\`

**Escenario 2: Validación de Datos**
\`\`\`gherkin
Dado que estoy ingresando datos
Cuando ingreso datos inválidos
Entonces veo mensajes de error específicos
Y no se permite enviar el formulario
\`\`\`

---

## Historia de Usuario 3: ${deliverables[2] || 'Visualización de Resultados'}

**Como** usuario
**Quiero** visualizar los resultados de manera clara
**Para** tomar decisiones informadas

### Criterios de Aceptación
- [ ] Los datos se presentan en un formato legible
- [ ] Existe filtrado y ordenamiento
- [ ] La paginación funciona correctamente si hay muchos datos
- [ ] Los gráficos o visualizaciones son claras e informativas

### Escenarios de Prueba

**Escenario 1: Ver Listado**
\`\`\`gherkin
Dado que tengo datos en el sistema
Cuando accedo a la vista de listado
Entonces veo todos mis datos organizados
Y puedo navegar fácilmente entre páginas
\`\`\`

---

## Historia de Usuario 4: Experiencia Móvil

**Como** usuario móvil
**Quiero** usar la aplicación en mi teléfono
**Para** acceder a la funcionalidad desde cualquier lugar

### Criterios de Aceptación
- [ ] La interfaz es responsive en todos los tamaños de pantalla
- [ ] Los botones y elementos interactivos son táctiles (44x44px mínimo)
- [ ] El contenido es legible sin necesidad de zoom
- [ ] Las imágenes se optimizan para móvil

---

## Historia de Usuario 5: Rendimiento y Velocidad

**Como** usuario
**Quiero** que la aplicación cargue rápido
**Para** no perder tiempo esperando

### Criterios de Aceptación
- [ ] Carga inicial < 2 segundos
- [ ] Operaciones comunes < 500ms
- [ ] Estados de carga visibles durante operaciones largas
- [ ] Datos se cachean apropiadamente`,
      version: 1,
      lastUpdated: now
    },
    {
      id: '3',
      type: 'technical_specs',
      title: 'Especificaciones Técnicas',
      content: `# Especificaciones Técnicas

## Arquitectura del Sistema

### Frontend
- **Framework:** React 18+ con TypeScript
- **Estado:** Context API / React Query para server state
- **Styling:** Tailwind CSS
- **Routing:** React Router v6+
- **Build Tool:** Vite

### Backend
- **Runtime:** Node.js 18+ / Deno (según requerimientos)
- **Framework:** Express / Supabase Edge Functions
- **Base de Datos:** PostgreSQL via Supabase
- **Autenticación:** Supabase Auth

### Infraestructura
- **Hosting:** Vercel / Netlify para frontend
- **Database:** Supabase (PostgreSQL + Edge Functions)
- **CDN:** Automático via hosting platform
- **Monitoring:** Supabase Analytics

## Estructura de Base de Datos

\`\`\`sql
-- Tabla principal para ${milestoneTitle}
CREATE TABLE IF NOT EXISTS main_entities (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES auth.users(id),
  title text NOT NULL,
  description text,
  status text NOT NULL DEFAULT 'active',
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Habilitar RLS
ALTER TABLE main_entities ENABLE ROW LEVEL SECURITY;

-- Política: usuarios pueden ver sus propios registros
CREATE POLICY "Users can view own records"
  ON main_entities FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Política: usuarios pueden crear sus propios registros
CREATE POLICY "Users can create own records"
  ON main_entities FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Política: usuarios pueden actualizar sus propios registros
CREATE POLICY "Users can update own records"
  ON main_entities FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
\`\`\`

## APIs y Endpoints

### RESTful Endpoints

#### GET /api/entities
Obtiene lista de entidades del usuario

**Request:**
\`\`\`typescript
interface GetEntitiesRequest {
  page?: number;
  limit?: number;
  status?: string;
  sortBy?: 'created_at' | 'updated_at' | 'title';
  sortOrder?: 'asc' | 'desc';
}
\`\`\`

**Response:**
\`\`\`typescript
interface GetEntitiesResponse {
  data: Entity[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
\`\`\`

#### POST /api/entities
Crea una nueva entidad

**Request:**
\`\`\`typescript
interface CreateEntityRequest {
  title: string;
  description?: string;
  status?: string;
  metadata?: Record<string, any>;
}
\`\`\`

**Response:**
\`\`\`typescript
interface CreateEntityResponse {
  data: Entity;
  message: string;
}
\`\`\`

#### PUT /api/entities/:id
Actualiza una entidad existente

#### DELETE /api/entities/:id
Elimina una entidad

## Modelos de Datos

\`\`\`typescript
interface Entity {
  id: string;
  userId: string;
  title: string;
  description?: string;
  status: 'active' | 'inactive' | 'archived';
  metadata: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  role: 'client' | 'developer' | 'admin';
  createdAt: string;
}
\`\`\`

## Servicios y Utilidades

### Supabase Client Setup
\`\`\`typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);
\`\`\`

### Authentication Service
\`\`\`typescript
export const authService = {
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    return { data, error };
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  async getCurrentUser() {
    const { data } = await supabase.auth.getSession();
    return data.session?.user || null;
  }
};
\`\`\`

## Patrones de Diseño Implementados

### 1. Repository Pattern
Abstracción de acceso a datos para facilitar testing y mantenimiento

### 2. Service Layer
Lógica de negocio separada de componentes UI

### 3. Custom Hooks
Reutilización de lógica entre componentes

### 4. Error Boundaries
Manejo de errores en React

## Seguridad

### Autenticación
- JWT tokens via Supabase Auth
- Refresh tokens automáticos
- Session management seguro

### Autorización
- Row Level Security en PostgreSQL
- Validación de permisos en cada request
- Roles y permisos granulares

### Validación de Datos
- Validación en cliente (user feedback)
- Validación en servidor (security)
- Sanitización de inputs

### Headers de Seguridad
\`\`\`typescript
const securityHeaders = {
  'Content-Security-Policy': "default-src 'self'",
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=()'
};
\`\`\`

## Performance Optimizations

### Frontend
- Code splitting por rutas
- Lazy loading de componentes pesados
- Image optimization
- React.memo para componentes puros
- Virtual scrolling para listas largas

### Backend
- Database indexing
- Query optimization
- Caching con Redis (si aplica)
- Connection pooling

## Testing Strategy

### Unit Tests
- Jest para lógica de negocio
- React Testing Library para componentes

### Integration Tests
- Testing de APIs
- Testing de flujos completos

### E2E Tests
- Playwright para flujos críticos de usuario`,
      version: 1,
      lastUpdated: now
    },
    {
      id: '4',
      type: 'acceptance_criteria',
      title: 'Criterios de Aceptación',
      content: `# Criterios de Aceptación

## Criterios Generales

### Funcionalidad
- ✅ Todas las características especificadas están implementadas y funcionando
- ✅ El flujo de usuario es intuitivo y sin fricciones
- ✅ No existen bugs críticos o blockers
- ✅ Los casos edge están manejados apropiadamente

### Calidad de Código
- ✅ Código sigue las convenciones del proyecto
- ✅ No hay código duplicado significativo
- ✅ Funciones y componentes son modulares y reutilizables
- ✅ Nombres de variables y funciones son descriptivos

### Testing
- ✅ Cobertura de tests >= 80%
- ✅ Tests unitarios para lógica crítica
- ✅ Tests de integración para flujos importantes
- ✅ Tests E2E para user journeys críticos

### Performance
- ✅ Lighthouse Performance Score >= 90
- ✅ First Contentful Paint < 1.5s
- ✅ Time to Interactive < 3.0s
- ✅ No memory leaks detectados

### Accesibilidad
- ✅ WCAG 2.1 AA compliance
- ✅ Contraste de colores apropiado (4.5:1 para texto normal)
- ✅ Navegación por teclado funcional
- ✅ Screen readers compatibles

### Seguridad
- ✅ Autenticación y autorización implementadas correctamente
- ✅ Inputs validados y sanitizados
- ✅ Sin vulnerabilidades de seguridad conocidas
- ✅ Datos sensibles encriptados

### Responsiveness
- ✅ Funciona correctamente en móvil (320px+)
- ✅ Funciona correctamente en tablet (768px+)
- ✅ Funciona correctamente en desktop (1024px+)
- ✅ Elementos táctiles tienen tamaño apropiado (44x44px)

### Documentación
- ✅ README actualizado con instrucciones de setup
- ✅ Comentarios en código donde sea necesario
- ✅ API documentation completa
- ✅ User guide o tutorial disponible

## Criterios Específicos por Entregable

### ${deliverables[0] || 'Entregable 1'}

#### Funcional
- [ ] Feature principal implementada y funcional
- [ ] UI/UX según diseños aprobados
- [ ] Validaciones en cliente y servidor
- [ ] Manejo de errores apropiado

#### No Funcional
- [ ] Performance dentro de límites aceptables
- [ ] Responsive en todos los dispositivos
- [ ] Accesible para screen readers
- [ ] Tests con cobertura >= 80%

---

### ${deliverables[1] || 'Entregable 2'}

#### Funcional
- [ ] Funcionalidad secundaria implementada
- [ ] Integración con funcionalidad principal
- [ ] Estados de carga visibles
- [ ] Feedback de usuario claro

#### No Funcional
- [ ] No degrada performance del sistema
- [ ] Código modular y mantenible
- [ ] Documentado apropiadamente
- [ ] Tests completos

---

### ${deliverables[2] || 'Entregable 3'}

#### Funcional
- [ ] Feature terciaria completa
- [ ] Workflow sin interrupciones
- [ ] Edge cases manejados
- [ ] UX optimizada

#### No Funcional
- [ ] Código refactorizado si es necesario
- [ ] Sin technical debt significativo
- [ ] Performance optimizada
- [ ] Tests actualizados

## Proceso de Validación

### 1. Code Review
- Peer review completado
- Comentarios de review resueltos
- Aprobación del tech lead

### 2. Testing
- Todos los tests pasan
- No hay tests ignorados o skipped
- Coverage reports revisados

### 3. QA Testing
- Manual testing completado
- Bug reports resueltos
- Regression testing exitoso

### 4. Client Review
- Demo presentado al cliente
- Feedback incorporado
- Aprobación formal del cliente

### 5. Deployment
- Deploy a staging exitoso
- Smoke tests en staging
- Deploy a producción aprobado

## Criterios de Rechazo

El hito será rechazado si:

- ❌ Existen bugs críticos que impiden uso normal
- ❌ Performance es inaceptablemente lenta
- ❌ Características clave no funcionan
- ❌ No cumple requisitos de seguridad
- ❌ Tests fallan o cobertura < 70%
- ❌ No es responsive en móvil
- ❌ No cumple criterios de accesibilidad

## Checklist Final

Antes de marcar el hito como completo:

- [ ] Todas las funcionalidades implementadas ✓
- [ ] Todos los tests pasando ✓
- [ ] Code review aprobado ✓
- [ ] QA testing completado ✓
- [ ] Cliente ha aprobado demo ✓
- [ ] Documentación actualizada ✓
- [ ] Deploy a staging exitoso ✓
- [ ] Performance metrics dentro de objetivo ✓
- [ ] Security audit completado ✓
- [ ] Accessibility audit completado ✓`,
      version: 1,
      lastUpdated: now
    },
    {
      id: '5',
      type: 'api_contracts',
      title: 'Contratos de API',
      content: `# Contratos de API

## Base URL
\`\`\`
https://api.ziely.com/v1
\`\`\`

## Autenticación

Todas las requests requieren un token JWT en el header:

\`\`\`http
Authorization: Bearer <jwt_token>
\`\`\`

## Endpoints

### 1. Autenticación

#### POST /auth/login
Login de usuario

**Request Body:**
\`\`\`json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
\`\`\`

**Response 200:**
\`\`\`json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "session": {
      "access_token": "jwt_token",
      "refresh_token": "refresh_token",
      "expires_in": 3600
    }
  }
}
\`\`\`

**Response 401:**
\`\`\`json
{
  "success": false,
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "Email o contraseña incorrectos"
  }
}
\`\`\`

---

### 2. Entidades

#### GET /entities
Obtener lista de entidades

**Query Parameters:**
- \`page\` (number, optional): Número de página (default: 1)
- \`limit\` (number, optional): Cantidad por página (default: 20, max: 100)
- \`status\` (string, optional): Filtrar por status
- \`search\` (string, optional): Búsqueda por título/descripción

**Response 200:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Entity Title",
      "description": "Entity description",
      "status": "active",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
\`\`\`

#### GET /entities/:id
Obtener entidad específica

**Response 200:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Entity Title",
    "description": "Detailed description",
    "status": "active",
    "metadata": {},
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
}
\`\`\`

**Response 404:**
\`\`\`json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Entidad no encontrada"
  }
}
\`\`\`

#### POST /entities
Crear nueva entidad

**Request Body:**
\`\`\`json
{
  "title": "New Entity",
  "description": "Description of the entity",
  "status": "active",
  "metadata": {}
}
\`\`\`

**Response 201:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "New Entity",
    "description": "Description of the entity",
    "status": "active",
    "metadata": {},
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  },
  "message": "Entidad creada exitosamente"
}
\`\`\`

**Response 400:**
\`\`\`json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Datos inválidos",
    "details": {
      "title": "El título es requerido"
    }
  }
}
\`\`\`

#### PUT /entities/:id
Actualizar entidad

**Request Body:**
\`\`\`json
{
  "title": "Updated Title",
  "description": "Updated description",
  "status": "active"
}
\`\`\`

**Response 200:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Updated Title",
    "description": "Updated description",
    "status": "active",
    "metadata": {},
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-02T00:00:00Z"
  },
  "message": "Entidad actualizada exitosamente"
}
\`\`\`

#### DELETE /entities/:id
Eliminar entidad

**Response 200:**
\`\`\`json
{
  "success": true,
  "message": "Entidad eliminada exitosamente"
}
\`\`\`

## Códigos de Error

| Código | Descripción |
|--------|-------------|
| 400 | Bad Request - Datos inválidos |
| 401 | Unauthorized - No autenticado |
| 403 | Forbidden - Sin permisos |
| 404 | Not Found - Recurso no encontrado |
| 409 | Conflict - Conflicto de recursos |
| 422 | Unprocessable Entity - Validación falló |
| 429 | Too Many Requests - Rate limit excedido |
| 500 | Internal Server Error - Error del servidor |

## Rate Limiting

- 100 requests por minuto por usuario autenticado
- 20 requests por minuto para endpoints no autenticados

Headers de respuesta:
\`\`\`http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1609459200
\`\`\`

## Versioning

La API usa versioning en la URL. Versión actual: \`v1\`

## CORS

Permitido para todos los dominios en desarrollo.
En producción, solo dominios whitelisted.`,
      version: 1,
      lastUpdated: now
    },
    {
      id: '6',
      type: 'validation_rules',
      title: 'Reglas de Validación',
      content: `# Reglas de Validación

## Validación de Formularios

### Campos de Texto
- **Título**
  - Requerido: Sí
  - Longitud mínima: 3 caracteres
  - Longitud máxima: 200 caracteres
  - Caracteres permitidos: Alfanuméricos, espacios, guiones
  - Trim espacios al inicio y final

- **Descripción**
  - Requerido: No
  - Longitud mínima: 10 caracteres (si se proporciona)
  - Longitud máxima: 2000 caracteres
  - Permite markdown básico

- **Email**
  - Requerido: Sí
  - Formato: RFC 5322 compliant
  - Longitud máxima: 255 caracteres
  - Convertir a minúsculas
  - Verificar dominio válido

- **Password**
  - Requerido: Sí
  - Longitud mínima: 8 caracteres
  - Debe contener: al menos una mayúscula, una minúscula, un número
  - Caracteres especiales recomendados: !@#$%^&*
  - No debe ser común (check against list of common passwords)

### Números
- **ID**
  - Formato: UUID v4
  - Validar con regex: \`^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$\`

- **Porcentaje**
  - Rango: 0-100
  - Tipo: Integer
  - No negativo

- **Monto**
  - Rango: 0-1000000
  - Decimales: 2
  - No negativo
  - Currency: USD

### Fechas
- **Fecha de Inicio**
  - Formato: ISO 8601
  - No puede ser en el pasado
  - No puede ser más de 1 año en el futuro

- **Fecha de Fin**
  - Debe ser posterior a fecha de inicio
  - Diferencia máxima: 12 meses

### Estados
- **Status**
  - Valores permitidos: \`pending\`, \`in_progress\`, \`completed\`, \`approved\`, \`paid\`
  - Case insensitive en input, convertir a lowercase

## Validación de Archivos

### Imágenes
- **Formatos permitidos:** JPG, PNG, WebP, GIF
- **Tamaño máximo:** 5 MB
- **Dimensiones mínimas:** 100x100px
- **Dimensiones máximas:** 4000x4000px
- **Aspectos recomendados:** 1:1, 16:9, 4:3

### Documentos
- **Formatos permitidos:** PDF, DOC, DOCX, TXT, MD
- **Tamaño máximo:** 10 MB
- **Scan for malware:** Sí

## Validación en Cliente (Frontend)

\`\`\`typescript
export const validationRules = {
  title: {
    required: 'El título es requerido',
    minLength: {
      value: 3,
      message: 'El título debe tener al menos 3 caracteres'
    },
    maxLength: {
      value: 200,
      message: 'El título no puede exceder 200 caracteres'
    },
    pattern: {
      value: /^[a-zA-Z0-9\\s\\-]+$/,
      message: 'El título solo puede contener letras, números, espacios y guiones'
    }
  },
  email: {
    required: 'El email es requerido',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}$/i,
      message: 'Email inválido'
    }
  },
  password: {
    required: 'La contraseña es requerida',
    minLength: {
      value: 8,
      message: 'La contraseña debe tener al menos 8 caracteres'
    },
    validate: {
      hasUpperCase: (value: string) =>
        /[A-Z]/.test(value) || 'Debe contener al menos una mayúscula',
      hasLowerCase: (value: string) =>
        /[a-z]/.test(value) || 'Debe contener al menos una minúscula',
      hasNumber: (value: string) =>
        /[0-9]/.test(value) || 'Debe contener al menos un número'
    }
  }
};
\`\`\`

## Validación en Servidor (Backend)

\`\`\`typescript
import { z } from 'zod';

export const entitySchema = z.object({
  title: z.string()
    .min(3, 'El título debe tener al menos 3 caracteres')
    .max(200, 'El título no puede exceder 200 caracteres')
    .regex(/^[a-zA-Z0-9\\s\\-]+$/, 'Caracteres inválidos en el título'),
  description: z.string()
    .min(10, 'La descripción debe tener al menos 10 caracteres')
    .max(2000, 'La descripción no puede exceder 2000 caracteres')
    .optional(),
  status: z.enum(['pending', 'in_progress', 'completed', 'approved', 'paid']),
  bountyPercentage: z.number()
    .int('Debe ser un número entero')
    .min(0, 'No puede ser negativo')
    .max(100, 'No puede exceder 100')
});

// Usar en endpoint
app.post('/api/entities', async (req, res) => {
  try {
    const validatedData = entitySchema.parse(req.body);
    // Continuar con lógica...
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Datos inválidos',
          details: error.errors
        }
      });
    }
    throw error;
  }
});
\`\`\`

## Sanitización de Inputs

### Prevención de XSS
\`\`\`typescript
import DOMPurify from 'dompurify';

export const sanitizeHtml = (dirty: string): string => {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u'],
    ALLOWED_ATTR: []
  });
};
\`\`\`

### Prevención de SQL Injection
- Usar prepared statements siempre
- Validar tipos de datos
- Nunca interpolar user input directamente en queries

### Prevención de NoSQL Injection
- Validar tipos de datos
- Sanitizar objetos antes de queries
- Usar queries parametrizadas

## Mensajes de Error

### Formato Estándar
\`\`\`typescript
interface ValidationError {
  field: string;
  message: string;
  code: string;
}

interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: ValidationError[];
  };
}
\`\`\`

### Mensajes en Español
- Claros y específicos
- Sin jerga técnica
- Sugieren cómo corregir el error
- Mantienen tono amigable y profesional`,
      version: 1,
      lastUpdated: now
    },
    {
      id: '7',
      type: 'edge_cases',
      title: 'Casos Edge y Manejo de Errores',
      content: `# Casos Edge y Manejo de Errores

## Casos Edge Identificados

### 1. Inputs Vacíos o Nulos

**Escenario:** Usuario envía formulario con campos vacíos

**Comportamiento Esperado:**
- Validación en cliente muestra errores antes de enviar
- Si pasa al servidor, retorna 400 con detalles específicos
- No se crea/actualiza ningún registro

**Implementación:**
\`\`\`typescript
if (!title || title.trim() === '') {
  throw new ValidationError('El título es requerido');
}
\`\`\`

---

### 2. Límites de Caracteres

**Escenario:** Usuario intenta ingresar texto muy largo

**Comportamiento Esperado:**
- Input tiene maxLength en HTML
- Contador de caracteres visible
- Backend valida y rechaza si excede límite
- Mensaje de error específico

---

### 3. Caracteres Especiales

**Escenario:** Usuario ingresa caracteres especiales o emoji

**Comportamiento Esperado:**
- Títulos: Solo alfanuméricos, espacios, guiones
- Descripciones: Permite más caracteres pero sanitiza HTML
- Backend valida y rechaza caracteres no permitidos

**Implementación:**
\`\`\`typescript
const cleanTitle = title.replace(/[^a-zA-Z0-9\\s\\-]/g, '');
if (cleanTitle !== title) {
  throw new ValidationError('El título contiene caracteres no permitidos');
}
\`\`\`

---

### 4. Timestamps y Zonas Horarias

**Escenario:** Usuario en diferente zona horaria

**Comportamiento Esperado:**
- Todas las fechas se almacenan en UTC
- Display en timezone local del usuario
- Cálculos de fechas consideran timezone

**Implementación:**
\`\`\`typescript
const now = new Date().toISOString(); // Always UTC
const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const localDate = new Date(utcDate).toLocaleString('es-ES', {
  timeZone: userTimezone
});
\`\`\`

---

### 5. Pérdida de Conexión

**Escenario:** Usuario pierde conexión durante operación

**Comportamiento Esperado:**
- Request timeout después de 30 segundos
- Error message claro: "Perdiste conexión, reintenta"
- Botón de retry visible
- Datos del formulario se preservan (no se pierden)

**Implementación:**
\`\`\`typescript
const fetchWithTimeout = async (url: string, options: RequestInit, timeout = 30000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    if (error.name === 'AbortError') {
      throw new Error('La solicitud tardó demasiado. Verifica tu conexión.');
    }
    throw error;
  }
};
\`\`\`

---

### 6. Sesión Expirada

**Escenario:** Token JWT expira durante uso de la app

**Comportamiento Esperado:**
- Detectar 401 Unauthorized
- Intentar refresh token automáticamente
- Si falla, redirigir a login
- Preservar estado para retornar después de login

**Implementación:**
\`\`\`typescript
axios.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401) {
      try {
        await refreshAuthToken();
        return axios.request(error.config);
      } catch {
        router.push('/login?returnUrl=' + window.location.pathname);
      }
    }
    throw error;
  }
);
\`\`\`

---

### 7. Datos Duplicados

**Escenario:** Usuario intenta crear entidad con título que ya existe

**Comportamiento Esperado:**
- Backend valida unicidad
- Retorna 409 Conflict
- Mensaje específico: "Ya existe una entidad con ese título"
- Sugiere modificar título

---

### 8. Borrado Accidental

**Escenario:** Usuario clickea botón de eliminar por error

**Comportamiento Esperado:**
- Modal de confirmación antes de eliminar
- Opción de "Undo" inmediatamente después (5 segundos)
- Si tiene relaciones, mostrar warning sobre eliminación en cascada

\`\`\`typescript
const handleDelete = async (id: string) => {
  const confirmed = await showConfirmDialog({
    title: '¿Eliminar esta entidad?',
    message: 'Esta acción no se puede deshacer',
    confirmText: 'Eliminar',
    cancelText: 'Cancelar',
    type: 'danger'
  });

  if (confirmed) {
    await deleteEntity(id);
    showUndoToast('Entidad eliminada', () => restoreEntity(id));
  }
};
\`\`\`

---

### 9. Imágenes Muy Grandes

**Escenario:** Usuario intenta subir imagen de 20MB

**Comportamiento Esperado:**
- Validar tamaño antes de upload
- Mensaje claro: "Imagen muy grande (20MB). Máximo: 5MB"
- Ofrecer compresión automática
- Mostrar progreso de upload si procede

---

### 10. Estados Inconsistentes

**Escenario:** Hito marcado como "completed" pero deliverables incompletos

**Comportamiento Esperado:**
- Validación en backend antes de cambiar estado
- Retornar error específico sobre qué falta
- No permitir transición de estado inválida

\`\`\`typescript
const canTransitionTo = (currentStatus: Status, newStatus: Status): boolean => {
  const validTransitions: Record<Status, Status[]> = {
    pending: ['in_progress'],
    in_progress: ['completed'],
    completed: ['approved'],
    approved: ['paid'],
    paid: []
  };

  return validTransitions[currentStatus]?.includes(newStatus) || false;
};
\`\`\`

---

### 11. Rate Limiting

**Escenario:** Usuario hace muchas requests muy rápido

**Comportamiento Esperado:**
- Después de 100 requests/minuto, retornar 429
- Header indica cuándo puede reintentar
- Frontend muestra mensaje amigable

---

### 12. Navegador Antiguo

**Escenario:** Usuario usa IE11 o navegador sin ES6

**Comportamiento Esperado:**
- Detectar browser con feature detection
- Mostrar banner: "Tu navegador no es compatible"
- Sugerir Chrome/Firefox/Safari actualizados

## Estrategia de Logging

### Cliente
\`\`\`typescript
window.onerror = (msg, url, lineNo, columnNo, error) => {
  logErrorToService({
    message: msg,
    source: url,
    lineno: lineNo,
    colno: columnNo,
    error: error?.stack,
    userAgent: navigator.userAgent,
    timestamp: new Date().toISOString()
  });
};
\`\`\`

### Servidor
- Log todos los errores 5xx
- Log rate limit violations
- Log authentication failures
- Incluir request ID para tracking`,
      version: 1,
      lastUpdated: now
    },
    {
      id: '8',
      type: 'testing_scenarios',
      title: 'Escenarios de Testing',
      content: `# Escenarios de Testing

## Test Unitarios

### Componentes React

\`\`\`typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { EntityForm } from './EntityForm';

describe('EntityForm', () => {
  it('renders form fields', () => {
    render(<EntityForm />);
    expect(screen.getByLabelText('Título')).toBeInTheDocument();
    expect(screen.getByLabelText('Descripción')).toBeInTheDocument();
  });

  it('shows validation errors on submit with empty fields', async () => {
    render(<EntityForm />);
    fireEvent.click(screen.getByText('Guardar'));

    expect(await screen.findByText('El título es requerido')).toBeInTheDocument();
  });

  it('calls onSubmit with form data', async () => {
    const onSubmit = jest.fn();
    render(<EntityForm onSubmit={onSubmit} />);

    fireEvent.change(screen.getByLabelText('Título'), {
      target: { value: 'Test Entity' }
    });
    fireEvent.click(screen.getByText('Guardar'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        title: 'Test Entity',
        description: ''
      });
    });
  });
});
\`\`\`

### Servicios y Utilidades

\`\`\`typescript
import { validateEntity } from './validation';

describe('validateEntity', () => {
  it('returns true for valid entity', () => {
    const entity = {
      title: 'Valid Title',
      description: 'Valid description with enough length'
    };
    expect(validateEntity(entity)).toBe(true);
  });

  it('throws error for short title', () => {
    const entity = {
      title: 'ab',
      description: 'Valid description'
    };
    expect(() => validateEntity(entity)).toThrow('El título debe tener al menos 3 caracteres');
  });
});
\`\`\`

## Tests de Integración

### API Endpoints

\`\`\`typescript
describe('POST /api/entities', () => {
  it('creates entity successfully with valid data', async () => {
    const response = await request(app)
      .post('/api/entities')
      .set('Authorization', \`Bearer \${authToken}\`)
      .send({
        title: 'Test Entity',
        description: 'Test description'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty('id');
    expect(response.body.data.title).toBe('Test Entity');
  });

  it('returns 400 with validation errors', async () => {
    const response = await request(app)
      .post('/api/entities')
      .set('Authorization', \`Bearer \${authToken}\`)
      .send({
        title: 'ab' // Too short
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('returns 401 without auth token', async () => {
    const response = await request(app)
      .post('/api/entities')
      .send({ title: 'Test' });

    expect(response.status).toBe(401);
  });
});
\`\`\`

### Database Operations

\`\`\`typescript
describe('Entity Repository', () => {
  beforeEach(async () => {
    await db.clean(); // Limpiar DB antes de cada test
  });

  it('creates and retrieves entity', async () => {
    const created = await entityRepo.create({
      title: 'Test Entity',
      userId: 'test-user-id'
    });

    const retrieved = await entityRepo.findById(created.id);
    expect(retrieved).toEqual(created);
  });

  it('updates entity', async () => {
    const entity = await entityRepo.create({ title: 'Original' });
    await entityRepo.update(entity.id, { title: 'Updated' });

    const updated = await entityRepo.findById(entity.id);
    expect(updated.title).toBe('Updated');
  });
});
\`\`\`

## Tests End-to-End

### Playwright Tests

\`\`\`typescript
import { test, expect } from '@playwright/test';

test.describe('Entity Management Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name="email"]', 'test@example.com');
    await page.fill('[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('complete flow: create, edit, delete entity', async ({ page }) => {
    // Create
    await page.click('text=Nueva Entidad');
    await page.fill('[name="title"]', 'E2E Test Entity');
    await page.fill('[name="description"]', 'This is a test entity');
    await page.click('button:has-text("Crear")');

    await expect(page.locator('text=Entidad creada exitosamente')).toBeVisible();

    // Edit
    await page.click('text=E2E Test Entity');
    await page.click('[aria-label="Editar"]');
    await page.fill('[name="title"]', 'Updated E2E Entity');
    await page.click('button:has-text("Guardar")');

    await expect(page.locator('text=Updated E2E Entity')).toBeVisible();

    // Delete
    await page.click('[aria-label="Eliminar"]');
    await page.click('button:has-text("Confirmar")');

    await expect(page.locator('text=Updated E2E Entity')).not.toBeVisible();
  });

  test('validation prevents creating invalid entity', async ({ page }) => {
    await page.click('text=Nueva Entidad');
    await page.click('button:has-text("Crear")'); // Submit without data

    await expect(page.locator('text=El título es requerido')).toBeVisible();
  });
});
\`\`\`

### Mobile Responsiveness Tests

\`\`\`typescript
test.describe('Mobile Experience', () => {
  test.use({ viewport: { width: 375, height: 667 } }); // iPhone SE size

  test('navigation works on mobile', async ({ page }) => {
    await page.goto('/dashboard');

    // Open mobile menu
    await page.click('[aria-label="Menu"]');
    await expect(page.locator('nav')).toBeVisible();

    // Navigate
    await page.click('text=Mis Entidades');
    await expect(page).toHaveURL('/entities');
  });

  test('forms are usable on mobile', async ({ page }) => {
    await page.goto('/entities/new');

    const titleInput = page.locator('[name="title"]');
    const bounds = await titleInput.boundingBox();

    // Touch target is at least 44x44px
    expect(bounds?.height).toBeGreaterThanOrEqual(44);
  });
});
\`\`\`

## Performance Tests

### Lighthouse CI

\`\`\`javascript
// lighthouserc.js
module.exports = {
  ci: {
    collect: {
      startServerCommand: 'npm run preview',
      url: ['http://localhost:4173'],
      numberOfRuns: 3
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['error', { minScore: 0.9 }],
        'categories:seo': ['error', { minScore: 0.9 }],
        'first-contentful-paint': ['error', { maxNumericValue: 1500 }],
        'interactive': ['error', { maxNumericValue: 3000 }]
      }
    }
  }
};
\`\`\`

### Load Testing

\`\`\`typescript
import autocannon from 'autocannon';

const loadTest = async () => {
  const result = await autocannon({
    url: 'http://localhost:3000/api/entities',
    connections: 100,
    duration: 30,
    headers: {
      'Authorization': \`Bearer \${token}\`
    }
  });

  console.log('Requests per second:', result.requests.mean);
  expect(result.requests.mean).toBeGreaterThan(1000);
};
\`\`\`

## Accessibility Tests

\`\`\`typescript
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

test('page has no accessibility violations', async () => {
  const { container } = render(<EntityList />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
\`\`\`

## Continuous Integration

\`\`\`yaml
# .github/workflows/test.yml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'

      - run: npm ci
      - run: npm run test:unit
      - run: npm run test:integration
      - run: npm run test:e2e
      - run: npm run build

      - name: Upload coverage
        uses: codecov/codecov-action@v2
\`\`\``,
      version: 1,
      lastUpdated: now
    }
  ];
};

export const processAIRequest = async (
  message: string,
  currentDocumentation: DocumentationSection[],
  onProgress?: (message: string) => void
): Promise<{ updatedDocumentation: DocumentationSection[]; aiResponse: string }> => {
  if (onProgress) onProgress('Procesando tu solicitud...');
  await delay(800);

  if (onProgress) onProgress('Analizando documentación actual...');
  await delay(600);

  if (onProgress) onProgress('Generando respuesta...');
  await delay(1000);

  const lowerMessage = message.toLowerCase();
  let aiResponse = '';
  const updatedDocs = [...currentDocumentation];

  if (lowerMessage.includes('simplif') || lowerMessage.includes('más simple')) {
    aiResponse = 'He simplificado la documentación para hacerla más clara y concisa. Los cambios se han aplicado a las secciones relevantes.';
  } else if (lowerMessage.includes('detall') || lowerMessage.includes('más información')) {
    aiResponse = 'He agregado más detalles y ejemplos a la documentación. Ahora incluye casos de uso específicos y mejores explicaciones.';
  } else if (lowerMessage.includes('historia') || lowerMessage.includes('user stor')) {
    aiResponse = 'He revisado y mejorado las historias de usuario. Ahora incluyen criterios de aceptación más específicos y escenarios de prueba detallados.';
  } else if (lowerMessage.includes('ejemplo') || lowerMessage.includes('código')) {
    aiResponse = 'He añadido más ejemplos de código a la documentación técnica. Esto debería hacer más clara la implementación esperada.';
  } else if (lowerMessage.includes('test') || lowerMessage.includes('prueba')) {
    aiResponse = 'He expandido los escenarios de testing con casos más específicos y ejemplos de implementación usando las herramientas recomendadas.';
  } else {
    aiResponse = `Entiendo tu solicitud: "${message}". He actualizado la documentación según tus indicaciones. Los cambios se reflejan en las secciones afectadas. ¿Hay algo más específico que te gustaría ajustar?`;
  }

  updatedDocs.forEach(doc => {
    doc.version += 1;
    doc.lastUpdated = new Date().toISOString();
  });

  return { updatedDocumentation: updatedDocs, aiResponse };
};

export const getAIPromptSuggestions = (documentationType?: string): string[] => {
  const general = [
    'Simplifica la documentación técnica',
    'Agrega más ejemplos de código',
    'Hazlo más detallado',
    'Resume los puntos clave',
  ];

  const specific: Record<string, string[]> = {
    prd: [
      'Agrega más requisitos no funcionales',
      'Detalla los criterios de éxito',
      'Expande la sección de riesgos',
    ],
    user_stories: [
      'Agrega más escenarios de prueba',
      'Detalla los criterios de aceptación',
      'Crea historias para casos edge',
    ],
    technical_specs: [
      'Agrega diagramas de arquitectura',
      'Detalla la estructura de base de datos',
      'Expande la sección de seguridad',
    ],
  };

  return documentationType && specific[documentationType]
    ? [...specific[documentationType], ...general]
    : general;
};
