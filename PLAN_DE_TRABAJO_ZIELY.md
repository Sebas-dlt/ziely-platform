# 🗺️ Plan de Trabajo – Ziely (8 días, 4 AI Product Engineers)

## 🎯 Objetivo del Sprint
Tomar el **prototipo en React** ya construido y convertirlo en una **plataforma funcional** en 8 días, integrando:
1. Flujo de **PoC competition**.
2. **Análisis IA** que genera briefs + prompts base + **documentación técnica completa por hito**.
3. **Matching y orquestación** de hitos.
4. Sistema de **tokens ZLT** (definir alcance con slider dinámico).
5. **Recompensas** para dev ganador.
6. **Pagos** (Stripe) con depósito inicial y por hitos.
7. **Ziely AI Documentation Builder** - Sistema colaborativo cliente-IA para generar documentación técnica.
8. Módulo **Ziely for Good** (patrocinio).
9. Panel de **admin/QA**.
10. **Notificaciones**.

---

## 👥 Equipo y Roles
- **E1 – Lead/Platform**: arquitectura, CI/CD, auth, tokens & billing, Supabase setup.
- **E2 – IA & Documentation**: análisis de proyectos, briefs, prompts, **sistema de documentación con IA**, ranking de devs.
- **E3 – Competition & Milestones Flow**: flujo de PoC E2E, tiempo, subida, selección, **milestone documentation builder**.
- **E4 – Pagos & Sponsorship**: Stripe, milestones, Ziely for Good, webhook handling.

> Todos trabajan **end-to-end por funcionalidad**: cada feature con backend, frontend y conexión IA.
> Apoyo intensivo con **AI copilots (Claude, GPT, Windsurf, Cursor)**.
> **Stack principal**: React + TypeScript + Supabase (PostgreSQL + Edge Functions) + Tailwind CSS.

---

## 🧱 Fases y Entregables

### Fase 0 – *Kickstart & Cimientos* (Día 1)
**Responsable:** E1 (Lead) con apoyo de todos

**Tareas:**
- Setup monorepo (frontend React + Supabase backend)
- Configurar Supabase: Database, Auth, Edge Functions, Storage
- CI/CD con GitHub Actions → deploy automático a staging
- Auth con roles (cliente/dev/admin) usando Supabase Auth
- Migración inicial de DB (esquema base con RLS)
- Variables de entorno y secrets management

**Entregable:**
- Login funcional con roles
- Deploy automático a staging funcionando
- Database con RLS configurado
- README con instrucciones de setup

---

### Fase 1 – *IA Brief & Prompts + Análisis de Proyecto* (Día 1–2)
**Responsables:** E2 (IA Lead) + E1 (Integration)

**Tareas:**
- Edge Function para análisis IA de descripción del proyecto
- Generación automática de:
  - Brief ejecutivo del proyecto
  - Prompts base para desarrolladores
  - Keywords y tags técnicos
  - Estimación de complejidad
- Almacenamiento en tabla `project_briefs`
- UI para visualizar brief generado
- Sistema de refinamiento del brief (cliente puede pedir modificaciones)

**Entregable:**
- Cliente publica reto → IA genera brief en < 10 segundos
- Brief visible en UI con secciones colapsables
- Posibilidad de regenerar o refinar el brief

---

### Fase 2 – *Matching & Invitaciones* (Día 2–3)
**Responsables:** E2 (IA) + E3 (Competition)

**Tareas:**
- Sistema de matching basado en:
  - Skills match (tech stack del proyecto vs perfil dev)
  - Score histórico del desarrollador
  - Disponibilidad y carga actual
  - Zona horaria y preferencias
- Algoritmo de ranking de top 5-10 devs
- Sistema de invitaciones automáticas
- Notificaciones push/email a devs invitados
- Panel para devs: ver invitaciones y aceptar/rechazar
- Vista cliente: ver quiénes aceptaron la invitación

