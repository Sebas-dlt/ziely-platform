import React from 'react';
import { CheckCircle, Code, Calendar, Users, ChevronDown, ChevronUp, Target, Clock, DollarSign, Award, Zap, Shield } from 'lucide-react';
import { useState } from 'react';

interface ProjectOverviewProps {
  projectData: any;
}

const ProjectOverview: React.FC<ProjectOverviewProps> = ({ projectData }) => {
  const [isBriefExpanded, setIsBriefExpanded] = useState(false);

  const briefWidgets = [
    {
      icon: Target,
      title: 'Project Goals',
      content: [
        'Increase online sales by 40%',
        'Improve user experience and retention',
        'Implement AI-driven personalization',
        'Scale to handle 10K+ concurrent users'
      ]
    },
    {
      icon: Clock,
      title: 'Timeline & Milestones',
      content: [
        'Week 1-2: Setup & Architecture',
        'Week 3-4: Core Features Development',
        'Week 5-6: AI Integration & Testing',
        'Week 7-8: Deployment & Optimization'
      ]
    },
    {
      icon: DollarSign,
      title: 'Business Impact',
      content: [
        'ROI Expected: 300% in first year',
        'Revenue Increase: $50K+ monthly',
        'Cost Savings: 60% vs traditional development',
        'Time to Market: 50% faster'
      ]
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      content: [
        'OWASP Top 10 Security Compliance',
        '90%+ Test Coverage Required',
        'Performance: <2s Load Time',
        'Accessibility: WCAG 2.1 AA'
      ]
    }
  ];

  return (
    <div className="space-y-8">
      {/* Project Brief */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900">Project Brief</h3>
          <button
            onClick={() => setIsBriefExpanded(!isBriefExpanded)}
            className="flex items-center space-x-1 text-emerald-600 hover:text-emerald-700 transition-colors text-sm font-medium"
          >
            <span>{isBriefExpanded ? 'Show Less' : 'Show More'}</span>
            {isBriefExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
        
        <p className="text-gray-700 mb-6 leading-relaxed">
          {projectData.description}
        </p>
        
        {/* Expanded Brief Content */}
        {isBriefExpanded && (
          <div className="mb-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {briefWidgets.map((widget, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-xl">
                  <div className="flex items-center space-x-2 mb-3">
                    <widget.icon className="h-5 w-5 text-emerald-600" />
                    <h4 className="font-semibold text-gray-900">{widget.title}</h4>
                  </div>
                  <ul className="space-y-2">
                    {widget.content.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            {/* Additional Details */}
            <div className="bg-emerald-50 p-4 rounded-xl">
              <div className="flex items-center space-x-2 mb-3">
                <Award className="h-5 w-5 text-emerald-600" />
                <h4 className="font-semibold text-emerald-900">Success Criteria</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-emerald-800">Performance:</span>
                  <span className="ml-2 text-emerald-700">Lighthouse Score 90+</span>
                </div>
                <div>
                  <span className="font-medium text-emerald-800">Scalability:</span>
                  <span className="ml-2 text-emerald-700">10K+ Concurrent Users</span>
                </div>
                <div>
                  <span className="font-medium text-emerald-800">Security:</span>
                  <span className="ml-2 text-emerald-700">OWASP Compliant</span>
                </div>
                <div>
                  <span className="font-medium text-emerald-800">Uptime:</span>
                  <span className="ml-2 text-emerald-700">99.9% SLA</span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Technologies */}
        <div className="mb-6">
          <h4 className="font-medium text-gray-900 mb-3">Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {projectData.technologies.map((tech: string, index: number) => (
              <span
                key={index}
                className="px-2 sm:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs sm:text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Key Features</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {projectData.features?.map((feature: string, index: number) => (
              <div key={index} className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 text-xs sm:text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PoC Visual */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">PoC Visual Preview</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projectData.pocImages?.map((image: any, index: number) => (
            <div key={index} className="relative group">
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-32 sm:h-48 object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-lg flex items-center justify-center">
                <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity text-sm">
                  {image.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-emerald-50 p-6 rounded-xl text-center">
          <Code className="h-8 w-8 text-emerald-600 mx-auto mb-3" />
          <div className="text-xl sm:text-2xl font-bold text-emerald-600 mb-1">
            {projectData.tokens}M ZLT
          </div>
          <div className="text-emerald-700 text-xs sm:text-sm">Project Scope</div>
        </div>
        
        <div className="bg-blue-50 p-6 rounded-xl text-center">
          <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-3" />
          <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1">
            {projectData.estimatedDuration}
          </div>
          <div className="text-blue-700 text-xs sm:text-sm">Timeline</div>
        </div>
        
        <div className="bg-purple-50 p-6 rounded-xl text-center">
          <Users className="h-8 w-8 text-purple-600 mx-auto mb-3" />
          <div className="text-xl sm:text-2xl font-bold text-purple-600 mb-1">
            {projectData.complexity}
          </div>
          <div className="text-purple-700 text-xs sm:text-sm">Complexity</div>
        </div>
      </div>
    </div>
  );
};

export default ProjectOverview;