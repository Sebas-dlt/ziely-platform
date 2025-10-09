import { datadogRum } from '@datadog/browser-rum';
import { useAnalytics } from '../hooks/useAnalytics';

export class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private analytics = useAnalytics();

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  // Monitor operaciones async (AI, API calls, etc.)
  async monitorAsyncOperation<T>(
    operationName: string, 
    operation: () => Promise<T>,
    context?: Record<string, any>
  ): Promise<T> {
    const startTime = performance.now();
    const startTimestamp = Date.now();
    
    try {
      datadogRum.addAction(`${operationName}_started`, { 
        timestamp: startTimestamp,
        ...context 
      });

      const result = await operation();
      const duration = performance.now() - startTime;
      
      datadogRum.addAction(`${operationName}_completed`, {
        duration,
        timestamp: startTimestamp,
        success: true,
        ...context
      });

      this.analytics.trackPerformance(operationName, duration);

      return result;
    } catch (error) {
      const duration = performance.now() - startTime;
      
      datadogRum.addError(error as Error, {
        operation: operationName,
        duration,
        timestamp: startTimestamp,
        ...context
      });

      this.analytics.trackError({ 
        error: error as Error, 
        context: { operation: operationName, duration, ...context } 
      });

      throw error;
    }
  }

  // Monitor carga de componentes
  monitorComponentRender(componentName: string, renderTime: number) {
    this.analytics.trackPerformance(`component_render_${componentName}`, renderTime);
  }

  // Monitor consumo de tokens
  trackTokenConsumption(operation: string, tokensUsed: number, remainingTokens: number, cost?: number) {
    datadogRum.addAction('tokens_consumed', {
      operation,
      tokensUsed,
      remainingTokens,
      cost,
      timestamp: Date.now(),
      efficiency: tokensUsed / (tokensUsed + remainingTokens) // ratio de consumo
    });
  }

  // Monitor memoria y recursos
  trackResourceUsage() {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      this.analytics.trackEvent({
        name: 'resource_usage',
        properties: {
          usedJSHeapSize: memory.usedJSHeapSize,
          totalJSHeapSize: memory.totalJSHeapSize,
          jsHeapSizeLimit: memory.jsHeapSizeLimit,
          timestamp: Date.now()
        }
      });
    }
  }

  // Monitor errores de red
  trackNetworkError(url: string, method: string, status: number, error: string) {
    this.analytics.trackError({
      error: new Error(`Network Error: ${method} ${url}`),
      context: {
        url,
        method,
        status,
        error,
        type: 'network_error'
      },
      level: 'error'
    });
  }

  // Monitor Web Vitals básicos
  trackWebVitals() {
    // Core Web Vitals
    if ('getEntriesByType' in performance) {
      // FCP - First Contentful Paint
      const fcpEntry = performance.getEntriesByType('paint')
        .find(entry => entry.name === 'first-contentful-paint');
      if (fcpEntry) {
        this.analytics.trackPerformance('first_contentful_paint', fcpEntry.startTime);
      }

      // LCP - Largest Contentful Paint
      if ('PerformanceObserver' in window) {
        try {
          const lcpObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];
            this.analytics.trackPerformance('largest_contentful_paint', lastEntry.startTime);
          });
          lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
        } catch (error) {
          console.warn('LCP observer failed:', error);
        }
      }
    }
  }
}

export const performanceMonitor = PerformanceMonitor.getInstance();