**Entregable:**
- Lista top-5 devs con % de match
- Invitaciones automáticas enviadas
- Dashboard dev con invitaciones activas

---

### Fase 3 – *PoC Competition Flow* (Día 3–4)
**Responsables:** E3 (Lead) + E4 (Integration)

**Tareas:**
- Timer countdown de 20 minutos (con extensiones opcionales)
- Sistema de subida de PoCs:
  - URL de demo live
  - Screenshots/videos
  - Descripción del approach
  - GitHub repo (opcional)
- Galería comparativa de PoCs lado a lado
- Sistema de evaluación del cliente:
  - Calificación por criterios (funcionalidad, diseño, código)
  - Comentarios y preguntas
  - Selección de ganador
- Estado de competencia: pending → active → closed
- Notificaciones a devs cuando inicia/termina competencia

**Entregable:**
- Flujo completo: reto publicado → devs envían PoCs → cliente ve galería comparativa
- Timer funcional con websockets para actualizaciones en tiempo real
- Vista side-by-side de múltiples PoCs

---

### Fase 4 – *Sistema de Tokens ZLT* (Día 4–5)
**Responsables:** E1 (Lead) + E4 (Billing)

**Tareas:**
- Catálogo de paquetes ZLT:
  - 5M tokens = MVP Básico ($50)
  - 10M tokens = Proyecto Pequeño ($100)
  - 30M tokens = Proyecto Estándar ($300)
  - 50M tokens = Proyecto Avanzado ($500)
  - 70M+ tokens = Proyecto Enterprise ($700+)
- **Token Scope Slider interactivo**:
  - Muestra nivel de alcance según tokens
  - Hitos recomendados
  - Timeline estimado
  - Equipo sugerido
- Ledger de consumo de tokens:
  - Por feature implementada
  - Por hito completado
  - Por uso de IA (documentación generada)
- Modal de compra de tokens (integrado con Stripe)
- Dashboard de consumo para cliente
- Sistema de alertas cuando tokens < 20%

**Entregable:**
- Cliente puede comprar tokens en múltiples paquetes
- **Token Scope Slider modal** funcional en UI
- Slider ajusta automáticamente número de hitos recomendados
- Ledger visible mostrando consumo en tiempo real

---

### Fase 5 – *Selección de Ganador & Definición de Recompensa* (Día 5–6)
**Responsables:** E3 (Flow) + E4 (Bounty Calculation)

**Tareas:**
- Flow de selección del PoC ganador
- Sistema de precio sugerido automático basado en:
  - Complejidad del proyecto
  - Tokens ZLT asignados
  - Hitos generados
  - Rates de mercado LATAM
- **Editor de hitos con drag & drop**:
  - Cliente puede reordenar hitos
  - Agregar/eliminar hitos
  - Editar deliverables
  - Ajustar % de bounty por hito
  - Validación: suma debe ser 100%
- Creación automática de milestone structure
- Notificación al dev ganador
- Vista de confirmación antes de proceder al pago

**Entregable:**
- Cliente selecciona PoC ganador
- Sistema sugiere precio justo (editable)
- **Milestone Editor completo** con validaciones
- Cliente puede ajustar estructura de hitos y bounty distribution
- Confirmación final antes de pago inicial

---

### Fase 6 – *Sistema de Pagos & Release por Hito* (Día 6–7)
**Responsables:** E4 (Lead) + E1 (Webhooks & Security)

**Tareas:**
- Integración completa con Stripe:
  - Checkout para depósito inicial (3% del total)
  - Payment intents para pagos por hito
  - Webhooks para estados de pago
- Sistema de escrow:
  - Fondos retenidos hasta aprobación de hito
  - Release automático al dev al aprobar
- Estados de milestone:
  - pending → in_progress → completed → approved → paid
- **Locked/Unlocked states por hito**:
  - Primer hito se desbloquea con pago inicial
  - Siguientes hitos se desbloquean al completar anterior
  - Visual: candado cerrado/abierto
