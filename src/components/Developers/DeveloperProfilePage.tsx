import React from 'react';
import { ArrowLeft, Star, Award, Code, Calendar, DollarSign, MapPin, Mail, Github, Linkedin, CreditCard as Edit, Trophy, TrendingUp, Users, Target, CheckCircle } from 'lucide-react';
import Button from '../UI/Button';

interface DeveloperProfilePageProps {
  developerId: string;
}

const DeveloperProfilePage: React.FC<DeveloperProfilePageProps> = ({ developerId }) => {
  // Mock developer data
  const developer = {
    id: developerId,
    name: 'Carlos Mendoza',
    username: 'carlosmendoza_dev',
    role: 'Full Stack Developer',
    location: 'Mexico City, MX',
    email: 'carlos@email.com',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    joinedDate: '2024-01-15',
    rating: 4.9,
    totalEarnings: 45000,
    projectsCompleted: 12,
    successRate: 98,
    responseTime: '2 hours',
    availability: 'full-time-40',
    englishLevel: 'advanced',
    yearsExperience: '4-6',
    primarySkills: ['React/Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    secondarySkills: ['Docker', 'GraphQL', 'Redis', 'CI/CD', 'Testing'],
    aiExperience: 'advanced',
    github: 'https://github.com/carlosmendoza',
    linkedin: 'https://linkedin.com/in/carlosmendoza',
    bio: 'Passionate full-stack developer with 5+ years of experience building scalable web applications. Specialized in React ecosystem and cloud architecture. Love contributing to open source and mentoring junior developers.',
    achievements: [
      { title: 'Top Performer Q1 2024', icon: Trophy, color: 'text-yellow-500' },
      { title: 'AI Expert Certified', icon: Award, color: 'text-purple-500' },
      { title: 'Community Mentor', icon: Users, color: 'text-blue-500' },
      { title: 'Quality Champion', icon: CheckCircle, color: 'text-emerald-500' }
    ]
  };

  const projects = [
    {
      id: 'proj_001',
      title: 'E-commerce Platform',
      client: 'TechStart Inc.',
      tokens: 350,
      bounty: 4500,
      rating: 5,
      completedDate: '2024-02-15',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      description: 'Built a complete e-commerce platform with payment integration and admin dashboard.',
      clientFeedback: 'Exceptional work! Carlos delivered beyond expectations and was very communicative throughout the project.',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 'proj_002',
      title: 'Mobile Banking App',
      client: 'FinanceFlow',
      tokens: 500,
      bounty: 7500,
      rating: 5,
      completedDate: '2024-01-20',
      technologies: ['React Native', 'Node.js', 'MongoDB', 'JWT'],
      description: 'Developed a secure mobile banking application with biometric authentication.',
      clientFeedback: 'Outstanding developer! The app exceeded our security requirements and was delivered on time.',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 'proj_003',
      title: 'AI Analytics Dashboard',
      client: 'DataCorp',
      tokens: 400,
      bounty: 6000,
      rating: 4,
      completedDate: '2023-12-10',
      technologies: ['Vue.js', 'Python', 'TensorFlow', 'D3.js'],
      description: 'Created an AI-powered analytics dashboard with real-time data visualization.',
      clientFeedback: 'Great technical skills and attention to detail. Minor delays but excellent final result.',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    }
  ];

  const stats = [
    { label: 'Total Earned', value: `$${developer.totalEarnings.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-500' },
    { label: 'Projects Completed', value: developer.projectsCompleted.toString(), icon: Target, color: 'text-blue-500' },
    { label: 'Success Rate', value: `${developer.successRate}%`, icon: TrendingUp, color: 'text-purple-500' },
    { label: 'Avg Response', value: developer.responseTime, icon: Calendar, color: 'text-orange-500' }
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
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Developer Profile</h1>
                <p className="text-gray-600">@{developer.username}</p>
              </div>
            </div>
            <Button variant="outline" icon={Edit}>
              Edit Profile
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Basic Info */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="text-center mb-6">
                <img
                  src={developer.avatar}
                  alt={developer.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h2 className="text-xl font-semibold text-gray-900">{developer.name}</h2>
                <p className="text-gray-600">{developer.role}</p>
                <div className="flex items-center justify-center mt-2">
                  <MapPin className="h-4 w-4 text-gray-400 mr-1" />
                  <span className="text-sm text-gray-600">{developer.location}</span>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center justify-center mb-6">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(developer.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-lg font-semibold text-gray-900">
                  {developer.rating}
                </span>
              </div>

              {/* Contact */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-600">
                  <Mail className="h-4 w-4 mr-3" />
                  <span>{developer.email}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Github className="h-4 w-4 mr-3" />
                  <a href={developer.github} className="text-emerald-600 hover:underline">
                    GitHub Profile
                  </a>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Linkedin className="h-4 w-4 mr-3" />
                  <a href={developer.linkedin} className="text-emerald-600 hover:underline">
                    LinkedIn Profile
                  </a>
                </div>
              </div>

              {/* Bio */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">About</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{developer.bio}</p>
              </div>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Skills</h3>
              
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Primary Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {developer.primarySkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Secondary Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {developer.secondarySkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Achievements</h3>
              <div className="space-y-3">
                {developer.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <achievement.icon className={`h-5 w-5 ${achievement.color}`} />
                    <span className="text-sm text-gray-700">{achievement.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm p-4 text-center">
                  <stat.icon className={`h-6 w-6 ${stat.color} mx-auto mb-2`} />
                  <div className="text-lg font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Projects */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Completed Projects</h3>
              
              <div className="space-y-6">
                {projects.map((project) => (
                  <div key={project.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row gap-6">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full md:w-48 h-32 object-cover rounded-lg"
                      />
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="text-lg font-semibold text-gray-900">{project.title}</h4>
                            <p className="text-sm text-gray-600">Client: {project.client}</p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center space-x-1 mb-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < project.rating
                                      ? 'text-yellow-400 fill-current'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="text-xs text-gray-500">
                              Completed {new Date(project.completedDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        <p className="text-sm text-gray-700 mb-3">{project.description}</p>

                        <div className="flex flex-wrap gap-2 mb-3">
                          {project.technologies.map((tech, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-4 text-sm">
                            <span className="text-gray-600">
                              <strong>{project.tokens} ZLT</strong> tokens
                            </span>
                            <span className="text-emerald-600">
                              <strong>${project.bounty.toLocaleString()}</strong> earned
                            </span>
                          </div>
                        </div>

                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-sm text-gray-700 italic">"{project.clientFeedback}"</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperProfilePage;