import { describe, it, expect } from 'vitest';
import { healthCheck, type HealthResponse } from '../src/shared/health';

describe('healthCheck', () => {
  it('should return ok status', () => {
    const result = healthCheck();
    
    expect(result.status).toBe('ok');
  });

  it('should return a timestamp', () => {
    const before = Date.now();
    const result = healthCheck();
    const after = Date.now();

    expect(result.timestamp).toBeGreaterThanOrEqual(before);
    expect(result.timestamp).toBeLessThanOrEqual(after);
  });

  it('should return correct shape', () => {
    const result = healthCheck();

    expect(result).toHaveProperty('status');
    expect(result).toHaveProperty('timestamp');
    expect(typeof result.status).toBe('string');
    expect(typeof result.timestamp).toBe('number');
  });
});