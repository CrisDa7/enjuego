import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { PrismaService } from '../src/modules/database/prisma.service.js';
import { ConfigService } from '@nestjs/config';
import { configureApplication } from '../src/config/configure-application.js';
import type { Environment } from '../src/config/env.schema.js';

describe('Health endpoint (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue({
        onModuleInit: async () => {},
        onModuleDestroy: async () => {},
      })
      .compile();

    app = moduleFixture.createNestApplication();
    configureApplication(app);

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/v1/health returns HTTP 200', () => {
    return request(app.getHttpServer()).get('/api/v1/health').expect(200);
  });

  it('GET /api/v1/health returns the service status', () => {
    return request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200)
      .expect(({ body }) => {
        expect(body.status).toBe('ok');
        expect(body.service).toBe('EnJuego');
        expect(typeof body.timestamp).toBe('string');
      });
  });

  it('GET /health without the API prefix returns 404', () => {
    return request(app.getHttpServer()).get('/health').expect(404);
  });

  it('GET /api/v1/nonexistent returns 404', () => {
    return request(app.getHttpServer()).get('/api/v1/nonexistent').expect(404);
  });

  describe('Request tracing integration', () => {
    const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    it('assigns a request identifier to successful responses', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .expect(200)
        .expect('X-Request-Id', uuidPattern);
    });

    it('generates different identifiers for separate requests', async () => {
      const first = await request(app.getHttpServer()).get('/api/v1/health').expect(200);

      const second = await request(app.getHttpServer()).get('/api/v1/health').expect(200);

      expect(first.headers['x-request-id']).toMatch(uuidPattern);
      expect(second.headers['x-request-id']).toMatch(uuidPattern);
      expect(first.headers['x-request-id']).not.toBe(second.headers['x-request-id']);
    });

    it('ignores identifiers supplied by external clients', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .set('X-Request-Id', 'UNTRUSTED_CLIENT_ID')
        .expect(200)
        .expect('X-Request-Id', uuidPattern);
    });

    it('uses the same identifier in error headers and bodies', () => {
      return request(app.getHttpServer())
        .get('/api/v1/nonexistent')
        .expect(404)
        .expect('Cache-Control', 'no-store')
        .expect('X-Request-Id', uuidPattern)
        .expect((response) => {
          expect(response.body).toMatchObject({
            success: false,
            statusCode: 404,
            code: 'RESOURCE_NOT_FOUND',
            requestId: response.headers['x-request-id'],
          });
        });
    });

    it('exposes the request identifier through CORS', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .set('Origin', 'http://localhost:3039')
        .expect(200)
        .expect('Access-Control-Expose-Headers', 'X-Request-Id');
    });

    it('assigns an identifier to preflight requests', () => {
      return request(app.getHttpServer())
        .options('/api/v1/health')
        .set('Origin', 'http://localhost:3039')
        .set('Access-Control-Request-Method', 'GET')
        .expect(204)
        .expect('X-Request-Id', uuidPattern);
    });

    it('handles malformed JSON without exposing its contents', () => {
      return request(app.getHttpServer())
        .post('/api/v1/health')
        .set('Content-Type', 'application/json')
        .send('{"private":"SENSITIVE_INFORMATION",')
        .expect(400)
        .expect('X-Request-Id', uuidPattern)
        .expect((response) => {
          expect(response.body).toMatchObject({
            success: false,
            statusCode: 400,
            code: 'BAD_REQUEST',
            requestId: response.headers['x-request-id'],
          });

          expect(response.text).not.toContain('SENSITIVE_INFORMATION');
        });
    });
  });

  describe('Configuration integration', () => {
    it('should expose validated application configuration', () => {
      const config = app.get<ConfigService<Environment, true>>(ConfigService);

      expect(config.getOrThrow('APP_ENV', { infer: true })).toBe('test');
    });

    it('should expose the validated runtime environment', () => {
      const config = app.get<ConfigService<Environment, true>>(ConfigService);

      expect(config.getOrThrow('NODE_ENV', { infer: true })).toBe('test');
    });

    it('should expose the port as a number', () => {
      const config = app.get<ConfigService<Environment, true>>(ConfigService);

      expect(config.getOrThrow('PORT', { infer: true })).toBe(3000);
    });

    it('should expose the database timeout as a number', () => {
      const config = app.get<ConfigService<Environment, true>>(ConfigService);

      expect(config.getOrThrow('DATABASE_CONNECTION_TIMEOUT_MS', { infer: true })).toBe(5000);
    });

    it('should expose CORS origins as an array', () => {
      const config = app.get<ConfigService<Environment, true>>(ConfigService);

      expect(config.getOrThrow('CORS_ORIGINS', { infer: true })).toEqual(['http://localhost:3039']);
    });

    it('should allow requests from configured origins', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .set('Origin', 'http://localhost:3039')
        .expect(200)
        .expect('Access-Control-Allow-Origin', 'http://localhost:3039');
    });

    it('should not grant CORS access to unknown origins', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .set('Origin', 'https://untrusted.example.com')
        .expect(200)
        .expect((response) => {
          expect(response.headers['access-control-allow-origin']).toBeUndefined();
        });
    });

    it('should handle allowed preflight requests', () => {
      return request(app.getHttpServer())
        .options('/api/v1/health')
        .set('Origin', 'http://localhost:3039')
        .set('Access-Control-Request-Method', 'GET')
        .expect(204)
        .expect('Access-Control-Allow-Origin', 'http://localhost:3039');
    });

    it('should not enable cross-origin credentials', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .set('Origin', 'http://localhost:3039')
        .expect(200)
        .expect((response) => {
          expect(response.headers['access-control-allow-credentials']).toBeUndefined();
        });
    });

    it('should allow requests without an Origin header', () => {
      return request(app.getHttpServer()).get('/api/v1/health').expect(200);
    });
  });
});
