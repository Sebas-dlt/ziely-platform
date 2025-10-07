import React from 'react';
import { Zap, Clock, Users, Target, TrendingUp } from 'lucide-react';

interface TokenScopeSliderProps {
  tokens: number;
  onTokensChange: (tokens: number) => void;
  minTokens?: number;
  maxTokens?: number;
}

interface ScopeLevel {
  level: string;
  tokens: number;
  milestones: number;
  timeline: string;
  developers: string;
  features: string[];
  color: string;
}

const scopeLevels: ScopeLevel[] = [
  {
    level: 'MVP Básico',
    tokens: 10,
    milestones: 2,
    timeline: '1-2 semanas',
    developers: '1-2 devs',
    features: ['Funcionalidad core', 'UI básica', 'Testing básico'],
    color: 'blue'
  },
  {
    level: 'Proyecto Estándar',
    tokens: 30,
    milestones: 4,
    timeline: '2-4 semanas',
    developers: '2-3 devs',
    features: ['Funcionalidad completa', 'UI/UX pulida', 'Testing completo', 'Documentación'],
    color: 'emerald'
  },
  {
    level: 'Proyecto Avanzado',
    tokens: 50,
    milestones: 6,
    timeline: '4-6 semanas',
    developers: '3-4 devs',
    features: ['Features avanzadas', 'QA experto', 'Optimización', 'Integración CI/CD'],
    color: 'orange'
  },
  {
    level: 'Proyecto Enterprise',
    tokens: 70,
    milestones: 8,
    timeline: '6-8 semanas',
    developers: '4-6 devs',
    features: ['Solución completa', 'Arquitectura escalable', 'QA + Expert Board', 'Mentoring AI'],
    color: 'purple'
  }
];

