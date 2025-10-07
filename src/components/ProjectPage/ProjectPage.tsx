import React, { useState } from 'react';
import { ArrowLeft, Target, DollarSign, Clock, Users, CheckCircle, Star, Calendar, Code, Zap, Settings, HelpCircle, FileText, MessageCircle, CircleUser as UserCircle, Plus, Minus, Eye } from 'lucide-react';
import Button from '../UI/Button';
import ProjectProgressBar from './ProjectProgressBar';
import ProjectOverview from './ProjectOverview';
import ProjectBrief from './ProjectBrief';
import ProjectRequirements from './ProjectRequirements';
import ProjectImplementation from './ProjectImplementation';
import ProjectMilestones from './ProjectMilestones';
import ProjectAIAssistant from './ProjectAIAssistant';
import PaymentModal from './PaymentModal';
import PocSubmissions from './PocSubmissions';
import MilestoneDocumentationBuilder from './MilestoneDocumentationBuilder';

interface ProjectPageProps {
  projectId: string;
}

interface Milestone {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  status: 'pending' | 'in_progress' | 'completed' | 'approved' | 'paid';
  bountyPercentage: number;
  paymentStatus: 'pending' | 'paid';
  dueDate: string;
  completionDate?: string;
  isLocked?: boolean;
  orderIndex?: number;
}

