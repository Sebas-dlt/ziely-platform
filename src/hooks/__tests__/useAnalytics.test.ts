import { renderHook } from '@testing-library/react';
import { useAnalytics } from '../useAnalytics';
import { datadogRum } from '@datadog/browser-rum';

// Mock Datadog
jest.mock('@datadog/browser-rum', () => ({
  datadogRum: {
    addAction: jest.fn(),
    addError: jest.fn(),
    setUser: jest.fn(),
    addGlobalContext: jest.fn()
  }
}));

// Mock datadog helpers
jest.mock('../../datadog', () => ({
  setAnalyticsUser: jest.fn(),
  addAnalyticsContext: jest.fn(),
  isAnalyticsEnabled: () => true
}));

describe('useAnalytics', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should track events with proper structure', () => {
    const { result } = renderHook(() => useAnalytics());
    
    result.current.trackEvent({
      name: 'test_event',
      properties: { test: true }
    });

    expect(datadogRum.addAction).toHaveBeenCalledWith(
      'test_event',
      expect.objectContaining({
        test: true,
        timestamp: expect.any(Number),
        url: expect.any(String),
        userAgent: expect.any(String),
        viewport: expect.objectContaining({
          width: expect.any(Number),
          height: expect.any(Number)
        })
      })
    );
  });

  it('should track errors with context', () => {
    const { result } = renderHook(() => useAnalytics());
    const testError = new Error('Test error');
    
    result.current.trackError({
      error: testError,
      context: { component: 'TestComponent' }
    });

    expect(datadogRum.addError).toHaveBeenCalledWith(
      testError,
      expect.objectContaining({
        component: 'TestComponent',
        level: 'error',
        timestamp: expect.any(Number),
        stack: expect.any(String),
        message: 'Test error',
        name: 'Error'
      })
    );
  });

  it('should handle analytics failures gracefully', () => {
    (datadogRum.addAction as jest.Mock).mockImplementation(() => {
      throw new Error('Analytics error');
    });

    const { result } = renderHook(() => useAnalytics());
    
    // Should not throw
    expect(() => {
      result.current.trackEvent({
        name: 'test_event',
        properties: { test: true }
      });
    }).not.toThrow();
  });

  it('should track page views correctly', () => {
    const { result } = renderHook(() => useAnalytics());
    
    result.current.trackPageView('test_page', { section: 'dashboard' });

    expect(datadogRum.addAction).toHaveBeenCalledWith(
      'page_view',
      expect.objectContaining({
        page: 'test_page',
        section: 'dashboard',
        referrer: expect.any(String),
        loadTime: expect.any(Number)
      })
    );
  });

  it('should track user actions', () => {
    const { result } = renderHook(() => useAnalytics());
    
    result.current.trackUserAction('click', 'submit_button', { formId: 'test-form' });

    expect(datadogRum.addAction).toHaveBeenCalledWith(
      'user_interaction',
      expect.objectContaining({
        action: 'click',
        element: 'submit_button',
        formId: 'test-form'
      })
    );
  });

  it('should track conversions with funnel data', () => {
    const { result } = renderHook(() => useAnalytics());
    
    result.current.trackConversion('signup_completed', 100, { plan: 'premium' });

    expect(datadogRum.addAction).toHaveBeenCalledWith(
      'conversion',
      expect.objectContaining({
        funnelStep: 'signup_completed',
        value: 100,
        plan: 'premium'
      })
    );
  });

  it('should track performance metrics', () => {
    const { result } = renderHook(() => useAnalytics());
    
    result.current.trackPerformance('api_response_time', 250, 'ms');

    expect(datadogRum.addAction).toHaveBeenCalledWith(
      'performance_metric',
      expect.objectContaining({
        metric: 'api_response_time',
        value: 250,
        unit: 'ms',
        timestamp: expect.any(Number)
      })
    );
  });
});