- Panel de transacciones para cliente y dev
- Facturación automática
- Sistema de refund (casos excepcionales)

**Entregable:**
- Flujo de pagos completo en staging con Stripe test mode
- Depósito inicial → hitos → pagos incrementales funcionando
- **Sistema de unlock/lock de hitos operativo**
- Webhooks manejando todos los eventos correctamente
- Facturación PDF generada automáticamente

---

### Fase 6.5 – *Ziely AI Documentation Builder* (Día 6–7) ⭐ NUEVO
**Responsables:** E2 (IA Lead) + E3 (UX/Flow)

**Tareas:**
- **Botón "Comenzar Hito con IA"** en cada milestone desbloqueado
- Sistema de generación de documentación en 6 etapas:
  1. Analizando requisitos del hito
  2. Generando Product Requirements Document (PRD)
  3. Creando historias de usuario con criterios de aceptación
  4. Definiendo especificaciones técnicas y arquitectura
  5. Estableciendo contratos de API y validaciones
  6. Generando casos edge y escenarios de testing
- **Vista fullscreen 70/30**:
  - **Panel izquierdo (70%)**: Documentación generada
    - 8 widgets colapsables con markdown renderizado
    - Export individual por sección (MD, PDF, JSON)
    - Versionado de documentación
    - Copy to clipboard
  - **Panel derecho (30%)**: Chat con Ziely AI
    - Interfaz conversacional
    - Sugerencias rápidas contextuales
    - Procesamiento de refinamientos
    - Historial de conversación
- **Markdown renderer custom**:
  - Soporte completo de sintaxis markdown
  - Syntax highlighting para código
  - Tablas, listas, blockquotes
- Persistencia en Supabase:
  - Tabla `milestone_documentation`
  - Tabla `ai_conversations`
  - Versionado automático
- Animación de loading con progreso por etapa

**Entregable:**
- **Documentation Builder fullscreen funcionando**
- Cliente puede iniciar generación de docs desde milestone
- IA genera 8 tipos de documentación técnica completa
- Cliente puede chatear con IA para refinar cualquier sección
- Sistema de export y versionado operativo
- Loading states con progreso visual claro

---

### Fase 7 – *Ziely for Good* (Día 7)
**Responsables:** E4 (Lead) + E2 (Metrics)

**Tareas:**
- Planes de sponsorship:
  - Tier 1: 10 devs/mes ($150)
  - Tier 2: 50 devs/mes ($650)
  - Tier 3: 150 devs/mes ($1,500)
- Sistema de asignación de devs patrocinados
- Dashboard de impacto para sponsor:
  - Proyectos completados
  - Devs ayudados (país, skills)
  - Ingresos generados para devs
  - Skills más demandados
  - Stories de impacto
- Página pública de Ziely for Good
- Certificado de impacto social (PDF generado)
- Sistema de matching de devs patrocinados a proyectos

**Entregable:**
- Sponsors pueden comprar tier y ver dashboard
- Reporte de impacto actualizado en tiempo real
- Página pública mostrando total devs ayudados e impacto

---

### Fase 8 – *Admin Panel, QA Premium & Notificaciones* (Día 8)
**Responsables:** E1 (Admin) + E3 (QA) + E2 (Notifications)

**Tareas:**
- **Panel Admin**:
  - Moderación de PoCs enviados
  - Review de proyectos antes de publicar
  - Gestión de usuarios (ban/unban)
  - Analytics globales
  - Feature flags
- **Sistema QA Premium**:
  - Asignación de QA experto a proyectos >50M tokens
  - Review de código antes de release
  - Testing de funcionalidades críticas
  - Reportes de calidad
