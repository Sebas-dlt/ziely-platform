import React, { useState, useEffect } from 'react';
import { Clock, Eye, Users, Zap, Target, AlertCircle } from 'lucide-react';

interface ProjectProgressBarProps {
  projectStatus: 'poc_ready' | 'active' | 'completed';
  timeRemaining?: number; // in seconds
  maxDevelopers?: number;
  onTimeUp?: () => void;
}

const ProjectProgressBar: React.FC<ProjectProgressBarProps> = ({
  projectStatus,
  timeRemaining: initialTimeRemaining = 20 * 60, // 20 minutes default
  maxDevelopers = 5,
  onTimeUp
}) => {
  const [timeLeft, setTimeLeft] = useState(initialTimeRemaining);
  const [developersViewing, setDevelopersViewing] = useState(0);
  const [developersWorking, setDevelopersWorking] = useState(0);
  const [recentActivity, setRecentActivity] = useState<string[]>([]);

  // Simulate real-time developer activity
  useEffect(() => {
    const activityInterval = setInterval(() => {
      // Simulate developers viewing (fluctuates between 8-25)
      setDevelopersViewing(Math.floor(Math.random() * 18) + 8);
      
      // Simulate developers working on PoCs (0 to maxDevelopers)
      const working = Math.min(Math.floor(Math.random() * (maxDevelopers + 2)), maxDevelopers);
      setDevelopersWorking(working);

      // Add random activity messages
      const activities = [
        "Carlos M. from Mexico City started working on PoC",
        "Ana S. from São Paulo submitted initial wireframes",
        "Diego R. from Bogotá is reviewing requirements",
        "Maria L. from Buenos Aires uploaded UI mockups",
        "Luis P. from Lima started technical analysis",
        "Sofia C. from Santiago submitted architecture proposal"
      ];

      if (Math.random() > 0.7) { // 30% chance to add activity
        const newActivity = activities[Math.floor(Math.random() * activities.length)];
        setRecentActivity(prev => [newActivity, ...prev.slice(0, 2)]); // Keep last 3 activities
      }
    }, 3000); // Update every 3 seconds

    return () => clearInterval(activityInterval);
  }, [maxDevelopers]);

  // Countdown timer
  useEffect(() => {
    if (projectStatus !== 'poc_ready' || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          onTimeUp?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [projectStatus, timeLeft, onTimeUp]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    return ((initialTimeRemaining - timeLeft) / initialTimeRemaining) * 100;
  };

  const isUrgent = timeLeft < 5 * 60; // Less than 5 minutes
  const isCritical = timeLeft < 2 * 60; // Less than 2 minutes

  if (projectStatus !== 'poc_ready') {
    return null; // Don't show progress bar if project is not in PoC phase
  }

  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Main Progress Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Countdown Timer */}
          <div className="flex items-center space-x-4">
            <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
              isCritical ? 'bg-red-100 text-red-700' :
              isUrgent ? 'bg-orange-100 text-orange-700' :
              'bg-blue-100 text-blue-700'
            }`}>
              <Clock className={`h-4 w-4 ${isCritical || isUrgent ? 'animate-pulse' : ''}`} />
              <span className="font-mono text-sm font-bold">
                {formatTime(timeLeft)}
              </span>
              <span className="text-xs">remaining</span>
            </div>
            
            <div className="hidden sm:block text-sm text-gray-600">
              PoC Competition Phase
            </div>
          </div>

          {/* Real-time Activity */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Eye className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">
                {developersViewing}
              </span>
              <span className="text-xs text-gray-500 hidden sm:inline">viewing</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Users className={`h-4 w-4 ${developersWorking > 0 ? 'text-emerald-500' : 'text-gray-500'}`} />
              <span className={`text-sm font-medium ${developersWorking > 0 ? 'text-emerald-700' : 'text-gray-700'}`}>
                {developersWorking}/{maxDevelopers}
              </span>
              <span className="text-xs text-gray-500 hidden sm:inline">working</span>
            </div>

            {developersWorking >= maxDevelopers && (
              <div className="flex items-center space-x-1 px-2 py-1 bg-red-100 text-red-700 rounded-full">
                <AlertCircle className="h-3 w-3" />
                <span className="text-xs font-medium">FULL</span>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span>Competition Progress</span>
            <span>{Math.round(getProgressPercentage())}% elapsed</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-1000 ${
                isCritical ? 'bg-red-500' :
                isUrgent ? 'bg-orange-500' :
                'bg-blue-500'
              }`}
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
        </div>

        {/* Recent Activity Feed */}
        {recentActivity.length > 0 && (
          <div className="mt-4 bg-gray-50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="h-4 w-4 text-emerald-500" />
              <span className="text-sm font-medium text-gray-700">Live Activity</span>
            </div>
            <div className="space-y-1">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className={`text-xs text-gray-600 animate-fade-in ${
                    index === 0 ? 'font-medium text-emerald-700' : ''
                  }`}
                >
                  • {activity}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Urgency Messages */}
        {isUrgent && (
          <div className={`mt-3 p-3 rounded-lg flex items-center space-x-2 ${
            isCritical ? 'bg-red-50 text-red-800' : 'bg-orange-50 text-orange-800'
          }`}>
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm font-medium">
              {isCritical 
                ? "⚠️ CRITICAL: Less than 2 minutes remaining! Competition closing soon."
                : "🔥 URGENT: Less than 5 minutes remaining for PoC submissions."
              }
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectProgressBar;