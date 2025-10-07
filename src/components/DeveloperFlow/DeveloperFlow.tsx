import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle, User, Code, Zap, X, Star, Globe, Award, BookOpen, Target, DollarSign, Users, Github } from 'lucide-react';
import Button from '../UI/Button';

interface DeveloperFlowProps {
  isOpen: boolean;
  onClose: () => void;
}

interface DeveloperData {
  githubConnected: boolean;
  githubProfile: {
    username: string;
    name: string;
    email: string;
    avatar: string;
  };
  experience: {
    yearsExperience: string;
    currentRole: string;
    englishLevel: string;
    availability: string;
  };
  skills: {
    primarySkills: string[];
    secondarySkills: string[];
    aiExperience: string;
    interestedInAICourse: boolean;
  };
  motivation: {
    whyJoin: string;
    socialImpact: string;
    goals: string[];
  };
}

const DeveloperFlow: React.FC<DeveloperFlowProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [developerData, setDeveloperData] = useState<DeveloperData>({
    githubConnected: false,
    githubProfile: {
      username: '',
      name: '',
      email: '',
      avatar: ''
    },
    experience: {
      yearsExperience: '',
      currentRole: '',
      englishLevel: '',
      availability: ''
    },
    skills: {
      primarySkills: [],
      secondarySkills: [],
      aiExperience: '',
      interestedInAICourse: false
    },
    motivation: {
      whyJoin: '',
      socialImpact: '',
      goals: []
    }
  });

  const totalSteps = 4;

  const primarySkills = [
    'React/Next.js', 'Node.js', 'Python', 'JavaScript/TypeScript', 'Vue.js', 'Angular',
    'PHP/Laravel', 'Java/Spring', 'C#/.NET', 'Ruby on Rails', 'Go', 'Rust'
  ];

  const secondarySkills = [
    'AWS/GCP/Azure', 'Docker/Kubernetes', 'PostgreSQL', 'MongoDB', 'Redis',
    'GraphQL', 'REST APIs', 'Microservices', 'CI/CD', 'Testing', 'Mobile Development',
    'UI/UX Design', 'DevOps', 'Blockchain', 'Data Science', 'Machine Learning'
  ];

  const countries = [
    'Argentina', 'Bolivia', 'Brasil', 'Chile', 'Colombia', 'Costa Rica',
    'Ecuador', 'El Salvador', 'Guatemala', 'Honduras', 'México', 'Nicaragua',
    'Panamá', 'Paraguay', 'Perú', 'República Dominicana', 'Uruguay', 'Venezuela'
  ];

  const goals = [
    'Trabajar con empresas internacionales',
    'Contribuir a proyectos con impacto social',
    'Aprender nuevas tecnologías y AI',
    'Desarrollar mi carrera profesional',
    'Trabajar de forma remota',
    'Formar parte de una comunidad',
    'Enseñar y mentorear a otros',
    'Generar ingresos adicionales'
  ];

  const availabilityOptions = [
    { value: 'part-time-20', label: 'Part-time (20-30 hrs/semana) - Proyectos 50-200 ZLT' },
    { value: 'full-time-40', label: 'Full-time (40+ hrs/semana) - Proyectos 200-1000 ZLT' },
    { value: 'project-based', label: 'Por proyecto - Flexible según tokens del proyecto' },
    { value: 'weekends-only', label: 'Solo fines de semana - Proyectos pequeños (50-150 ZLT)' },
    { value: 'flexible', label: 'Horario flexible - Cualquier tipo de proyecto' }
  ];

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    console.log('Developer Data:', developerData);
    setCurrentStep(5); // Go to success step
  };

  const handleGitHubConnect = () => {
    // Simulate GitHub OAuth connection
    setDeveloperData(prev => ({
      ...prev,
      githubConnected: true,
      githubProfile: {
        username: 'developer_example',
        name: 'Juan Pérez',
        email: 'juan@email.com',
        avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
      }
    }));
  };

  const updateExperience = (field: string, value: string) => {
    setDeveloperData(prev => ({
      ...prev,
      experience: { ...prev.experience, [field]: value }
    }));
  };

  const updateSkills = (field: string, value: any) => {
    setDeveloperData(prev => ({
      ...prev,
      skills: { ...prev.skills, [field]: value }
    }));
  };

  const updateMotivation = (field: string, value: any) => {
    setDeveloperData(prev => ({
      ...prev,
      motivation: { ...prev.motivation, [field]: value }
    }));
  };

  const toggleSkill = (skill: string, type: 'primary' | 'secondary') => {
    const field = type === 'primary' ? 'primarySkills' : 'secondarySkills';
    setDeveloperData(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [field]: prev.skills[field].includes(skill)
          ? prev.skills[field].filter(s => s !== skill)
          : [...prev.skills[field], skill]
      }
    }));
  };

  const toggleGoal = (goal: string) => {
    setDeveloperData(prev => ({
      ...prev,
      motivation: {
        ...prev.motivation,
        goals: prev.motivation.goals.includes(goal)
          ? prev.motivation.goals.filter(g => g !== goal)
          : [...prev.motivation.goals, goal]
      }
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
              <Code className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Únete como Desarrollador</h2>
              <p className="text-gray-600">Forma parte de la comunidad de desarrolladores LATAM</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-4 bg-gray-50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Paso {currentStep} de {totalSteps}</span>
            <span className="text-sm text-gray-500">{Math.round((currentStep / totalSteps) * 100)}% Completado</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step Content */}
        <div className="p-6">
          {/* Step 1: GitHub Connection */}
          {currentStep === 1 && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Conecta Tu Cuenta de GitHub</h3>
              <p className="text-gray-600 mb-6">Necesitamos tu perfil de GitHub para verificar tu experiencia de programación y mostrar tu trabajo</p>
              
              {!developerData.githubConnected ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Github className="h-10 w-10 text-gray-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Cuenta de GitHub Requerida
                  </h4>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    Tu perfil de GitHub nos ayuda a entender tu estilo de código, experiencia e historial de proyectos.
                    Esto es esencial para emparejarte con los proyectos correctos.
                  </p>
                  <Button
                    variant="primary"
                    size="lg"
                    icon={Github}
                    onClick={handleGitHubConnect}
                    className="bg-gray-900 hover:bg-gray-800"
                  >
                    Conectar con GitHub
                  </Button>
                  <p className="text-xs text-gray-500 mt-4">
                    Solo accedemos a tus repositorios públicos e información de perfil
                  </p>
                </div>
              ) : (
                <div className="bg-emerald-50 p-6 rounded-xl">
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={developerData.githubProfile.avatar}
                      alt="GitHub Avatar"
                      className="w-16 h-16 rounded-full"
                    />
                    <div>
                      <h4 className="text-lg font-semibold text-emerald-900">
                        ¡Conectado exitosamente!
                      </h4>
                      <p className="text-emerald-700">@{developerData.githubProfile.username}</p>
                      <p className="text-emerald-600 text-sm">{developerData.githubProfile.email}</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-emerald-500 ml-auto" />
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h5 className="font-medium text-gray-900 mb-2">Lo que analizaremos:</h5>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-emerald-500 mr-2" />
                        Repositorios públicos y contribuciones
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-emerald-500 mr-2" />
                        Lenguajes de programación utilizados
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-emerald-500 mr-2" />
                        Actividad y consistencia en commits
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-emerald-500 mr-2" />
                        Colaboraciones y proyectos destacados
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Experience & Skills */}
          {currentStep === 2 && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Experiencia y Habilidades</h3>
              <p className="text-gray-600 mb-6">Cuéntanos sobre tu experiencia técnica y conocimientos</p>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Años de Experiencia *</label>
                    <select
                      value={developerData.experience.yearsExperience}
                      onChange={(e) => updateExperience('yearsExperience', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    >
                      <option value="">Selecciona experiencia</option>
                      <option value="0-1">0-1 años (Junior)</option>
                      <option value="2-3">2-3 años (Nivel Medio)</option>
                      <option value="4-6">4-6 años (Senior)</option>
                      <option value="7+">7+ años (Experto)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nivel de Inglés *</label>
                    <select
                      value={developerData.experience.englishLevel}
                      onChange={(e) => updateExperience('englishLevel', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    >
                      <option value="">Selecciona nivel</option>
                      <option value="basic">Básico (A1-A2)</option>
                      <option value="intermediate">Intermedio (B1-B2)</option>
                      <option value="advanced">Avanzado (C1-C2)</option>
                      <option value="native">Nativo/Bilingüe</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Disponibilidad y Tipo de Proyectos *
                    </label>
                    <select
                      value={developerData.experience.availability}
                      onChange={(e) => updateExperience('availability', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    >
                      <option value="">Selecciona tu disponibilidad</option>
                      {availabilityOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <p className="text-xs text-gray-500 mt-1">
                      Los tokens determinan la complejidad y duración del proyecto
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Rol Actual</label>
                    <input
                      type="text"
                      value={developerData.experience.currentRole}
                      onChange={(e) => updateExperience('currentRole', e.target.value)}
                      placeholder="ej., Desarrollador Full Stack, Ingeniero Frontend"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Habilidades Principales * (Selecciona 3-5)</label>
                  <div className="flex flex-wrap gap-2">
                    {primarySkills.map((skill) => (
                      <button
                        key={skill}
                        onClick={() => toggleSkill(skill, 'primary')}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                          developerData.skills.primarySkills.includes(skill)
                            ? 'bg-emerald-500 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-emerald-100'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Habilidades Secundarias (Opcional)</label>
                  <div className="flex flex-wrap gap-2">
                    {secondarySkills.map((skill) => (
                      <button
                        key={skill}
                        onClick={() => toggleSkill(skill, 'secondary')}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                          developerData.skills.secondarySkills.includes(skill)
                            ? 'bg-emerald-500 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-emerald-100'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: AI Experience & Learning */}
          {currentStep === 3 && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Experiencia con IA y Aprendizaje</h3>
              <p className="text-gray-600 mb-6">Ayúdanos a entender tu conocimiento de IA e intereses de aprendizaje</p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Experiencia con IA/Prompts *</label>
                  <select
                    value={developerData.skills.aiExperience}
                    onChange={(e) => updateSkills('aiExperience', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  >
                    <option value="">Selecciona tu nivel</option>
                    <option value="none">Sin experiencia con herramientas de IA</option>
                    <option value="basic">Básico - Uso ChatGPT, GitHub Copilot</option>
                    <option value="intermediate">Intermedio - Creo prompts personalizados, uso múltiples herramientas IA</option>
                    <option value="advanced">Avanzado - Construyo integraciones IA, ingeniería de prompts</option>
                  </select>
                </div>

                {/* AI Course Interest */}
                <div className="bg-emerald-50 p-6 rounded-xl">
                  <div className="flex items-start space-x-3">
                    <BookOpen className="h-6 w-6 text-emerald-600 mt-1" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-emerald-900 mb-2">
                        Curso Gratuito de AI Prompting por Ziely
                      </h4>
                      <p className="text-emerald-800 text-sm mb-4">
                        Aprende a usar herramientas de IA efectivamente para desarrollo, crear mejores prompts, 
                        y aprovechar la IA para aumentar tu productividad y calidad de proyectos.
                      </p>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="aiCourse"
                          checked={developerData.skills.interestedInAICourse}
                          onChange={(e) => updateSkills('interestedInAICourse', e.target.checked)}
                          className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                        />
                        <label htmlFor="aiCourse" className="text-sm text-emerald-800">
                          Sí, me interesa el curso gratuito de AI Prompting
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Token-Based Rewards System */}
                <div className="bg-blue-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
                    <DollarSign className="h-5 w-5 mr-2" />
                    Sistema de Recompensas por Tokens
                  </h4>
                  <div className="space-y-3 text-sm text-blue-800">
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span><strong>Recompensa fija en USD:</strong> Cada proyecto tiene un bounty definido por el cliente</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span><strong>Tokens definen alcance:</strong> Más tokens = proyecto más complejo y mejor remunerado</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span><strong>Bonos adicionales:</strong> Performance, impacto social, referidos, y reconocimiento</span>
                    </div>
                  </div>
                </div>

                {/* AI Assistance Info */}
                <div className="bg-purple-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-purple-900 mb-3 flex items-center">
                    <Zap className="h-5 w-5 mr-2" />
                    Asistencia IA en Proyectos
                  </h4>
                  <div className="space-y-3 text-sm text-purple-800">
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span>La IA de Ziely genera prompts base según los requisitos del proyecto y stack tecnológico</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span>Sugerencias de código, recomendaciones de arquitectura, y mejores prácticas</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span>Templates de prompts para tareas comunes de desarrollo</span>
                    </div>
                  </div>
                </div>

                {/* Project Distribution Example */}
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Proceso de Asignación de Proyectos
                  </h4>
                  <div className="space-y-3 text-sm text-gray-700">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold">1</div>
                      <span><strong>AI Matching:</strong> IA analiza proyecto (tokens + skills) y te invita si hay match</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold">2</div>
                      <span><strong>Invitación:</strong> Recibes email con detalles: X tokens + $Y bounty + timeline</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold">3</div>
                      <span><strong>Propuesta:</strong> Tienes 24h para enviar propuesta con enfoque y timeline</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold">4</div>
                      <span><strong>Desarrollo:</strong> Cliente selecciona, trabajas con AI assistance, recibes pago completo</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Motivation & Goals */}
          {currentStep === 4 && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Motivación y Objetivos</h3>
              <p className="text-gray-600 mb-6">Cuéntanos sobre tu motivación y lo que esperas lograr</p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ¿Por qué quieres unirte a Ziely? *
                  </label>
                  <textarea
                    value={developerData.motivation.whyJoin}
                    onChange={(e) => updateMotivation('whyJoin', e.target.value)}
                    placeholder="Cuéntanos qué te motiva a unirte a nuestra plataforma..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ¿Cómo quieres contribuir al impacto social a través de la tecnología? *
                  </label>
                  <textarea
                    value={developerData.motivation.socialImpact}
                    onChange={(e) => updateMotivation('socialImpact', e.target.value)}
                    placeholder="Describe cómo ves la tecnología generando un impacto positivo en LATAM y más allá..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tus Objetivos con Ziely (Selecciona todos los que apliquen)
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {goals.map((goal) => (
                      <label key={goal} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-emerald-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={developerData.motivation.goals.includes(goal)}
                          onChange={() => toggleGoal(goal)}
                          className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                        />
                        <span className="text-sm text-gray-700">{goal}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Next Steps */}
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    ¿Qué pasa después de aplicar?
                  </h4>
                  <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      <span><strong>24-48 horas:</strong> Revisión de perfil y análisis de GitHub</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      <span><strong>3-5 días:</strong> Entrevista por video y evaluación técnica</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      <span><strong>1 semana:</strong> Bienvenida a la plataforma y primeras invitaciones</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Success & Profile Created */}
          {currentStep === 5 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                ¡Aplicación Enviada Exitosamente!
              </h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Tu perfil de desarrollador ha sido creado. Te contactaremos en las próximas 24 horas 
                para el proceso de verificación.
              </p>
              
              <div className="bg-emerald-50 p-6 rounded-xl mb-8">
                <h4 className="font-semibold text-emerald-900 mb-3">
                  📧 Revisa tu email: {developerData.githubProfile.email}
                </h4>
                <p className="text-emerald-800 text-sm mb-4">
                  Te enviamos un email de confirmación con los próximos pasos del proceso de verificación.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-2 text-xs font-bold">1</div>
                    <p className="text-emerald-800"><strong>24-48h</strong><br/>Revisión de perfil</p>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-2 text-xs font-bold">2</div>
                    <p className="text-emerald-800"><strong>3-5 días</strong><br/>Entrevista técnica</p>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-2 text-xs font-bold">3</div>
                    <p className="text-emerald-800"><strong>1 semana</strong><br/>Primeros proyectos</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl mb-8">
                <h4 className="font-semibold text-blue-900 mb-3">
                  🚀 Mientras tanto, prepárate:
                </h4>
                <div className="space-y-2 text-sm text-blue-800">
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    <span>Mantén tu GitHub actualizado con proyectos recientes</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    <span>Únete a nuestro Discord para conocer la comunidad</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    <span>Practica con herramientas de IA como ChatGPT y GitHub Copilot</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={onClose}
                  className="bg-emerald-600 hover:bg-emerald-700"
                >
                  Cerrar y Explorar Ziely
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-emerald-500 text-emerald-600 hover:bg-emerald-50"
                >
                  Unirse al Discord
                </Button>
              </div>

              <div className="text-sm text-gray-500 mt-6">
                <p>ID de Aplicación: #{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {currentStep < 5 && (
          <div className="flex items-center justify-between p-6 border-t border-gray-100">
          <div className="flex items-center space-x-4">
            {currentStep > 1 && (
              <Button
                variant="outline"
                onClick={handlePrev}
                icon={ArrowLeft}
                className="border-emerald-500 text-emerald-500 hover:bg-emerald-500 hover:text-white"
              >
                Anterior
              </Button>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {currentStep < totalSteps ? (
              <Button
                variant="primary"
                onClick={handleNext}
                icon={ArrowRight}
                iconPosition="right"
                disabled={
                  (currentStep === 1 && !developerData.githubConnected) ||
                  (currentStep === 2 && (!developerData.experience.yearsExperience || !developerData.experience.englishLevel || !developerData.experience.availability || developerData.skills.primarySkills.length < 3)) ||
                  (currentStep === 3 && !developerData.skills.aiExperience)
                }
              >
                Continuar
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={handleSubmit}
                icon={CheckCircle}
                iconPosition="right"
                disabled={
                  !developerData.motivation.whyJoin ||
                  !developerData.motivation.socialImpact ||
                  developerData.motivation.goals.length === 0
                }
              >
                Enviar Aplicación
              </Button>
            )}
          </div>
        </div>
        )}
      </div>
    </div>
  );
};

export default DeveloperFlow;