const TokenScopeSlider: React.FC<TokenScopeSliderProps> = ({
  tokens,
  onTokensChange,
  minTokens = 5,
  maxTokens = 100
}) => {
  const getCurrentScope = (tokenValue: number): ScopeLevel => {
    if (tokenValue <= 10) return scopeLevels[0];
    if (tokenValue <= 30) return scopeLevels[1];
    if (tokenValue <= 50) return scopeLevels[2];
    return scopeLevels[3];
  };

  const getRecommendedMilestones = (tokenValue: number): number => {
    if (tokenValue <= 10) return 2;
    if (tokenValue <= 20) return 3;
    if (tokenValue <= 30) return 4;
    if (tokenValue <= 40) return 5;
    if (tokenValue <= 50) return 6;
    if (tokenValue <= 60) return 7;
    return 8;
  };

  const currentScope = getCurrentScope(tokens);
  const recommendedMilestones = getRecommendedMilestones(tokens);
  const usdValue = tokens * 10;

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string; ring: string }> = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300', ring: 'ring-blue-500' },
      emerald: { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-300', ring: 'ring-emerald-500' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-300', ring: 'ring-orange-500' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-300', ring: 'ring-purple-500' }
    };
    return colors[color] || colors.emerald;
  };

  const colorClasses = getColorClasses(currentScope.color);

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border-2 ${colorClasses.border} ${colorClasses.bg} p-6`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 bg-white rounded-xl flex items-center justify-center ${colorClasses.text}`}>
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h3 className={`text-lg font-bold ${colorClasses.text}`}>{currentScope.level}</h3>
              <p className={`text-sm ${colorClasses.text} opacity-75`}>Alcance del Proyecto</p>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${colorClasses.text}`}>{tokens}M</div>
            <div className={`text-xs ${colorClasses.text} opacity-75`}>ZLT Tokens</div>
            <div className={`text-sm font-medium ${colorClasses.text} mt-1`}>
              ${usdValue.toLocaleString()} USD
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-4">
          <input
            type="range"
            min={minTokens}
            max={maxTokens}
            value={tokens}
            onChange={(e) => onTokensChange(parseInt(e.target.value))}
            className="w-full h-3 bg-white rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, ${
                currentScope.color === 'blue' ? '#3b82f6' :
                currentScope.color === 'emerald' ? '#10b981' :
                currentScope.color === 'orange' ? '#f97316' :
                '#a855f7'
              } 0%, ${
                currentScope.color === 'blue' ? '#3b82f6' :
                currentScope.color === 'emerald' ? '#10b981' :
                currentScope.color === 'orange' ? '#f97316' :
                '#a855f7'
              } ${((tokens - minTokens) / (maxTokens - minTokens)) * 100}%, white ${((tokens - minTokens) / (maxTokens - minTokens)) * 100}%, white 100%)`
            }}
          />
          <div className="flex justify-between text-xs font-medium opacity-75">
            <span className={colorClasses.text}>{minTokens}M</span>
            <span className={colorClasses.text}>{maxTokens}M</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-1">
              <Target className={`h-4 w-4 ${colorClasses.text}`} />
              <span className={`text-xs font-medium ${colorClasses.text}`}>Hitos Recomendados</span>
            </div>
            <div className={`text-2xl font-bold ${colorClasses.text}`}>{recommendedMilestones}</div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-1">
              <Clock className={`h-4 w-4 ${colorClasses.text}`} />
              <span className={`text-xs font-medium ${colorClasses.text}`}>Timeline</span>
            </div>
            <div className={`text-lg font-bold ${colorClasses.text}`}>{currentScope.timeline}</div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-1">
              <Users className={`h-4 w-4 ${colorClasses.text}`} />
              <span className={`text-xs font-medium ${colorClasses.text}`}>Equipo</span>
            </div>
            <div className={`text-lg font-bold ${colorClasses.text}`}>{currentScope.developers}</div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-1">
              <TrendingUp className={`h-4 w-4 ${colorClasses.text}`} />
              <span className={`text-xs font-medium ${colorClasses.text}`}>Valor USD</span>
            </div>
            <div className={`text-lg font-bold ${colorClasses.text}`}>${usdValue}</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h4 className="font-semibold text-gray-900 mb-3">¿Qué incluye este alcance?</h4>
        <div className="space-y-2">
          {currentScope.features.map((feature, idx) => (
            <div key={idx} className="flex items-start space-x-2">
              <div className={`w-5 h-5 ${colorClasses.bg} rounded-full flex items-center justify-center mt-0.5 flex-shrink-0`}>
                <div className={`w-2 h-2 ${colorClasses.text.replace('text', 'bg')} rounded-full`}></div>
              </div>
              <span className="text-sm text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {tokens !== getCurrentScope(tokens).tokens && (
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <Zap className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-emerald-900 text-sm mb-1">
                Recomendación de Alcance
              </h4>
              <p className="text-emerald-800 text-xs leading-relaxed">
                Con {tokens}M tokens, recomendamos {recommendedMilestones} hitos para una distribución óptima del trabajo.
                {tokens < 30 && ' Considera aumentar los tokens para funcionalidad más completa.'}
                {tokens > 50 && ' Este alcance permite características enterprise y arquitectura escalable.'}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-gray-50 rounded-xl p-4">
        <h4 className="font-semibold text-gray-900 mb-3 text-sm">Comparación de Niveles</h4>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {scopeLevels.map((level) => {
            const levelColors = getColorClasses(level.color);
            const isActive = tokens <= level.tokens && tokens > (scopeLevels[scopeLevels.indexOf(level) - 1]?.tokens || 0);
            return (
              <button
                key={level.level}
                onClick={() => onTokensChange(level.tokens)}
                className={`p-3 rounded-lg border-2 transition-all text-left ${
                  isActive
                    ? `${levelColors.border} ${levelColors.bg} shadow-sm`
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className={`text-xs font-bold mb-1 ${isActive ? levelColors.text : 'text-gray-600'}`}>
                  {level.level}
                </div>
                <div className={`text-lg font-bold ${isActive ? levelColors.text : 'text-gray-400'}`}>
                  {level.tokens}M
                </div>
                <div className={`text-xs ${isActive ? levelColors.text : 'text-gray-500'} opacity-75`}>
                  {level.milestones} hitos
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TokenScopeSlider;