const ProjectPage: React.FC<ProjectPageProps> = ({ projectId }) => {
  // Mock project data - in real app, this would be fetched from API based on projectId
  const projectData = {
    title: "E-commerce Platform with AI Recommendations",
    description: "A modern e-commerce platform with AI-powered product recommendations, real-time inventory management, and advanced analytics dashboard.",
    bounty: 8500,
    tokens: 35,
    status: 'poc_ready' as const, // 'poc_ready' | 'active' | 'completed'
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker"],
    features: [
      "AI-powered product recommendations",
      "Real-time inventory management",
      "Advanced analytics dashboard",
      "Multi-vendor marketplace",
      "Payment gateway integration",
      "Mobile-responsive design"
    ],
    pocImages: [
      "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    estimatedDuration: "6-8 weeks",
    complexity: "High",
    aiAnalysis: {
      keyQuestions: [
        {
          id: "1",
          question: "What payment gateways should be integrated?",
          options: ["Stripe", "PayPal", "Square", "Custom"],
          selected: "Stripe"
        },
        {
          id: "2", 
          question: "What AI model should power the recommendations?",
          options: ["OpenAI GPT", "Custom ML Model", "AWS Personalize", "Google AI"],
          selected: "Custom ML Model"
        },
        {
          id: "3",
          question: "What level of real-time features are needed?",
          options: ["Basic", "Advanced", "Enterprise"],
          selected: "Advanced"
        }
      ]
    },
    advancedRequirements: [
      {
        id: "1",
        title: "WCAG 2.1 AA Compliance",
        description: "Full accessibility compliance for all user interfaces",
        priority: "high"
      },
      {
        id: "2",
        title: "PWA Implementation",
        description: "Progressive Web App with offline capabilities",
        priority: "medium"
      },
      {
        id: "3",
        title: "TypeScript Strict Mode",
        description: "100% TypeScript coverage with strict type checking",
        priority: "high"
      },
      {
        id: "4",
        title: "Performance Budget",
        description: "Page load times under 2 seconds, Lighthouse score 90+",
        priority: "high"
      },
      {
        id: "5",
        title: "Security Standards",
        description: "OWASP Top 10 compliance, security headers, input validation",
        priority: "critical"
      },
      {
        id: "6",
        title: "Testing Coverage",
        description: "90% unit test coverage, E2E testing with Playwright",
        priority: "high"
      },
      {
        id: "7",
        title: "Documentation",
        description: "Complete API documentation, user guides, deployment docs",
        priority: "medium"
      }
    ],
    implementationGuide: {
      architecture: "Microservices architecture with React frontend, Node.js backend, PostgreSQL database, and Redis caching layer.",
      frontend: "React 18 with TypeScript, Tailwind CSS, React Query for state management, and Vite for build tooling.",
      backend: "Node.js with Express, TypeScript, Prisma ORM, JWT authentication, and comprehensive API documentation.",
      database: "PostgreSQL with optimized schemas, indexes, and backup strategies. Redis for session management and caching.",
      security: "HTTPS enforcement, CORS configuration, rate limiting, input validation, and secure authentication flows.",
      performance: "Code splitting, lazy loading, image optimization, CDN integration, and performance monitoring.",
      testing: "Jest for unit tests, React Testing Library for component tests, and Playwright for E2E testing.",
      deployment: "Docker containerization, CI/CD pipelines, staging environments, and production monitoring."
    },
    milestones: [
      {
        id: "1",
        title: "Project Setup & Architecture",
        description: "Initial project setup, architecture design, and development environment configuration",
        deliverables: [
          "Project repository setup",
          "Development environment configuration",
          "Architecture documentation",
          "Initial UI/UX wireframes"
        ],
        status: 'pending' as const,
        bountyPercentage: 25,
        paymentStatus: 'pending' as const,
        dueDate: "2024-02-15"
      },
      {
        id: "2",
        title: "Core Features Development",
        description: "Implementation of core e-commerce functionality and user authentication",
        deliverables: [
          "User authentication system",
          "Product catalog management",
          "Shopping cart functionality",
          "Basic payment integration"
        ],
        status: 'pending' as const,
        bountyPercentage: 30,
        paymentStatus: 'pending' as const,
        dueDate: "2024-03-01"
      },
      {
        id: "3",
        title: "AI Recommendations & Advanced Features",
        description: "AI-powered recommendations, inventory management, and analytics dashboard",
        deliverables: [
          "AI recommendation engine",
          "Real-time inventory system",
          "Analytics dashboard",
          "Admin panel functionality"
        ],
        status: 'pending' as const,
        bountyPercentage: 35,
        paymentStatus: 'pending' as const,
        dueDate: "2024-03-15"
      },
      {
        id: "4",
        title: "Testing, Optimization & Deployment",
        description: "Comprehensive testing, performance optimization, and production deployment",
        deliverables: [
          "Complete test suite",
          "Performance optimization",
          "Production deployment",
          "Documentation and handover"
        ],
        status: 'pending' as const,
        bountyPercentage: 10,
        paymentStatus: 'pending' as const,
        dueDate: "2024-03-30"
      }
    ]
  };

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [projectStarted, setProjectStarted] = useState(false);
  const [activeTab, setActiveTab] = useState(projectData.status === 'poc_ready' ? 'poc-submissions' : 'overview');
  const [bountyAmount, setBountyAmount] = useState(projectData.bounty);
  const [tokens, setTokens] = useState(projectData.tokens);
  const [projectStatus, setProjectStatus] = useState<'poc_ready' | 'active' | 'completed'>(projectData.status);
  const [selectedPocWinner, setSelectedPocWinner] = useState<string | null>(null);
  const [selectedPocDetails, setSelectedPocDetails] = useState<any>(null);
  const [milestones, setMilestones] = useState<Milestone[]>(projectData.milestones);
  const [currentMilestoneForDoc, setCurrentMilestoneForDoc] = useState<Milestone | null>(null);

  const handleTimeUp = () => {
    console.log('PoC competition time is up!');
    // In real implementation, this would close the competition
    alert('PoC Competition has ended! No more submissions accepted.');
  };

  const tabs = [
    { id: 'overview', label: 'Resumen', icon: Target },
    { id: 'brief', label: 'Brief del Proyecto', icon: FileText },
    { id: 'requirements', label: 'Requisitos', icon: Settings },
    { id: 'implementation', label: 'Documentación', icon: Code },
    { id: 'poc-submissions', label: 'Propuestas PoC', icon: Eye },
    { id: 'milestones', label: 'Hitos y Pagos', icon: CheckCircle },
    { id: 'pm-agent', label: 'Agente PM', icon: UserCircle }
  ];

  // ZLT to USD conversion rate (per million tokens)
  const ZLT_TO_USD_RATE_PER_MILLION = 10;
  const usdValueTokens = projectData.tokens * ZLT_TO_USD_RATE_PER_MILLION;
  const totalProjectValue = usdValueTokens + bountyAmount;
  const initialDeposit = Math.round(totalProjectValue * 0.03);

  const isProjectActive = projectStatus === 'active';

  const getTokenScope = (tokens: number) => {
    if (tokens <= 10) return {
      level: 'MVP Básico',
      features: ['Funcionalidad core', 'UI básica', 'Testing básico'],
      timeline: '1-2 semanas',
      devs: '1-2 desarrolladores',
      qa: 'QA básico',
      support: 'Soporte estándar'
    };
    if (tokens <= 30) return {
      level: 'Proyecto Estándar',
      features: ['Funcionalidad completa', 'UI/UX pulida', 'Testing completo', 'Documentación'],
      timeline: '2-4 semanas',
      devs: '2-3 desarrolladores',
      qa: 'QA completo',
      support: 'Soporte prioritario'
    };
    if (tokens <= 50) return {
      level: 'Proyecto Avanzado',
      features: ['Features avanzadas', 'QA experto', 'Optimización', 'Integración CI/CD', 'Soporte técnico'],
      timeline: '4-6 semanas',
      devs: '3-4 desarrolladores',
      qa: 'QA + Expert Review',
      support: 'Soporte premium'
    };
    return {
      level: 'Proyecto Enterprise',
      features: ['Solución completa', 'Arquitectura escalable', 'QA + Expert Board', 'Mentoring AI', 'Soporte premium'],
      timeline: '6-8 semanas',
      devs: '4-6 desarrolladores',
      qa: 'Expert Board + QA',
      support: 'Soporte 24/7'
    };
  };

  const handleStartProject = () => {
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    // Close payment modal first
    setShowPaymentModal(false);

    // Update project status to active
    setProjectStatus('active');
    setProjectStarted(true);

    // Desbloquear el primer hito automáticamente
    const updatedMilestones = milestones.map((m, idx) => {
      if (idx === 0) {
        return { ...m, isLocked: false };
      }
      return m;
    });
    setMilestones(updatedMilestones);

    // Cambiar a la pestaña de hitos para mostrar el progreso
    setActiveTab('milestones');

    console.log('Project activated successfully! First milestone unlocked.');
  };

  const handleIncreaseBounty = (amount: number) => {
    setBountyAmount(prev => Math.min(prev + amount, 15000));
  };

  const handleDecreaseBounty = (amount: number) => {
    setBountyAmount(prev => Math.max(prev - amount, 3000));
  };

  const handleApproveMilestone = (milestoneId: string) => {
    console.log(`Approving milestone ${milestoneId}`);
    // Handle milestone approval
  };

  const handlePayMilestone = (milestoneId: string, amount: number) => {
    console.log(`Paying milestone ${milestoneId}: $${amount}`);
    // Handle milestone payment
    alert(`Payment of $${amount} for milestone ${milestoneId} would be processed here.`);
  };

  const handleSelectWinner = (submissionId: string, pocDetails: any) => {
    setSelectedPocWinner(submissionId);
    setSelectedPocDetails(pocDetails);
    console.log(`Selected winner: ${submissionId}`, pocDetails);
  };

  const handleTokensChange = (newTokens: number) => {
    setTokens(newTokens);
  };

  const handleMilestonesUpdate = (updatedMilestones: Milestone[]) => {
    setMilestones(updatedMilestones);
  };

  const handleBeginMilestone = (milestoneId: string) => {
    const milestone = milestones.find(m => m.id === milestoneId);
    if (milestone) {
      setCurrentMilestoneForDoc(milestone);
    }
  };

  const handleBackFromDocBuilder = () => {
    setCurrentMilestoneForDoc(null);
  };

  const scope = getTokenScope(tokens);

  if (currentMilestoneForDoc) {
    return (
      <MilestoneDocumentationBuilder
        milestone={currentMilestoneForDoc}
        projectId={projectId}
        onBack={handleBackFromDocBuilder}
        onSave={(documentation) => {
          console.log('Documentation saved:', documentation);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{projectData.title}</h1>
                <p className="text-gray-600">Project #{projectId.toUpperCase()}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                {isProjectActive ? 'Activo' : 'PoC Listo'}
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Valor Total del Proyecto</div>
                <div className="text-xl font-bold text-gray-900">
                  ${totalProjectValue.toLocaleString()} USD
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar - Only show when project is in PoC phase */}
      <ProjectProgressBar 
        projectStatus={projectStatus}
        timeRemaining={20 * 60} // 20 minutes
        maxDevelopers={5}
        onTimeUp={handleTimeUp}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 lg:gap-8">
          {/* Sidebar */}
          <div className="xl:col-span-1 order-2 xl:order-1 space-y-4 lg:space-y-6">
            {/* Project Scope */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Alcance del Proyecto</h3>
              
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-emerald-500 mb-1">
                  {tokens}M ZLT
                </div>
                <div className="text-sm text-gray-600">{scope.level}</div>
                <div className="text-xs text-gray-500 mt-1">
                  ${tokens * 10} USD value
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Timeline:</span>
                  <span className="font-medium">{scope.timeline}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Desarrolladores:</span>
                  <span className="font-medium">{scope.devs}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">QA Level:</span>
                  <span className="font-medium">{scope.qa}</span>
                </div>
              </div>
            </div>

            {/* Bounty Adjustment */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Ajustar Recompensa</h3>
              
              <div className="text-center mb-4">
                <div className="text-2xl font-bold text-emerald-600 mb-2">
                  ${bountyAmount.toLocaleString()}
                </div>
                
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <button
                    onClick={() => handleDecreaseBounty(500)}
                    className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center hover:bg-red-200 transition-colors"
                    disabled={bountyAmount <= 3000}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  
                  <button
                    onClick={() => handleIncreaseBounty(500)}
                    className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center hover:bg-emerald-200 transition-colors"
                    disabled={bountyAmount >= 15000}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                
                <input
                  type="range"
                  min="3000"
                  max="15000"
                  step="500"
                  value={bountyAmount}
                  onChange={(e) => setBountyAmount(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>$3K</span>
                  <span>$15K</span>
                </div>
              </div>
            </div>

            {/* Payment Summary */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumen de Pago</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Tokens ({tokens}M ZLT):</span>
                  <span className="font-medium">${tokens * 10}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Bounty:</span>
                  <span className="font-medium">${bountyAmount.toLocaleString()}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex items-center justify-between">
                  <span className="font-medium text-gray-900">Total:</span>
                  <span className="font-bold text-lg">${totalProjectValue.toLocaleString()}</span>
                </div>
                
                <div className="bg-emerald-50 p-3 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-emerald-700">Initial deposit (3%):</span>
                    <span className="font-bold text-emerald-600">${initialDeposit}</span>
                  </div>
                </div>
              </div>

              {!isProjectActive && projectStatus === 'poc_ready' && (
                <div className="mt-6">
                  {selectedPocWinner && selectedPocDetails && (
                    <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-emerald-800 uppercase">Developer Seleccionado</span>
                        <CheckCircle className="h-4 w-4 text-emerald-600" />
                      </div>
                      <p className="text-sm font-semibold text-emerald-900">{selectedPocDetails.encryptedName}</p>
                      <p className="text-xs text-emerald-700">{selectedPocDetails.location}</p>
                    </div>
                  )}
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={handleStartProject}
                    disabled={!selectedPocWinner}
                  >
                    {selectedPocWinner ? 'Aprobar PoC e Iniciar Proyecto' : 'Selecciona un PoC para Continuar'}
                  </Button>
                  {!selectedPocWinner && (
                    <p className="text-xs text-gray-500 text-center mt-2">
                      Debes revisar las propuestas PoC y seleccionar tu desarrollador preferido antes de proceder al pago.
                    </p>
                  )}
                </div>
              )}
              {isProjectActive && (
                <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-emerald-600" />
                    <span className="text-sm font-semibold text-emerald-900">Proyecto Activo</span>
                  </div>
                  <p className="text-xs text-emerald-700">
                    El desarrollo completo está en progreso con tu desarrollador seleccionado.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="xl:col-span-3 order-1 xl:order-2">
            <div className="w-full">
                {/* Tabs */}
                <div className="bg-white rounded-2xl shadow-sm mb-6">
                  <div className="border-b border-gray-100">
                    <nav className="flex px-4 sm:px-6 overflow-x-auto scrollbar-hide" aria-label="Tabs">
                      {tabs.map((tab) => {
                        const isActive = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`group relative flex-shrink-0 py-4 px-3 sm:px-4 font-medium text-sm transition-all duration-200 ${
                              isActive
                                ? 'text-emerald-600'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                          >
                            <div className="flex flex-col items-center space-y-1.5">
                              <div className={`flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200 ${
                                isActive
                                  ? 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/30'
                                  : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200 group-hover:text-gray-700'
                              }`}>
                                <tab.icon className="h-4 w-4" />
                              </div>
                              <span className="text-xs font-medium whitespace-nowrap">{tab.label}</span>
                            </div>
                            {isActive && (
                              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" />
                            )}
                          </button>
                        );
                      })}
                    </nav>
                  </div>

                  {/* Tab Content */}
                  <div className="p-4 sm:p-6">
                    {activeTab === 'overview' && (
                      <ProjectOverview projectData={projectData} />
                    )}

                    {activeTab === 'brief' && (
                      <ProjectBrief projectData={projectData} />
                    )}

                    {activeTab === 'requirements' && (
                      <ProjectRequirements
                        projectData={projectData}
                        isProjectActive={isProjectActive}
                        onStartProject={handleStartProject}
                      />
                    )}

                    {activeTab === 'implementation' && (
                      <ProjectImplementation
                        projectData={projectData}
                        isProjectActive={isProjectActive}
                        onStartProject={handleStartProject}
                      />
                    )}

                    {activeTab === 'poc-submissions' && (
                      <PocSubmissions
                        projectId={projectId}
                        isProjectActive={isProjectActive}
                        projectStatus={projectStatus}
                        selectedWinner={selectedPocWinner}
                        onSelectWinner={handleSelectWinner}
                      />
                    )}

                    {activeTab === 'milestones' && (
                      <ProjectMilestones
                        milestones={milestones}
                        totalBounty={bountyAmount}
                        tokens={tokens}
                        isProjectActive={isProjectActive}
                        onApproveMilestone={handleApproveMilestone}
                        onPayMilestone={handlePayMilestone}
                        onBeginMilestone={handleBeginMilestone}
                        onIncreaseBounty={handleIncreaseBounty}
                        onDecreaseBounty={handleDecreaseBounty}
                        onTokensChange={handleTokensChange}
                        onMilestonesUpdate={handleMilestonesUpdate}
                        onStartProject={handleStartProject}
                      />
                    )}

                    {activeTab === 'pm-agent' && (
                      <ProjectAIAssistant
                        projectId={projectId}
                        isProjectActive={isProjectActive}
                        onStartProject={handleStartProject}
                      />
                    )}
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        projectData={projectData}
        totalAmount={totalProjectValue}
        initialDeposit={initialDeposit}
        selectedPocDetails={selectedPocDetails}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default ProjectPage;