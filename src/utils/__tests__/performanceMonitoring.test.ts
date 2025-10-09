import { performanceMonitor } from '../performanceMonitoring';
import { datadogRum } from '@datadog/browser-rum';

// Mock Datadog
jest.mock('@datadog/browser-rum', () => ({
  datadogRum: {
    addAction: jest.fn(),
    addError: jest.fn()
  }
}));

// Mock useAnalytics
jest.mock('../hooks/useAnalytics', () => ({
  useAnalytics: () => ({
    trackPerformance: jest.fn(),
    trackEvent: jest.fn(),
    trackError: jest.fn()
  })
}));

describe('PerformanceMonitor', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('monitorAsyncOperation', () => {
    it('should monitor async operations successfully', async () => {
      const mockOperation = jest.fn().mockResolvedValue('success');
      
      const result = await performanceMonitor.monitorAsyncOperation(
        'test_operation',
        mockOperation,
        { context: 'test' }
      );

      expect(result).toBe('success');
      expect(datadogRum.addAction).toHaveBeenCalledWith(
        'test_operation_started',
        expect.objectContaining({ context: 'test' })
      );
      expect(datadogRum.addAction).toHaveBeenCalledWith(
        'test_operation_completed',
        expect.objectContaining({
          context: 'test',
          success: true,
          duration: expect.any(Number)
        })
      );
    });

    it('should handle operation failures', async () => {
      const mockError = new Error('Operation failed');
      const mockOperation = jest.fn().mockRejectedValue(mockError);
      
      await expect(
        performanceMonitor.monitorAsyncOperation('test_operation', mockOperation)
      ).rejects.toThrow('Operation failed');

      expect(datadogRum.addError).toHaveBeenCalledWith(
        mockError,
        expect.objectContaining({
          operation: 'test_operation',
          duration: expect.any(Number)
        })
      );
    });

    it('should track performance metrics', async () => {
      const mockOperation = jest.fn().mockResolvedValue('success');
      
      await performanceMonitor.monitorAsyncOperation(
        'test_operation',
        mockOperation
      );

      // Should track both start and completion
      expect(datadogRum.addAction).toHaveBeenCalledTimes(2);
    });
  });

  describe('trackTokenConsumption', () => {
    it('should track token consumption', () => {
      performanceMonitor.trackTokenConsumption('ai_request', 100, 900, 0.20);

      expect(datadogRum.addAction).toHaveBeenCalledWith(
        'tokens_consumed',
        expect.objectContaining({
          operation: 'ai_request',
          tokensUsed: 100,
          remainingTokens: 900,
          cost: 0.20,
          efficiency: expect.any(Number),
          timestamp: expect.any(Number)
        })
      );
    });

    it('should calculate efficiency correctly', () => {
      performanceMonitor.trackTokenConsumption('ai_request', 100, 900);

      expect(datadogRum.addAction).toHaveBeenCalledWith(
        'tokens_consumed',
        expect.objectContaining({
          efficiency: 0.1 // 100 / (100 + 900)
        })
      );
    });
  });

  describe('trackNetworkError', () => {
    it('should track network errors', () => {
      performanceMonitor.trackNetworkError(
        'https://api.example.com/data',
        'GET',
        500,
        'Internal Server Error'
      );

      // Should create error and track it
      expect(datadogRum.addError).toHaveBeenCalled();
    });
  });
});