- **Notificaciones**:
  - Email transaccional (Resend/SendGrid)
  - Notificaciones in-app (tiempo real con Supabase Realtime)
  - Push notifications (opcional)
  - Templates para cada evento:
    - Nueva invitación a competencia
    - PoC competition iniciada
    - Tu PoC fue seleccionado
    - Nuevo hito desbloqueado
    - Pago recibido
    - Documentación generada
- **Hardening**:
  - Tests E2E críticos (Playwright)
  - Error tracking (Sentry)
  - Logging estructurado
  - Rate limiting en APIs
  - Security review

**Entregable:**
- Panel admin operativo con todas las funciones
- QA Premium asignado a proyectos enterprise
- Sistema de notificaciones enviando emails + in-app
- Tests E2E pasando
- Error tracking configurado
- **Demo E2E completa lista para presentar**

---

## 🗓️ Agenda Día a Día

### **Día 1 – Foundations**
- **AM:** Kickstart meeting, setup repos, Supabase proyecto
- **PM:** Auth, DB schema inicial, deploy pipeline, IA Brief inicio
- **EOD Entregable:** Login funcional + staging live + primer endpoint IA

### **Día 2 – IA Core**
- **AM:** Completar IA Brief & Prompts generación
- **PM:** Matching algorithm, scoring devs
- **EOD Entregable:** Brief IA funcionando + matching top-5 devs

### **Día 3 – Competition Setup**
- **AM:** Timer + websockets, sistema invitaciones
- **PM:** Subida de PoCs, galería comparativa
- **EOD Entregable:** Competition flow E2E funcionando

### **Día 4 – PoC Review & Tokens**
- **AM:** Vista de evaluación de PoCs, selección ganador
- **PM:** Sistema ZLT, Token Scope Slider modal
- **EOD Entregable:** Cliente puede seleccionar ganador + comprar tokens

### **Día 5 – Bounty & Milestones**
- **AM:** Precio sugerido, milestone structure auto
- **PM:** Milestone Editor con drag & drop, validaciones
- **EOD Entregable:** Editor de hitos completo y funcional

### **Día 6 – Pagos Inicio**
- **AM:** Stripe integration, checkout de depósito
- **PM:** Payment intents, webhooks setup
- **EOD Entregable:** Depósito inicial funcionando

### **Día 7 – Pagos Hitos + Documentation Builder + Ziely for Good**
- **AM:**
  - Pagos por hito, estados locked/unlocked
  - **Inicio Documentation Builder** (generación base)
- **PM:**
  - **Completar Documentation Builder** (chat, refinamiento)
  - Ziely for Good planes y dashboard
- **EOD Entregable:**
  - Pagos completos funcionando
  - **Documentation Builder fullscreen operativo**
  - Sponsorship funcionando

### **Día 8 – Polish & Launch Prep**
- **AM:**
  - Admin panel, QA Premium setup
  - Notificaciones email + in-app
- **PM:**
  - Tests E2E, fixes críticos
  - Error tracking, monitoring
  - **Demo rehearsal**
- **EOD Entregable:**
  - **🚀 Demo completa de plataforma**
  - Staging 100% funcional
  - Documentación técnica lista

---

## 🗄️ Esquema de Datos (Supabase PostgreSQL)

### Core Tables

```sql
-- Users & Auth (usa Supabase Auth built-in)
users (
  id UUID PRIMARY KEY,
  role TEXT CHECK (role IN ('client', 'developer', 'admin', 'qa')),
  name TEXT,
  email TEXT UNIQUE,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
)

developer_profiles (
  id UUID PRIMARY KEY REFERENCES users(id),
  skills TEXT[], -- e.g. ['React', 'TypeScript', 'Node.js']
  github_username TEXT,
  portfolio_url TEXT,
  score INTEGER DEFAULT 0, -- ranking score
  projects_completed INTEGER DEFAULT 0,
  earnings_total NUMERIC DEFAULT 0,
  availability_status TEXT DEFAULT 'available',
  timezone TEXT,
  country TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
)

-- Projects & Briefs
projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  description TEXT,
  tech_stack TEXT[],
  zlt_budget INTEGER NOT NULL, -- in millions of tokens
  bounty_amount NUMERIC, -- suggested bounty in USD
  status TEXT CHECK (status IN ('draft', 'published', 'competition', 'active', 'completed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
)

project_briefs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  executive_summary TEXT,
  technical_requirements TEXT,
  prompts_json JSONB, -- base prompts for devs
  keywords TEXT[],
  complexity_score INTEGER, -- 1-10
  generated_by_ai BOOLEAN DEFAULT TRUE,
  version INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
)

-- Token System
tokens_ledger (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  project_id UUID REFERENCES projects(id),
  delta INTEGER NOT NULL, -- positive for purchase, negative for consumption
  balance_after INTEGER NOT NULL,
  reason TEXT, -- 'purchase', 'milestone_generated', 'documentation_ai', 'feature_used'
  stripe_payment_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
)

token_packages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL, -- 'MVP Básico', 'Proyecto Estándar', etc.
  tokens_amount INTEGER NOT NULL,
  price_usd NUMERIC NOT NULL,
  recommended_milestones INTEGER,
  features TEXT[],
  is_active BOOLEAN DEFAULT TRUE
)

-- Competition Flow
competitions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  start_time TIMESTAMPTZ,
  end_time TIMESTAMPTZ,
  duration_minutes INTEGER DEFAULT 20,
  status TEXT CHECK (status IN ('pending', 'active', 'closed')),
  max_participants INTEGER DEFAULT 5,
  created_at TIMESTAMPTZ DEFAULT NOW()
)

competition_invitations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  competition_id UUID REFERENCES competitions(id) ON DELETE CASCADE,
  developer_id UUID REFERENCES users(id),
  match_score INTEGER, -- 0-100
  status TEXT CHECK (status IN ('pending', 'accepted', 'declined')),
  invited_at TIMESTAMPTZ DEFAULT NOW(),
  responded_at TIMESTAMPTZ
)

pocs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  competition_id UUID REFERENCES competitions(id) ON DELETE CASCADE,
  developer_id UUID REFERENCES users(id),
  demo_url TEXT NOT NULL,
  github_url TEXT,
  screenshots TEXT[], -- array of image URLs
  description TEXT,
  approach_notes TEXT,
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  is_winner BOOLEAN DEFAULT FALSE,
  client_rating INTEGER, -- 1-5
  client_feedback TEXT
)

-- Bounties & Milestones
bounties (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  winning_developer_id UUID REFERENCES users(id),
  amount_suggested NUMERIC NOT NULL,
  amount_final NUMERIC,
  currency TEXT DEFAULT 'USD',
  status TEXT CHECK (status IN ('pending', 'accepted', 'paid')),
  created_at TIMESTAMPTZ DEFAULT NOW()
)

milestones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  order_index INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  deliverables JSONB, -- array of deliverable items
  bounty_percentage INTEGER NOT NULL, -- % of total bounty
  status TEXT CHECK (status IN ('pending', 'in_progress', 'completed', 'approved', 'paid')),
  is_locked BOOLEAN DEFAULT TRUE,
  due_date DATE,
  completion_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
)

milestone_modifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  milestone_id UUID REFERENCES milestones(id) ON DELETE CASCADE,
  modified_by UUID REFERENCES users(id),
  modification_type TEXT, -- 'title_change', 'deliverables_change', etc.
  previous_value JSONB,
  new_value JSONB,
  reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
)

-- ⭐ NEW: Documentation System
milestone_documentation (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  milestone_id UUID REFERENCES milestones(id) ON DELETE CASCADE,
  document_type TEXT CHECK (document_type IN ('prd', 'user_stories', 'technical_specs', 'acceptance_criteria', 'api_contracts', 'validation_rules', 'edge_cases', 'testing_scenarios')),
  content JSONB NOT NULL, -- structured content
  markdown_content TEXT, -- rendered markdown
  version INTEGER NOT NULL DEFAULT 1,
  is_current BOOLEAN DEFAULT TRUE,
  generated_by_ai BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
)

ai_conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  milestone_id UUID REFERENCES milestones(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  message_type TEXT CHECK (message_type IN ('user', 'ai', 'system')),
  message_content TEXT NOT NULL,
  ai_action TEXT, -- 'refine_prd', 'add_user_story', 'simplify_specs'
  affected_documentation_ids JSONB, -- array of doc IDs modified
  created_at TIMESTAMPTZ DEFAULT NOW()
)

documentation_exports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  milestone_id UUID REFERENCES milestones(id) ON DELETE CASCADE,
  exported_by UUID REFERENCES users(id),
  export_format TEXT CHECK (export_format IN ('pdf', 'markdown', 'json')),
  export_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
)

-- Payments
payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id),
  milestone_id UUID REFERENCES milestones(id),
  payer_id UUID REFERENCES users(id),
  recipient_id UUID REFERENCES users(id),
  amount NUMERIC NOT NULL,
  payment_type TEXT CHECK (payment_type IN ('initial_deposit', 'milestone', 'token_purchase')),
  stripe_session_id TEXT,
  stripe_payment_intent_id TEXT,
  status TEXT CHECK (status IN ('pending', 'processing', 'succeeded', 'failed', 'refunded')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  paid_at TIMESTAMPTZ
)

-- Ziely for Good
sponsorships (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sponsor_id UUID REFERENCES users(id),
  tier TEXT CHECK (tier IN ('tier_1', 'tier_2', 'tier_3')), -- 10, 50, 150 devs
  dev_count INTEGER NOT NULL,
  monthly_price NUMERIC NOT NULL,
  status TEXT CHECK (status IN ('active', 'cancelled', 'expired')),
  start_date DATE NOT NULL,
  end_date DATE,
  auto_renew BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
)

sponsored_developers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sponsorship_id UUID REFERENCES sponsorships(id) ON DELETE CASCADE,
  developer_id UUID REFERENCES users(id),
  assigned_at TIMESTAMPTZ DEFAULT NOW(),
  projects_assigned INTEGER DEFAULT 0
)

impact_metrics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  developer_id UUID REFERENCES users(id),
  sponsorship_id UUID REFERENCES sponsorships(id),
  projects_won INTEGER DEFAULT 0,
  earnings_total NUMERIC DEFAULT 0,
  skills_improved TEXT[],
  month DATE NOT NULL, -- for monthly aggregation
  created_at TIMESTAMPTZ DEFAULT NOW()
)

-- Admin & QA
project_reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  reviewer_id UUID REFERENCES users(id), -- admin or QA
  review_type TEXT CHECK (review_type IN ('admin_moderation', 'qa_premium')),
  status TEXT CHECK (status IN ('pending', 'approved', 'rejected', 'needs_changes')),
  feedback TEXT,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
)

-- Notifications
notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  type TEXT NOT NULL, -- 'competition_invite', 'poc_selected', 'milestone_unlocked', 'payment_received', 'doc_generated'
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  link_url TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
)
```

