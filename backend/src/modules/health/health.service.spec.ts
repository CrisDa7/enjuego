import { HealthService } from './health.service.js';

describe('HealthService', () => {
  const service = new HealthService();

  it('should report the service as operational', () => {
    expect(service.getHealth().status).toBe('ok');
  });

  it('should identify the EnJuego service', () => {
    expect(service.getHealth().service).toBe('EnJuego');
  });

  it('should return a valid ISO timestamp', () => {
    const { timestamp } = service.getHealth();

    expect(new Date(timestamp).toISOString()).toBe(timestamp);
  });
});
