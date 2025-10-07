import React, { useState, useEffect } from 'react';
import { Eye, Clock, Star, Code, Zap, Award, ChevronRight, ExternalLink, Image, FileText, CheckCircle, UserPlus, MessageSquare } from 'lucide-react';
import Button from '../UI/Button';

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
  const [submissions, setSubmissions] = useState<PocSubmission[]>([]);
  const [selectedSubmission, setSelectedSubmission] = useState<string | null>(null);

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
    alert(`Request for improvements sent to developer ${submissionId}. They will be notified to update their PoC.`);
  };

  const handleInviteMore = () => {
    alert('Invitation sent to additional qualified developers. They will have the remaining time to submit their PoCs.');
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
          {submissions.map((submission, index) => (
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
                      onClick={() => setSelectedSubmission(selectedSubmission === submission.id ? null : submission.id)}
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
                          onClick={() => onSelectWinner(submission.id, submission)}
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
    </div>
  );
};

export default PocSubmissions;