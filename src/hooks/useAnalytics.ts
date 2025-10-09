import { datadogRum } from '@datadog/browser-rum';
import { setAnalyticsUser } from '../datadog';

interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
  user?: {
    id: string;
    email?: string;
    type?: 'client' | 'developer' | 'admin';
    plan?: string;
    tokens?: number;
  };
}

interface AnalyticsError {
  error: Error;
  context?: Record<string, any>;
  level?: 'info' | 'warning' | 'error' | 'critical';
}

export const useAnalytics = () => {
  const trackEvent = ({ name, properties = {}, user }: AnalyticsEvent) => {
    try {
      // Agregar contexto temporal y de navegador
      const eventData = {
        ...properties,
        timestamp: Date.now(),
        url: window.location.href,
        userAgent: navigator.userAgent,
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight
        }
      };

      // Si hay info de usuario, la agregamos
      if (user) {
        setAnalyticsUser(user);
      }

      datadogRum.addAction(name, eventData);
      
      // Log en desarrollo para debugging
      if (import.meta.env.DEV) {
        console.log('📊 Analytics Event:', name, eventData);
      }
    } catch (error) {
      console.warn('Analytics tracking failed:', error);
    }
  };

  const trackError = ({ error, context = {}, level = 'error' }: AnalyticsError) => {
    try {
      const errorContext = {
        ...context,
        level,
        timestamp: Date.now(),
        url: window.location.href,
        stack: error.stack,
        message: error.message,
        name: error.name
      };

      datadogRum.addError(error, errorContext);
      
      // También enviarlo a console en desarrollo
      if (import.meta.env.DEV) {
        console.error('🚨 Analytics Error:', error, errorContext);
      }
    } catch (e) {
      console.warn('Error tracking failed:', e);
    }
  };

  const trackPageView = (pageName: string, properties?: Record<string, any>) => {
    trackEvent({
      name: 'page_view',
      properties: { 
        page: pageName, 
        referrer: document.referrer,
        loadTime: performance.now(),
        ...properties 
      }
    });
  };

  const trackUserAction = (action: string, element: string, properties?: Record<string, any>) => {
    trackEvent({
      name: 'user_interaction',
      properties: {
        action, // 'click', 'submit', 'scroll', etc.
        element,
        ...properties
      }
    });
  };

  const trackConversion = (funnelStep: string, value?: number, properties?: Record<string, any>) => {
    trackEvent({
      name: 'conversion',
      properties: {
        funnelStep,
        value,
        ...properties
      }
    });
  };

  const trackPerformance = (metric: string, value: number, unit: string = 'ms') => {
    trackEvent({
      name: 'performance_metric',
      properties: {
        metric,
        value,
        unit,
        timestamp: Date.now()
      }
    });
  };

  return { 
    trackEvent, 
    trackError, 
    trackPageView, 
    trackUserAction, 
    trackConversion, 
    trackPerformance 
  };
};