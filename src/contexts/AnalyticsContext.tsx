import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { useAnalytics } from '../hooks/useAnalytics';
import { performanceMonitor } from '../utils/performanceMonitoring';
import { setAnalyticsUser, addAnalyticsContext } from '../datadog';

interface AnalyticsContextType {
  analytics: ReturnType<typeof useAnalytics>;
  setUser: (user: any) => void;
  setGlobalContext: (key: string, value: any) => void;
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined);

interface AnalyticsProviderProps {
  children: ReactNode;
  user?: any;
}

export const AnalyticsProvider: React.FC<AnalyticsProviderProps> = ({ children, user }) => {
  const analytics = useAnalytics();

  useEffect(() => {
    // Set user si está disponible
    if (user) {
      setAnalyticsUser({
        id: user.id,
        email: user.email,
        type: user.type,
        plan: user.plan,
        tokens: user.tokens
      });
    }

    // Contexto global de la aplicación
    addAnalyticsContext('app_version', '1.0.0');
    addAnalyticsContext('browser', navigator.userAgent);
    addAnalyticsContext('platform', 'web');
    addAnalyticsContext('environment', import.meta.env.MODE);

    // Track session start
    analytics.trackEvent({
      name: 'session_started',
      properties: {
        timestamp: Date.now(),
        referrer: document.referrer,
        userAgent: navigator.userAgent,
        screen: {
          width: window.screen.width,
          height: window.screen.height
        },
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight
        }
      }
    });

    // Track page performance cuando la página esté completamente cargada
    const handleLoad = () => {
      const loadTime = performance.now();
      analytics.trackPerformance('page_load_time', loadTime);
      
      // Inicializar Web Vitals
      performanceMonitor.trackWebVitals();
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    // Track resource usage periodically (cada 30 segundos)
    const resourceInterval = setInterval(() => {
      performanceMonitor.trackResourceUsage();
    }, 30000);

    // Track antes de que el usuario cierre/recargue la página
    const handleBeforeUnload = () => {
      analytics.trackEvent({
        name: 'session_ended',
        properties: {
          timestamp: Date.now(),
          sessionDuration: performance.now(),
          url: window.location.href
        }
      });
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      clearInterval(resourceInterval);
      window.removeEventListener('load', handleLoad);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [user, analytics]);

  const setUser = (userData: any) => {
    setAnalyticsUser(userData);
  };

  const setGlobalContext = (key: string, value: any) => {
    addAnalyticsContext(key, value);
  };

  const value = {
    analytics,
    setUser,
    setGlobalContext
  };

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
};

export const useAnalyticsContext = () => {
  const context = useContext(AnalyticsContext);
  if (context === undefined) {
    throw new Error('useAnalyticsContext must be used within an AnalyticsProvider');
  }
  return context;
};