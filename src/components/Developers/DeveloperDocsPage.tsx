import React from 'react';
import { ArrowLeft, Github, GitBranch, Code, Shield, CheckCircle, AlertTriangle, Book, Users, Zap, Target, Award, FileText, Terminal, Settings } from 'lucide-react';
import Button from '../UI/Button';

const DeveloperDocsPage: React.FC = () => {
  const sections = [
    {
      id: 'github-integration',
      title: 'Integración con GitHub',
      icon: Github,
      content: [
        {
          subtitle: 'Configuración del Repository',
          items: [
            'Ziely crea un repository privado de GitHub para cada proyecto',
            'Serás agregado como collaborator con acceso de escritura',
            'El repository sigue la convención: ziely-[nombre-cliente]-[id-proyecto]',
            'La configuración inicial incluye README, .gitignore y estructura básica del proyecto'
          ]
        },
        {
          subtitle: 'Acceso y Permisos',
          items: [
            'El acceso al repository se otorga al asignar el proyecto',
            'Múltiples desarrolladores pueden tener acceso en proyectos colaborativos',
            'El cliente tiene acceso de solo lectura para rastrear progreso',
            'El equipo PM de Ziely tiene acceso admin para supervisión'
          ]
        }
      ]
    },
    {
      id: 'pr-rules',
      title: 'Reglas de Pull Requests',
      icon: GitBranch,
      content: [
        {
          subtitle: 'Convención de Nombres de Branches',
          items: [
            'feature/[nombre-feature] - para nuevas features',
            'fix/[descripcion-bug] - para correcciones de bugs',
            'refactor/[nombre-componente] - para refactorizar código',
            'docs/[seccion] - para actualizaciones de documentación'
          ]
        },
        {
          subtitle: 'Formato de Mensajes de Commit',
          items: [
            'Usa conventional commits: type(scope): description',
            'Types: feat, fix, docs, style, refactor, test, chore',
            'Ejemplo: "feat(auth): add Google OAuth integration"',
            'Mantén los mensajes concisos pero descriptivos'
          ]
        },
        {
          subtitle: 'Requisitos de PR',
          items: [
            'Todos los PRs deben tener un título y descripción clara',
            'Incluye screenshots para cambios de UI',
            'Enlaza al milestone o task relevante del proyecto',
            'Asegúrate de que todos los tests pasen antes de pedir review',
            'Se requiere al menos una aprobación del equipo PM de Ziely'
          ]
        }
      ]
    },
    {
      id: 'versioning',
      title: 'Reglas de Versionado',
      icon: Code,
      content: [
        {
          subtitle: 'Semantic Versioning (SemVer)',
          items: [
            'Formato: MAJOR.MINOR.PATCH (ej., 1.2.3)',
            'MAJOR: Breaking changes o lanzamientos de features mayores',
            'MINOR: Nuevas features que son backward compatible',
            'PATCH: Bug fixes y mejoras pequeñas'
          ]
        },
        {
          subtitle: 'Proceso de Release',
          items: [
            'Los version bumps son manejados por el equipo PM de Ziely',
            'Cada completitud de milestone dispara un update de versión',
            'Se crean tags para cada release',
            'Las release notes se generan automáticamente'
          ]
        },
        {
          subtitle: 'Versiones Pre-release',
          items: [
            'Versiones Alpha para testing interno: 1.0.0-alpha.1',
            'Versiones Beta para review del cliente: 1.0.0-beta.1',
            'Release candidates: 1.0.0-rc.1',
            'Releases estables no tienen sufijo: 1.0.0'
          ]
        }
      ]
    },
    {
      id: 'qa-testing',
      title: 'QA y Testing con IA',
      icon: Shield,
      content: [
        {
          subtitle: 'Testing Asistido por IA',
          items: [
            'Ziely integra herramientas de testing potenciadas por IA',
            'Generación automática de unit e integration tests',
            'Code review con IA para vulnerabilidades de seguridad',
            'Performance testing y sugerencias de optimización'
          ]
        },
        {
          subtitle: 'Roles de QA y Proceso',
          items: [
            'Ingenieros QA dedicados asignados a cada proyecto',
            'Generación de test cases asistida por IA basada en requisitos',
            'Regression testing automatizado en cada PR',
            'Testing manual para flujos de usuario complejos'
          ]
        },
        {
          subtitle: 'Requisitos de Testing',
          items: [
            'Mínimo 80% de code coverage para todas las features',
            'Unit tests para toda la business logic',
            'Integration tests para endpoints de API',
            'Tests E2E para user journeys críticos'
          ]
        }
      ]
    },
    {
      id: 'sdlc-process',
      title: 'SDLC con Asistencia de IA',
      icon: Target,
      content: [
        {
          subtitle: 'Fases del Proyecto',
          items: [
            '1. Planning: Desglose y estimaciones del proyecto generadas por IA',
            '2. Design: Review de UI/UX con sugerencias de diseño por IA',
            '3. Development: Coding asistido por IA y code review',
            '4. Testing: Testing automatizado con test cases generados por IA',
            '5. Deployment: Deployment monitoreado por IA y rollback',
            '6. Maintenance: Monitoring y alertas potenciadas por IA'
          ]
        },
        {
          subtitle: 'Integración de Herramientas IA',
          items: [
            'GitHub Copilot para code completion y sugerencias',
            'Code review potenciado por IA para best practices',
            'Generación automática de documentación',
            'Recomendaciones de optimización de performance'
          ]
        }
      ]
    },
    {
      id: 'pm-supervision',
      title: 'Supervisión y Soporte PM',
      icon: Users,
      content: [
        {
          subtitle: 'Gestión de Proyectos',
          items: [
            'PM dedicado asignado a cada proyecto',
            'Reuniones de standup diarias vía Slack/Discord',
            'Reviews de progreso semanales y tracking de milestones',
            'Comunicación con el cliente manejada por el equipo PM'
          ]
        },
        {
          subtitle: 'Proceso de Code Review',
          items: [
            'Todos los PRs son reviewed por desarrolladores senior',
            'Checks de calidad de código asistidos por IA',
            'Scanning de vulnerabilidades de seguridad',
            'Análisis de impacto en performance'
          ]
        },
        {
          subtitle: 'Canales de Soporte',
          items: [
            'Workspace de Slack para comunicación en tiempo real',
            'Office hours semanales para preguntas técnicas',
            'Wiki de documentación para problemas comunes',
            'Soporte de emergencia 24/7 para problemas críticos'
          ]
        }
      ]
    }
  ];

  const bestPractices = [
    {
      title: 'Calidad de Código',
      icon: Award,
      practices: [
        'Sigue las style guides específicas del lenguaje (ESLint, Prettier)',
        'Escribe código auto-documentado con nombres de variables claros',
        'Agrega comments para business logic compleja',
        'Mantén las functions pequeñas y enfocadas (single responsibility)'
      ]
    },
    {
      title: 'Seguridad',
      icon: Shield,
      practices: [
        'Nunca hagas commit de datos sensibles (API keys, passwords)',
        'Usa environment variables para configuración',
        'Valida todos los user inputs',
        'Sigue las guidelines de seguridad OWASP'
      ]
    },
    {
      title: 'Performance',
      icon: Zap,
      practices: [
        'Optimiza las queries de database y llamadas a API',
        'Implementa estrategias de caching apropiadas',
        'Usa lazy loading para componentes grandes',
        'Monitorea y haz profiling del performance de la aplicación'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                icon={ArrowLeft}
                onClick={() => window.history.back()}
              >
                Atrás
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Documentación para Desarrolladores</h1>
                <p className="text-gray-600">Guías, procesos y mejores prácticas</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Book className="h-5 w-5 text-emerald-500" />
              <span className="text-sm text-gray-600">Última actualización: Marzo 2024</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Table of Contents */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-8">
              <h3 className="font-semibold text-gray-900 mb-4">Tabla de Contenidos</h3>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-center space-x-2 text-sm text-gray-600 hover:text-emerald-600 transition-colors"
                  >
                    <section.icon className="h-4 w-4" />
                    <span>{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Introduction */}
            <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Bienvenido al Desarrollo en Ziely</h2>
              <p className="text-gray-700 mb-6">
                Esta documentación cubre todo lo que necesitas saber sobre desarrollar proyectos en la plataforma Ziely.
                Usamos prácticas de desarrollo modernas, herramientas asistidas por IA y workflows colaborativos para asegurar
                entregables de alta calidad para nuestros clientes.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg">
                  <Github className="h-6 w-6 text-gray-700 mb-2" />
                  <h4 className="font-semibold text-gray-900">Integración GitHub</h4>
                  <p className="text-sm text-gray-600">Desarrollo colaborativo con control de versiones</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <Zap className="h-6 w-6 text-purple-500 mb-2" />
                  <h4 className="font-semibold text-gray-900">Asistencia IA</h4>
                  <p className="text-sm text-gray-600">Code review y testing potenciado por IA</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <Users className="h-6 w-6 text-blue-500 mb-2" />
                  <h4 className="font-semibold text-gray-900">Soporte PM</h4>
                  <p className="text-sm text-gray-600">Gestión de proyectos dedicada y supervisión</p>
                </div>
              </div>
            </div>

            {/* Documentation Sections */}
            {sections.map((section) => (
              <div key={section.id} id={section.id} className="bg-white rounded-2xl shadow-sm p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                    <section.icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                </div>

                <div className="space-y-6">
                  {section.content.map((subsection, index) => (
                    <div key={index}>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">{subsection.subtitle}</h3>
                      <ul className="space-y-2">
                        {subsection.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Best Practices */}
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Mejores Prácticas</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {bestPractices.map((category, index) => (
                  <div key={index} className="border border-gray-200 rounded-xl p-6">
                    <div className="flex items-center space-x-2 mb-4">
                      <category.icon className="h-5 w-5 text-emerald-500" />
                      <h3 className="font-semibold text-gray-900">{category.title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {category.practices.map((practice, practiceIndex) => (
                        <li key={practiceIndex} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-gray-700">{practice}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & Resources */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Herramientas y Recursos Recomendados</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Terminal className="h-5 w-5 mr-2" />
                    Herramientas de Desarrollo
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• GitHub Copilot - Code completion con IA</li>
                    <li>• VS Code con extensiones de Ziely</li>
                    <li>• Docker para containerización</li>
                    <li>• Postman para testing de API</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    Asistencia IA
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• ChatGPT para resolución de problemas</li>
                    <li>• Claude para code review</li>
                    <li>• Bolt.new para prototipado rápido</li>
                    <li>• Lovable para generación de UI</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Support */}
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">¿Necesitas Ayuda?</h2>
              <p className="text-gray-700 mb-6">
                Nuestro equipo está aquí para apoyarte durante tu experiencia de desarrollo en Ziely.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" icon={Users}>
                  Unirse al Slack de Desarrolladores
                </Button>
                <Button variant="outline" icon={FileText}>
                  Enviar Ticket de Soporte
                </Button>
                <Button variant="ghost" icon={Book}>
                  Ver FAQ
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperDocsPage;