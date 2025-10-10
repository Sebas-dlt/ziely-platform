import React, { useState, useEffect } from 'react';
import { Eye, Clock, Star, Zap, Award, ChevronRight, ExternalLink, CheckCircle, UserPlus, MessageSquare, Brain, AlertTriangle, ThumbsUp, Sparkles } from 'lucide-react';
import Button from '../UI/Button';
import { useAnalyticsContext } from '../../contexts/AnalyticsContext';
import { pocReviewService, PocReviewResult } from '../../services/prReview/PocReviewService';
import { ChatPanel } from './ChatPanel';
import { createAIChatService } from '../../services/prReview/AIChatService';
import type { AIChatService } from '../../services/prReview/AIChatService';

interface PocSubmission {
  id: string;
  developerName: string;
  encryptedName: string;
  location: string;
  rating: number;
  experience: string;
  submissionTime: Date;
  pocUrl?: string;
  images: string[];
  approach: string;
  technologies: string[];
  estimatedTimeline: string;
  keyFeatures: string[];
  isViewing: boolean;
}

interface PocSubmissionsProps {
  projectId: string;
  isProjectActive: boolean;
  projectStatus: 'poc_ready' | 'active' | 'completed';
  selectedWinner: string | null;
  onSelectWinner: (submissionId: string, pocDetails: any) => void;
}

