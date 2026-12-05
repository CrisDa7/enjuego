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

  describe('Configuration integration', () => {
    it('should expose validated application configuration', () => {
      const config =
        app.get<ConfigService<Environment, true>>(ConfigService);

      expect(
        config.getOrThrow('APP_ENV', { infer: true }),
      ).toBe('test');
    });

    it('should expose the validated runtime environment', () => {
      const config =
        app.get<ConfigService<Environment, true>>(ConfigService);

      expect(
        config.getOrThrow('NODE_ENV', { infer: true }),
      ).toBe('test');
    });

    it('should expose the port as a number', () => {
      const config =
        app.get<ConfigService<Environment, true>>(ConfigService);

      expect(
        config.getOrThrow('PORT', { infer: true }),
      ).toBe(3000);
    });

    it('should expose the database timeout as a number', () => {
      const config =
        app.get<ConfigService<Environment, true>>(ConfigService);

      expect(
        config.getOrThrow(
          'DATABASE_CONNECTION_TIMEOUT_MS',
          { infer: true },
        ),
      ).toBe(5000);
    });

    it('should expose CORS origins as an array', () => {
      const config =
        app.get<ConfigService<Environment, true>>(ConfigService);

      expect(
        config.getOrThrow('CORS_ORIGINS', { infer: true }),
      ).toEqual(['http://localhost:3039']);
    });

    it('should allow requests from configured origins', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .set('Origin', 'http://localhost:3039')
        .expect(200)
        .expect(
          'Access-Control-Allow-Origin',
          'http://localhost:3039',
        );
    });

    it('should not grant CORS access to unknown origins', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .set('Origin', 'https://untrusted.example.com')
        .expect(200)
        .expect((response) => {
          expect(
            response.headers['access-control-allow-origin'],
          ).toBeUndefined();
        });
    });

    it('should handle allowed preflight requests', () => {
      return request(app.getHttpServer())
        .options('/api/v1/health')
        .set('Origin', 'http://localhost:3039')
        .set('Access-Control-Request-Method', 'GET')
        .expect(204)
        .expect(
          'Access-Control-Allow-Origin',
          'http://localhost:3039',
        );
    });

    it('should not enable cross-origin credentials', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .set('Origin', 'http://localhost:3039')
        .expect(200)
        .expect((response) => {
          expect(
            response.headers['access-control-allow-credentials'],
          ).toBeUndefined();
        });
    });

    it('should allow requests without an Origin header', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .expect(200);
    });
  });

});