### Row Level Security (RLS) Policies

- **Todos los usuarios solo ven sus propios datos**
- **Clientes ven sus proyectos y devs asignados**
- **Devs ven proyectos donde participan**
- **Admins ven todo**

---

## ✅ Criterios de Éxito

### Demo Completa E2E en Staging:
1. ✅ Cliente crea cuenta y publica reto
2. ✅ IA genera brief en < 10 segundos
3. ✅ Sistema invita top-5 devs con match score
4. ✅ Competencia de 20' se inicia, devs suben PoCs
5. ✅ Cliente ve galería comparativa de PoCs
6. ✅ Cliente selecciona ganador
7. ✅ Sistema sugiere bounty (editable)
8. ✅ **Cliente ajusta alcance con Token Scope Slider modal**
9. ✅ **Cliente edita estructura de hitos con Milestone Editor**
10. ✅ Cliente compra tokens ZLT
11. ✅ Cliente procesa depósito inicial (3%) con Stripe
12. ✅ **Primer hito se desbloquea automáticamente**
13. ✅ **Cliente presiona "Comenzar Hito con IA"**
14. ✅ **Ziely genera documentación completa en vista fullscreen 70/30**
15. ✅ **Cliente refina documentación chateando con Ziely IA**
16. ✅ **Cliente exporta documentación en MD/PDF**
17. ✅ Dev completa hito, cliente aprueba
18. ✅ Pago de hito se libera automáticamente
19. ✅ **Siguiente hito se desbloquea**
20. ✅ Sponsor compra plan Ziely for Good
21. ✅ Dashboard de impacto muestra métricas en tiempo real
22. ✅ Admin modera proyecto y asigna QA premium
23. ✅ Notificaciones email + in-app funcionando
24. ✅ Error tracking y monitoring activo