const PocSubmissions: React.FC<PocSubmissionsProps> = ({
  projectId,
  isProjectActive,
  projectStatus,
  selectedWinner,
  onSelectWinner
}) => {
  const { analytics } = useAnalyticsContext();
  const [submissions, setSubmissions] = useState<PocSubmission[]>([]);
  const [selectedSubmission, setSelectedSubmission] = useState<string | null>(null);
  const [aiReviews, setAiReviews] = useState<Map<string, PocReviewResult>>(new Map());
  const [reviewingSubmissionId, setReviewingSubmissionId] = useState<string | null>(null);
  const [showReviewPanel, setShowReviewPanel] = useState<string | null>(null);
  
  // Chat states
  const [chatService, setChatService] = useState<AIChatService | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeChatReview, setActiveChatReview] = useState<PocReviewResult | null>(null);

  // Generate encrypted names
  const generateEncryptedName = (name: string) => {
    const firstLetter = name.charAt(0);
    const lastLetter = name.charAt(name.length - 1);
    const middle = '*'.repeat(Math.max(2, name.length - 2));
    return `${firstLetter}${middle}${lastLetter}`;
  };

  // Mock PoC submissions with real-time updates
  useEffect(() => {
    // Always show submissions once project has started (either poc_ready or active)
    if (projectStatus === 'completed') return;

    // Track page view
    analytics.trackPageView('poc_submissions', {
      projectId,
      totalSubmissions: submissions.length,
      projectStatus,
      isProjectActive
    });

    const mockSubmissions: PocSubmission[] = [
      {
        id: 'poc_001',
        developerName: 'Carlos Mendoza',
        encryptedName: generateEncryptedName('Carlos'),
        location: 'Mexico City, MX',
        rating: 4.9,
        experience: '5+ years',
        submissionTime: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
        pocUrl: 'https://figma.com/carlos-ecommerce-poc',
        images: [
          'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
          'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
        ],
        approach: 'Microservices architecture with React frontend and Node.js backend. Focus on scalability and performance.',
        technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
        estimatedTimeline: '6 weeks',
        keyFeatures: ['AI Recommendations', 'Real-time Inventory', 'Mobile-first Design', 'Payment Gateway'],
        isViewing: false
      },
      {
        id: 'poc_002',
        developerName: 'Ana Silva',
        encryptedName: generateEncryptedName('Ana'),
        location: 'São Paulo, BR',
        rating: 4.8,
        experience: '4+ years',
        submissionTime: new Date(Date.now() - 8 * 60 * 1000), // 8 minutes ago
        images: [
          'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
          'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
        ],
        approach: 'JAMstack approach with Next.js and serverless functions. Emphasis on SEO and performance optimization.',
        technologies: ['Next.js', 'TypeScript', 'Prisma', 'Vercel', 'Stripe'],
        estimatedTimeline: '5 weeks',
        keyFeatures: ['SEO Optimized', 'PWA Ready', 'Advanced Analytics', 'Multi-language'],
        isViewing: true
      },
      {
        id: 'poc_003',
        developerName: 'Diego Rodriguez',
        encryptedName: generateEncryptedName('Diego'),
        location: 'Bogotá, CO',
        rating: 4.7,
        experience: '6+ years',
        submissionTime: new Date(Date.now() - 3 * 60 * 1000), // 3 minutes ago
        pocUrl: 'https://codepen.io/diego-ecommerce-demo',
        images: [
          'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
        ],
        approach: 'Component-based architecture with Vue.js and Laravel API. Strong focus on user experience and conversion optimization.',
        technologies: ['Vue.js', 'Laravel', 'MySQL', 'AWS', 'Tailwind'],
        estimatedTimeline: '7 weeks',
        keyFeatures: ['Conversion Optimization', 'A/B Testing', 'Advanced Search', 'Social Integration'],
        isViewing: false
      }
    ];

    setSubmissions(mockSubmissions);

    // Simulate real-time viewing updates
    const viewingInterval = setInterval(() => {
      setSubmissions(prev => prev.map(submission => ({
        ...submission,
        isViewing: Math.random() > 0.7 // 30% chance of viewing
      })));
    }, 5000);

    return () => clearInterval(viewingInterval);
  }, [projectStatus, isProjectActive]);

  const formatTimeAgo = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / (1000 * 60));
    if (minutes < 1) return 'Just now';
    if (minutes === 1) return '1 minute ago';
    return `${minutes} minutes ago`;
  };

  const handleRequestImprovements = (submissionId: string) => {
    const submission = submissions.find(s => s.id === submissionId);
    
    analytics.trackUserAction('click', 'request_poc_improvements', {
      projectId,
      submissionId,
      developerId: submission?.developerName,
      submissionTime: submission?.submissionTime
    });
    
    alert(`Request for improvements sent to developer ${submissionId}. They will be notified to update their PoC.`);
  };

  const handleReviewWithAI = async (submissionId: string) => {
    const submission = submissions.find(s => s.id === submissionId);
    if (!submission) return;

    setReviewingSubmissionId(submissionId);
    
    analytics.trackUserAction('click', 'ai_review_poc', {
      projectId,
      submissionId,
      developerId: submission.developerName,
      technologies: submission.technologies
    });

    try {
      // Simular archivos del PoC (en producción vendría del repo o upload)
      const mockPocSubmission = {
        id: submissionId,
        developerId: submissionId,
        developerName: submission.developerName,
        projectId,
        files: [
          {
            path: 'src/App.tsx',
            content: `// Sample React App for E-commerce
import React from 'react';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';

function App() {
  const [cart, setCart] = useState([]);
  
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="app">
      <header>
        <h1>E-commerce Store</h1>
      </header>
      <main>
        <ProductList onAddToCart={addToCart} />
        <ShoppingCart items={cart} />
      </main>
    </div>
  );
}

export default App;`,
            size: 450
          },
          {
            path: 'src/components/ProductList.tsx',
            content: `import React, { useEffect, useState } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
}

const ProductList = ({ onAddToCart }) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // TODO: Add error handling
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div className="product-list">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <h3>{product.name}</h3>
          <p>Precio: {product.price}</p>
          <button onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;`,
            size: 680
          }
        ],
        submittedAt: submission.submissionTime,
        description: submission.approach,
        repositoryUrl: submission.pocUrl
      };

      const review = await pocReviewService.reviewPocSubmission(mockPocSubmission, {
        minScore: 70,
        maxFilesToReview: 20
      });

      setAiReviews(prev => new Map(prev).set(submissionId, review));
      setShowReviewPanel(submissionId);

      analytics.trackUserAction('click', 'ai_review_completed', {
        projectId,
        submissionId,
        score: review.score,
        issuesCount: review.issues.length,
        passedThreshold: review.passedThreshold,
        tokensUsed: review.tokensUsed,
        provider: review.provider
      });

    } catch (error) {
      console.error('❌ Error completo al revisar PoC:', error);
      
      // Determinar el mensaje de error específico
      let errorMessage = 'Error desconocido';
      let errorDetails = '';
      
      if (error instanceof Error) {
        errorMessage = error.message;
        errorDetails = error.stack || '';
        console.error('Error message:', errorMessage);
        console.error('Error stack:', errorDetails);
      }
      
      analytics.trackUserAction('error', 'ai_review_error', {
        projectId,
        submissionId,
        error: errorMessage,
        errorType: error instanceof Error ? error.constructor.name : typeof error
      });
      
      // Mostrar error más descriptivo al usuario
      if (errorMessage.includes('VITE_GEMINI_API_KEY')) {
        alert('⚠️ API Key de Gemini no configurada.\n\nAgrega VITE_GEMINI_API_KEY en tu archivo .env y reinicia el servidor.');
      } else if (errorMessage.includes('quota') || errorMessage.includes('rate limit')) {
        alert('⚠️ Límite de uso de Gemini alcanzado.\n\nEspera unos minutos o verifica tu cuenta en Google AI Studio.');
      } else if (errorMessage.includes('API key')) {
        alert('⚠️ API Key inválida.\n\nVerifica que tu VITE_GEMINI_API_KEY sea correcta en el archivo .env');
      } else {
        alert(`❌ Error al revisar PoC con Gemini AI:\n\n${errorMessage}\n\nRevisa la consola del navegador (F12) para más detalles.`);
      }
    } finally {
      setReviewingSubmissionId(null);
    }
  };

  // Initialize chat service on mount
  useEffect(() => {
    const service = createAIChatService();
    if (service) {
      setChatService(service);
      console.log('✅ Chat service initialized');
    } else {
      console.warn('⚠️ Chat service could not be initialized (missing API key)');
    }
  }, []);

  // Handle opening chat for a review
  const handleOpenChat = (submissionId: string) => {
    const review = aiReviews.get(submissionId);
    if (!review || !chatService) {
      alert('⚠️ Primero debes realizar un AI Review para poder chatear sobre los resultados.');
      return;
    }

    setActiveChatReview(review);
    setIsChatOpen(true);

    analytics.trackUserAction('click', 'open_ai_chat', {
      projectId,
      submissionId,
      reviewScore: review.score,
      issuesCount: review.issues.length
    });
  };

  const handleCloseChat = () => {
    setIsChatOpen(false);
    
    analytics.trackUserAction('click', 'close_ai_chat', {
      projectId,
      timestamp: Date.now()
    });
  };

  const handleInviteMore = () => {
    analytics.trackUserAction('click', 'invite_more_developers', {
      projectId,
      currentSubmissions: submissions.length,
      timestamp: Date.now()
    });
    
    alert('Invitation sent to additional qualified developers. They will have the remaining time to submit their PoCs.');
  };

  const handleViewPoc = (submissionId: string) => {
    const submission = submissions.find(s => s.id === submissionId);
    const isCurrentlySelected = selectedSubmission === submissionId;
    
    analytics.trackUserAction('click', isCurrentlySelected ? 'hide_poc_details' : 'view_poc', {
      projectId,
      submissionId,
      developerId: submission?.developerName,
      viewerType: 'client',
      submissionIndex: submissions.findIndex(s => s.id === submissionId),
      technologies: submission?.technologies
    });
    
    setSelectedSubmission(isCurrentlySelected ? null : submissionId);
  };

  const handleSelectWinner = (submissionId: string) => {
    const submission = submissions.find(s => s.id === submissionId);
    
    analytics.trackConversion('winner_selection', undefined, {
      projectId,
      submissionId,
      developerId: submission?.developerName,
      totalSubmissions: submissions.length,
      submissionRating: submission?.rating,
      technologies: submission?.technologies,
      estimatedTimeline: submission?.estimatedTimeline
    });
    
    onSelectWinner(submissionId, submission);
  };

  // Show message when project is active but before PoC phase started
  if (isProjectActive && submissions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-8 w-8" />
        </div>
        <h4 className="text-lg font-semibold text-gray-900 mb-2">
          Proyecto Activo
        </h4>
        <p className="text-gray-600">
          Tu desarrollador seleccionado está trabajando en la implementación completa del proyecto.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <Eye className="h-5 w-5 mr-2 text-purple-500" />
          PoC Submissions ({submissions.length}/5)
        </h3>
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>Live submissions</span>
          </div>
        </div>
      </div>

      {submissions.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Clock className="h-6 w-6 text-gray-400" />
          </div>
          <p className="text-gray-600">Waiting for developer submissions...</p>
          <p className="text-gray-500 text-sm mt-1">Developers have 20 minutes to submit their PoCs</p>
        </div>
      ) : (
        <div className="space-y-6">
          {submissions.map((submission) => (
            <div
              key={submission.id}
              className={`border-2 rounded-xl p-6 transition-all duration-300 hover:shadow-lg relative ${
                selectedWinner === submission.id
                  ? 'border-emerald-500 bg-emerald-50 shadow-lg'
                  : selectedSubmission === submission.id
                  ? 'border-emerald-300 bg-emerald-50/50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {selectedWinner === submission.id && (
                <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                  <CheckCircle className="h-3 w-3" />
                  <span>SELECTED</span>
                </div>
              )}
              {/* Developer Info */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {submission.encryptedName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-semibold text-gray-900">{submission.encryptedName}</h4>
                      {submission.isViewing && (
                        <div className="flex items-center space-x-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span>Viewing</span>
                        </div>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm">{submission.location}</p>
                    <div className="flex items-center space-x-3 mt-1">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < Math.floor(submission.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-xs text-gray-600 ml-1">{submission.rating}</span>
                      </div>
                      <span className="text-xs text-gray-500">{submission.experience}</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-sm text-gray-500">Submitted</div>
                  <div className="text-sm font-medium text-gray-700">
                    {formatTimeAgo(submission.submissionTime)}
                  </div>
                </div>
              </div>

              {/* PoC Content */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Images/Visual */}
                <div>
                  <h5 className="font-medium text-gray-900 mb-3">Visual PoC</h5>
                  <div className="grid grid-cols-2 gap-3">
                    {submission.images.map((image, idx) => (
                      <div key={idx} className="relative group">
                        <img
                          src={image}
                          alt={`PoC ${idx + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-lg flex items-center justify-center">
                          <Eye className="h-5 w-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {submission.pocUrl && (
                    <div className="mt-3">
                      <a
                        href={submission.pocUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 text-sm font-medium"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>View Live Demo</span>
                      </a>
                    </div>
                  )}
                </div>

                {/* Technical Details */}
                <div>
                  <h5 className="font-medium text-gray-900 mb-3">Technical Approach</h5>
                  <p className="text-gray-700 text-sm mb-4">{submission.approach}</p>
                  
                  <div className="space-y-3">
                    <div>
                      <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">Technologies</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {submission.technologies.map((tech, idx) => (
                          <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">Timeline</span>
                      <p className="text-sm text-gray-700 mt-1">{submission.estimatedTimeline}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Features */}
              <div className="mt-4">
                <h5 className="font-medium text-gray-900 mb-2">Key Features Highlighted</h5>
                <div className="grid grid-cols-2 gap-2">
                  {submission.keyFeatures.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-sm">
                      <Zap className="h-3 w-3 text-emerald-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleViewPoc(submission.id)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      {selectedSubmission === submission.id ? 'Hide Details' : 'View Details'}
                    </button>
                    {submission.pocUrl && (
                      <a
                        href={submission.pocUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-600 hover:text-emerald-700 text-sm font-medium"
                      >
                        Live Demo
                      </a>
                    )}
                    {/* AI Review Button */}
                    <button
                      onClick={() => handleReviewWithAI(submission.id)}
                      disabled={reviewingSubmissionId === submission.id}
                      className="flex items-center space-x-1 text-purple-600 hover:text-purple-700 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Brain className="h-4 w-4" />
                      <span>
                        {reviewingSubmissionId === submission.id ? 'Reviewing...' : 'AI Review'}
                      </span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {selectedWinner !== submission.id && (
                      <>
                        <Button
                          variant="secondary"
                          size="sm"
                          icon={MessageSquare}
                          onClick={() => handleRequestImprovements(submission.id)}
                          className="text-xs"
                        >
                          Request Changes
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          icon={CheckCircle}
                          onClick={() => handleSelectWinner(submission.id)}
                          className="bg-emerald-500 hover:bg-emerald-600"
                        >
                          Approve PoC
                        </Button>
                      </>
                    )}
                    {selectedWinner === submission.id && (
                      <div className="text-sm font-medium text-emerald-700 flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4" />
                        <span>Approved - Ready for payment</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* AI Review Panel */}
              {showReviewPanel === submission.id && aiReviews.has(submission.id) && (
                <div className="mt-4 bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-xl p-6">
                  {(() => {
                    const review = aiReviews.get(submission.id)!;
                    const getSeverityColor = (severity: string) => {
                      switch (severity) {
                        case 'critical': return 'bg-red-100 text-red-800 border-red-300';
                        case 'high': return 'bg-orange-100 text-orange-800 border-orange-300';
                        case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
                        case 'low': return 'bg-blue-100 text-blue-800 border-blue-300';
                        default: return 'bg-gray-100 text-gray-800 border-gray-300';
                      }
                    };

                    const getScoreColor = (score: number) => {
                      if (score >= 80) return 'text-emerald-600';
                      if (score >= 60) return 'text-yellow-600';
                      return 'text-red-600';
                    };

                    const getScoreLabel = (score: number) => {
                      if (score >= 90) return 'Excellent';
                      if (score >= 80) return 'Good';
                      if (score >= 70) return 'Fair';
                      if (score >= 60) return 'Needs Improvement';
                      return 'Poor';
                    };

                    return (
                      <>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                              <Brain className="h-6 w-6 text-white" />
                            </div>
                            <div>
                              <h5 className="font-semibold text-purple-900">Revisión con IA</h5>
                              <p className="text-sm text-purple-700">
                                Powered by Google Gemini 2.5 Pro
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => setShowReviewPanel(null)}
                            className="text-purple-600 hover:text-purple-800 text-sm font-medium"
                          >
                            Ocultar Revisión
                          </button>
                        </div>

                        {/* Overall Score */}
                        <div className="bg-white rounded-lg p-4 mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-700">Overall Quality Score</span>
                            <span className={`text-2xl font-bold ${getScoreColor(review.score)}`}>
                              {review.score}/100
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                            <div
                              className={`h-3 rounded-full transition-all duration-500 ${
                                review.score >= 80 ? 'bg-emerald-500' :
                                review.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${review.score}%` }}
                            ></div>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-600">{getScoreLabel(review.score)}</span>
                            {review.passedThreshold ? (
                              <span className="flex items-center text-emerald-600 font-medium">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Passed Threshold
                              </span>
                            ) : (
                              <span className="flex items-center text-orange-600 font-medium">
                                <AlertTriangle className="h-3 w-3 mr-1" />
                                Below Threshold
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Summary */}
                        <div className="bg-white rounded-lg p-4 mb-4">
                          <h6 className="font-semibold text-gray-900 mb-2">Summary</h6>
                          <p className="text-sm text-gray-700">{review.summary}</p>
                        </div>

                        {/* Issues */}
                        {review.issues.length > 0 && (
                          <div className="bg-white rounded-lg p-4 mb-4">
                            <div className="flex items-center justify-between mb-3">
                              <h6 className="font-semibold text-gray-900">Issues Found ({review.issues.length})</h6>
                              {review.estimatedEffort && (
                                <span className="text-xs text-gray-600">
                                  Est. effort: {review.estimatedEffort}
                                </span>
                              )}
                            </div>
                            <div className="space-y-3 max-h-64 overflow-y-auto">
                              {review.issues.map((issue, idx) => (
                                <div key={idx} className="border-l-4 pl-3 py-2 rounded-r" 
                                     style={{borderColor: 
                                       issue.severity === 'critical' ? '#dc2626' :
                                       issue.severity === 'high' ? '#ea580c' :
                                       issue.severity === 'medium' ? '#ca8a04' : '#3b82f6'
                                     }}>
                                  <div className="flex items-start justify-between mb-1">
                                    <div className="flex items-center space-x-2">
                                      <span className={`px-2 py-0.5 rounded text-xs font-medium border ${getSeverityColor(issue.severity)}`}>
                                        {issue.severity.toUpperCase()}
                                      </span>
                                      <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs">
                                        {issue.type}
                                      </span>
                                    </div>
                                    <span className="text-xs text-gray-500">{issue.file}</span>
                                  </div>
                                  <p className="text-sm text-gray-800 font-medium mb-1">{issue.message}</p>
                                  {issue.suggestion && (
                                    <p className="text-sm text-gray-600 italic">💡 {issue.suggestion}</p>
                                  )}
                                  {issue.line && (
                                    <p className="text-xs text-gray-500 mt-1">Line {issue.line}</p>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Strengths */}
                        {review.strengths.length > 0 && (
                          <div className="bg-white rounded-lg p-4 mb-4">
                            <h6 className="font-semibold text-gray-900 mb-3 flex items-center">
                              <ThumbsUp className="h-4 w-4 mr-2 text-emerald-500" />
                              Strengths
                            </h6>
                            <ul className="space-y-2">
                              {review.strengths.map((strength, idx) => (
                                <li key={idx} className="flex items-start text-sm text-gray-700">
                                  <Sparkles className="h-4 w-4 text-emerald-500 mr-2 flex-shrink-0 mt-0.5" />
                                  <span>{strength}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Recommendations */}
                        {review.recommendations.length > 0 && (
                          <div className="bg-white rounded-lg p-4">
                            <h6 className="font-semibold text-gray-900 mb-3">Recommendations</h6>
                            <ul className="space-y-2">
                              {review.recommendations.map((rec, idx) => (
                                <li key={idx} className="flex items-start text-sm text-gray-700">
                                  <ChevronRight className="h-4 w-4 text-purple-500 mr-2 flex-shrink-0 mt-0.5" />
                                  <span>{rec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Chat with AI Button */}
                        <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-4 mt-4">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h6 className="font-semibold text-purple-900 mb-1">
                                💬 ¿Tienes preguntas sobre el review?
                              </h6>
                              <p className="text-sm text-purple-700">
                                Chatea con la IA para obtener explicaciones detalladas sobre los issues, 
                                mejores prácticas y sugerencias personalizadas.
                              </p>
                            </div>
                            <button
                              onClick={() => handleOpenChat(submission.id)}
                              className="ml-4 px-6 py-3 bg-gradient-to-br from-purple-500 to-blue-500 text-white rounded-xl hover:from-purple-600 hover:to-blue-600 transition-all flex items-center gap-2 font-medium shadow-lg hover:shadow-xl"
                            >
                              <MessageSquare className="h-5 w-5" />
                              Abrir Chat
                            </button>
                          </div>
                        </div>

                        {/* Metadata */}
                        <div className="mt-4 pt-4 border-t border-purple-200 flex items-center justify-between text-xs text-purple-700">
                          <span>Revisado el {new Date(review.reviewedAt).toLocaleString()}</span>
                          {review.tokensUsed && (
                            <span>{review.tokensUsed.toLocaleString()} tokens utilizados</span>
                          )}
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}

              {/* Expanded Details */}
              {selectedSubmission === submission.id && (
                <div className="mt-4 pt-4 border-t border-gray-200 bg-gray-50 -mx-6 -mb-6 px-6 pb-6 rounded-b-xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h6 className="font-medium text-gray-900 mb-2">Developer Profile</h6>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Experience:</span>
                          <span className="font-medium">{submission.experience}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Rating:</span>
                          <span className="font-medium">{submission.rating}/5.0</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Location:</span>
                          <span className="font-medium">{submission.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h6 className="font-medium text-gray-900 mb-2">Submission Details</h6>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Submitted:</span>
                          <span className="font-medium">{formatTimeAgo(submission.submissionTime)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Images:</span>
                          <span className="font-medium">{submission.images.length} files</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Demo:</span>
                          <span className="font-medium">{submission.pocUrl ? 'Available' : 'Images only'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Competition Status */}
      {submissions.length > 0 && (
        <div className="mt-6 space-y-4">
          <div className="bg-blue-50 p-4 rounded-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-blue-900">Competition Status</span>
              </div>
              <div className="text-sm text-blue-700">
                {submissions.length}/5 submissions received
              </div>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(submissions.length / 5) * 100}%` }}
              ></div>
            </div>
          </div>

          {!selectedWinner && projectStatus === 'poc_ready' && (
            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl">
              <div className="flex items-start space-x-3">
                <UserPlus className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-semibold text-emerald-900 mb-1">Need More Options?</h4>
                  <p className="text-sm text-emerald-700 mb-3">
                    Invite additional pre-vetted developers to submit their PoCs during the remaining time.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={UserPlus}
                    onClick={handleInviteMore}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    Invite More Developers
                  </Button>
                </div>
              </div>
            </div>
          )}

          {selectedWinner && (
            <div className="bg-emerald-50 border-2 border-emerald-300 p-4 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-emerald-900">PoC Approved!</h4>
                  <p className="text-sm text-emerald-700">
                    Complete payment to start full development with your selected developer.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* AI Chat Panel */}
      <ChatPanel
        isOpen={isChatOpen}
        onClose={handleCloseChat}
        chatService={chatService}
        reviewResult={activeChatReview}
      />
    </div>
  );
};

export default PocSubmissions;