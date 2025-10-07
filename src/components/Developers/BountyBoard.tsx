import React, { useState } from 'react';
import { Search, Filter, Clock, DollarSign, Users, Code, Target, Star, Eye, ArrowRight, Zap, Award, AlertCircle, CheckCircle } from 'lucide-react';
import Button from '../UI/Button';
import TakeProjectModal from './TakeProjectModal';

const BountyBoard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mock bounty data
  const bounties = [
    {
      id: 'bounty_001',
      title: 'E-commerce Mobile App',
      description: 'Build a React Native e-commerce app with payment integration, user authentication, and product catalog.',
      client: 'RetailCorp',
      tokens: 400,
      bounty: 6500,
      timeLimit: '20 minutes',
      complexity: 'Medium-High',
      technologies: ['React Native', 'Node.js', 'Stripe', 'MongoDB'],
      developersApplied: 2,
      maxDevelopers: 5,
      postedDate: '2024-03-15',
      deadline: '2024-03-20',
      priority: 'high',
      requirements: [
        'User registration and authentication',
        'Product catalog with search and filters',
        'Shopping cart and checkout flow',
        'Payment integration with Stripe',
        'Order history and tracking',
        'Push notifications'
      ],
      clientRating: 4.8,
      estimatedDuration: '3-4 weeks'
    },
    {
      id: 'bounty_002',
      title: 'AI Analytics Dashboard',
      description: 'Create a data visualization dashboard with AI-powered insights and real-time analytics.',
      client: 'DataFlow Inc.',
      tokens: 500,
      bounty: 8000,
      timeLimit: '20 minutes',
      complexity: 'High',
      technologies: ['React', 'Python', 'TensorFlow', 'D3.js', 'PostgreSQL'],
      developersApplied: 4,
      maxDevelopers: 5,
      postedDate: '2024-03-14',
      deadline: '2024-03-25',
      priority: 'premium',
      requirements: [
        'Interactive data visualizations',
        'AI-powered trend analysis',
        'Real-time data processing',
        'Custom report generation',
        'User role management',
        'API integration'
      ],
      clientRating: 4.9,
      estimatedDuration: '4-6 weeks'
    },
    {
      id: 'bounty_003',
      title: 'Social Media Management Tool',
      description: 'Develop a comprehensive social media management platform with scheduling and analytics.',
      client: 'SocialBoost',
      tokens: 350,
      bounty: 5500,
      timeLimit: '20 minutes',
      complexity: 'Medium',
      technologies: ['Vue.js', 'Node.js', 'Redis', 'Social APIs'],
      developersApplied: 1,
      maxDevelopers: 5,
      postedDate: '2024-03-16',
      deadline: '2024-03-22',
      priority: 'standard',
      requirements: [
        'Multi-platform posting',
        'Content scheduling',
        'Analytics and reporting',
        'Team collaboration',
        'Content calendar',
        'Social media APIs integration'
      ],
      clientRating: 4.6,
      estimatedDuration: '2-3 weeks'
    },
    {
      id: 'bounty_004',
      title: 'Blockchain Voting System',
      description: 'Build a secure blockchain-based voting system with smart contracts and web interface.',
      client: 'GovTech Solutions',
      tokens: 600,
      bounty: 12000,
      timeLimit: '20 minutes',
      complexity: 'Expert',
      technologies: ['Solidity', 'Web3.js', 'React', 'IPFS', 'Ethereum'],
      developersApplied: 5,
      maxDevelopers: 5,
      postedDate: '2024-03-13',
      deadline: '2024-03-30',
      priority: 'premium',
      requirements: [
        'Smart contract development',
        'Secure voter authentication',
        'Transparent vote counting',
        'Audit trail and verification',
        'Mobile-responsive interface',
        'IPFS integration for data storage'
      ],
      clientRating: 5.0,
      estimatedDuration: '6-8 weeks'
    }
  ];

  const filters = [
    { value: 'all', label: 'Todos los Proyectos', count: bounties.length },
    { value: 'available', label: 'Disponibles', count: bounties.filter(b => b.developersApplied < b.maxDevelopers).length },
    { value: 'high-bounty', label: 'Recompensa Alta ($7K+)', count: bounties.filter(b => b.bounty >= 7000).length },
    { value: 'urgent', label: 'Urgentes', count: bounties.filter(b => b.priority === 'premium').length }
  ];

  const complexityColors = {
    'Medium': 'bg-yellow-100 text-yellow-800',
    'Medium-High': 'bg-orange-100 text-orange-800',
    'High': 'bg-red-100 text-red-800',
    'Expert': 'bg-purple-100 text-purple-800'
  };

  const priorityColors = {
    'standard': 'bg-gray-100 text-gray-800',
    'high': 'bg-blue-100 text-blue-800',
    'premium': 'bg-purple-100 text-purple-800'
  };

  const filteredBounties = bounties.filter(bounty => {
    const matchesSearch = bounty.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bounty.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bounty.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = selectedFilter === 'all' ||
                         (selectedFilter === 'available' && bounty.developersApplied < bounty.maxDevelopers) ||
                         (selectedFilter === 'high-bounty' && bounty.bounty >= 7000) ||
                         (selectedFilter === 'urgent' && bounty.priority === 'premium');
    
    return matchesSearch && matchesFilter;
  });

  const handleTakeProject = (bounty: any) => {
    setSelectedProject(bounty);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Tablero de Proyectos</h1>
              <p className="text-gray-600">Descubre y acepta proyectos de desarrollo emocionantes</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                <span>Límite de 20 min para PoC</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Users className="h-4 w-4" />
                <span>Máx 5 desarrolladores por proyecto</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar proyectos por título, descripción o tecnología..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                {filters.map(filter => (
                  <option key={filter.value} value={filter.value}>
                    {filter.label} ({filter.count})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-4 text-center">
            <Target className="h-6 w-6 text-emerald-500 mx-auto mb-2" />
            <div className="text-lg font-bold text-gray-900">{bounties.length}</div>
            <div className="text-xs text-gray-600">Proyectos Totales</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 text-center">
            <Users className="h-6 w-6 text-blue-500 mx-auto mb-2" />
            <div className="text-lg font-bold text-gray-900">
              {bounties.filter(b => b.developersApplied < b.maxDevelopers).length}
            </div>
            <div className="text-xs text-gray-600">Disponibles</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 text-center">
            <DollarSign className="h-6 w-6 text-green-500 mx-auto mb-2" />
            <div className="text-lg font-bold text-gray-900">
              ${bounties.reduce((sum, b) => sum + b.bounty, 0).toLocaleString()}
            </div>
            <div className="text-xs text-gray-600">Recompensas Totales</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 text-center">
            <Zap className="h-6 w-6 text-purple-500 mx-auto mb-2" />
            <div className="text-lg font-bold text-gray-900">
              {bounties.filter(b => b.priority === 'premium').length}
            </div>
            <div className="text-xs text-gray-600">Proyectos Premium</div>
          </div>
        </div>

        {/* Project Cards */}
        <div className="space-y-6">
          {filteredBounties.map((bounty) => (
            <div key={bounty.id} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{bounty.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[bounty.priority as keyof typeof priorityColors]}`}>
                        {bounty.priority.charAt(0).toUpperCase() + bounty.priority.slice(1)}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{bounty.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>Client: {bounty.client}</span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span>{bounty.clientRating}</span>
                      </div>
                      <span>Posted: {new Date(bounty.postedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-emerald-600 mb-1">
                      ${bounty.bounty.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">{bounty.tokens} ZLT tokens</div>
                  </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Tecnologías</h4>
                    <div className="flex flex-wrap gap-2">
                      {bounty.technologies.map((tech, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Info del Proyecto</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center justify-between">
                        <span>Complejidad:</span>
                        <span className={`px-2 py-1 rounded text-xs ${complexityColors[bounty.complexity as keyof typeof complexityColors]}`}>
                          {bounty.complexity}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Duración:</span>
                        <span>{bounty.estimatedDuration}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Deadline:</span>
                        <span>{new Date(bounty.deadline).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Requirements */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">Requisitos Clave</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {bounty.requirements.slice(0, 4).map((req, index) => (
                      <div key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                  {bounty.requirements.length > 4 && (
                    <button className="text-sm text-emerald-600 hover:underline mt-2">
                      Ver los {bounty.requirements.length} requisitos
                    </button>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Users className="h-4 w-4" />
                      <span>{bounty.developersApplied}/{bounty.maxDevelopers} desarrolladores aplicaron</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>{bounty.timeLimit} para enviar PoC</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="relative group">
                      <Button
                        variant="ghost"
                        icon={Eye}
                        size="sm"
                        disabled
                        className="opacity-50 cursor-not-allowed"
                      >
                        Ver Brief Detallado
                      </Button>
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                        Toma el proyecto para ver el brief completo
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
                      </div>
                    </div>
                    {bounty.developersApplied >= bounty.maxDevelopers ? (
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <AlertCircle className="h-4 w-4" />
                        <span>Lleno</span>
                      </div>
                    ) : (
                      <Button
                        variant="primary"
                        icon={ArrowRight}
                        iconPosition="right"
                        onClick={() => handleTakeProject(bounty)}
                      >
                        Tomar Proyecto
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBounties.length === 0 && (
          <div className="text-center py-12">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No se encontraron proyectos</h3>
            <p className="text-gray-600">Intenta ajustar tus criterios de búsqueda o filtro</p>
          </div>
        )}
      </div>

      {/* Take Project Modal */}
      <TakeProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        project={selectedProject}
      />
    </div>
  );
};

export default BountyBoard;