### Métricas de Performance:
- Brief IA generado en < 10 seg
- **Documentación completa generada en < 30 seg**
- Timer de competencia preciso a 1 segundo
- Pagos procesados en < 3 seg
- **Chat IA responde en < 2 seg**
- Notificaciones enviadas en < 5 seg

### Code Quality:
- TypeScript strict mode
- 80%+ test coverage en funciones críticas
- 0 vulnerabilidades críticas
- Lighthouse score > 85
- **Componentes bien modularizados (< 300 líneas por archivo)**

---

## 🚀 Stack Tecnológico Confirmado

### Frontend
- **React 18** + **TypeScript**
- **Tailwind CSS** para styling
- **React Router** para navegación
- **Lucide React** para iconos
- **Supabase Client** para auth y realtime

### Backend
- **Supabase**:
  - PostgreSQL (database)
  - Edge Functions (serverless)
  - Auth (JWT)
  - Storage (archivos)
  - Realtime (websockets)
- **Stripe** para pagos

### IA & External
- **Claude API / OpenAI** para generación IA
- **Resend / SendGrid** para emails
- **Sentry** para error tracking

### DevOps
- **GitHub Actions** para CI/CD
- **Vercel / Netlify** para hosting frontend
- **Supabase Cloud** para backend

---

## 📋 Checklist Pre-Launch

- [ ] Todos los tests E2E pasando
- [ ] Stripe en production mode configurado
- [ ] Variables de entorno de producción seteadas
- [ ] RLS policies verificadas en todas las tablas
- [ ] Rate limiting configurado en Edge Functions
- [ ] Error tracking con Sentry activo
- [ ] Backup automático de DB configurado
- [ ] Monitoring y alertas configurados
- [ ] Documentación técnica completa
- [ ] **Documentation Builder testeado con múltiples casos de uso**
- [ ] **Token Scope Slider validado con diferentes rangos**
- [ ] **Milestone Editor drag & drop funcionando en todos los navegadores**
- [ ] Demo rehearsal completado
- [ ] Plan de rollback documentado

---

## 🎯 Prioridades Post-Launch (Semana 2+)

1. **Analytics profundo**: Mixpanel/Amplitude
2. **Optimización IA**: Fine-tuning de prompts basado en feedback
3. **Mobile app**: React Native
4. **Integración GitHub**: Webhook para PRs automáticos
5. **Marketplace de templates**: Proyectos pre-configurados
6. **Sistema de reviews**: Rating de devs y clientes
7. **Gamificación**: Badges, leaderboards
8. **Referral program**: Rewards por invitar usuarios
9. **API pública**: Para integraciones externas
10. **Internacionalización**: Multi-idioma

---

**Última actualización:** $(date +%Y-%m-%d)
**Versión del Plan:** 2.0 - Includes Documentation Builder & Enhanced UX
