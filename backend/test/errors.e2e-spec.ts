import { Controller, Get, Param, HttpException, Logger } from '@nestjs/common';

import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';

import { AppModule } from '../src/app.module.js';
import { configureApplication } from '../src/config/configure-application.js';
import { PrismaService } from '../src/modules/database/prisma.service.js';
import { Prisma } from '../src/generated/prisma/client.js';

type Scenario = {
  name: string;
  status: number;
  code: string;
  create: () => Error;
};

const privateMessage = 'PRIVATE_SERVER_INFORMATION';

const httpScenarios: Scenario[] = (
  [
    [400, 'BAD_REQUEST'],
    [401, 'UNAUTHORIZED'],
    [403, 'FORBIDDEN'],
    [404, 'RESOURCE_NOT_FOUND'],
    [405, 'METHOD_NOT_ALLOWED'],
    [408, 'REQUEST_TIMEOUT'],
    [409, 'RESOURCE_CONFLICT'],
    [413, 'PAYLOAD_TOO_LARGE'],
    [415, 'UNSUPPORTED_MEDIA_TYPE'],
    [422, 'VALIDATION_ERROR'],
    [429, 'TOO_MANY_REQUESTS'],
    [500, 'INTERNAL_SERVER_ERROR'],
    [502, 'BAD_GATEWAY'],
    [503, 'SERVICE_UNAVAILABLE'],
    [504, 'GATEWAY_TIMEOUT'],
    [418, 'HTTP_ERROR'],
    [599, 'INTERNAL_SERVER_ERROR'],
  ] as const
).map(([status, code]) => ({
  name: `http-${status}`,
  status,
  code,
  create: () => new HttpException(privateMessage, status),
}));

const invalidStatusScenarios: Scenario[] = [200, 399, 600, 400.5, NaN].map((status, index) => ({
  name: `invalid-status-${index}`,
  status: 500,
  code: 'INTERNAL_SERVER_ERROR',
  create: () => new HttpException(privateMessage, status),
}));

const prismaScenarios: Scenario[] = (
  [
    ['P2002', 409, 'RESOURCE_CONFLICT'],
    ['P2003', 409, 'RESOURCE_CONFLICT'],
    ['P2034', 409, 'RESOURCE_CONFLICT'],
    ['P2025', 404, 'RESOURCE_NOT_FOUND'],
    ['P1001', 503, 'SERVICE_UNAVAILABLE'],
    ['P1002', 503, 'SERVICE_UNAVAILABLE'],
    ['P1017', 503, 'SERVICE_UNAVAILABLE'],
    ['P2024', 503, 'SERVICE_UNAVAILABLE'],
    ['P2010', 500, 'INTERNAL_SERVER_ERROR'],
    ['P9999', 500, 'INTERNAL_SERVER_ERROR'],
  ] as const
).map(([prismaCode, status, code]) => ({
  name: `prisma-${prismaCode}`,
  status,
  code,
  create: () =>
    new Prisma.PrismaClientKnownRequestError(privateMessage, {
      code: prismaCode,
      clientVersion: '7.10.1',
      meta: {
        target: ['PRIVATE_DATABASE_COLUMN'],
      },
    }),
}));

const initializationScenarios: Scenario[] = [
  {
    name: 'database-unavailable',
    status: 503,
    code: 'SERVICE_UNAVAILABLE',
    create: () => new Prisma.PrismaClientInitializationError(privateMessage, '7.10.1', 'P1001'),
  },
  {
    name: 'database-invalid-credentials',
    status: 500,
    code: 'INTERNAL_SERVER_ERROR',
    create: () => new Prisma.PrismaClientInitializationError(privateMessage, '7.10.1', 'P1000'),
  },
  {
    name: 'database-unknown-initialization',
    status: 500,
    code: 'INTERNAL_SERVER_ERROR',
    create: () => new Prisma.PrismaClientInitializationError(privateMessage, '7.10.1'),
  },
];

const scenarios: Scenario[] = [
  ...httpScenarios,
  ...invalidStatusScenarios,
  ...prismaScenarios,
  ...initializationScenarios,
  {
    name: 'unexpected-error',
    status: 500,
    code: 'INTERNAL_SERVER_ERROR',
    create: () => new Error(privateMessage),
  },
];

const scenarioMap = new Map(scenarios.map((scenario) => [scenario.name, scenario]));

// Test-only controller. Never registered in AppModule.
@Controller('test-errors')
class ErrorTestController {
  @Get(':scenario')
  fail(@Param('scenario') name: string): never {
    const scenario = scenarioMap.get(name);

    throw scenario?.create() ?? new Error(privateMessage);
  }
}

describe('Global HTTP error handling', () => {
  let app: INestApplication<App>;

  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
      controllers: [ErrorTestController],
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

  afterEach(() => {
    vi.restoreAllMocks();
  });

  afterAll(async () => {
    await app.close();
  });

  it.each(scenarios)(
    '$name returns HTTP $status with a safe response',
    async ({ name, status, code }) => {
      const logger = vi.spyOn(Logger.prototype, 'error').mockImplementation(() => undefined);

      const response = await request(app.getHttpServer())
        .get(`/api/v1/test-errors/${name}`)
        .expect(status)
        .expect('Content-Type', /json/)
        .expect('Cache-Control', 'no-store')
        .expect('X-Request-Id', uuidPattern);

      const requestId = String(response.headers['x-request-id']);

      expect(response.body).toEqual({
        success: false,
        statusCode: status,
        code,
        message: expect.any(String),
        requestId,
        timestamp: expect.any(String),
      });

      expect(response.text).not.toContain(privateMessage);

      expect(response.text).not.toContain('PRIVATE_DATABASE_COLUMN');

      expect(response.body).not.toHaveProperty('stack');
      expect(response.body).not.toHaveProperty('meta');

      if (status >= 500) {
        expect(logger).toHaveBeenCalledTimes(1);

        expect(logger).toHaveBeenCalledWith(expect.stringContaining(requestId));

        expect(JSON.stringify(logger.mock.calls)).not.toContain(privateMessage);

        expect(JSON.stringify(logger.mock.calls)).not.toContain('PRIVATE_DATABASE_COLUMN');
      } else {
        expect(logger).not.toHaveBeenCalled();
      }
    }
  );
});
