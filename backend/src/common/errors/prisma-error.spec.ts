import { Prisma } from '../../generated/prisma/client.js';
import { createErrorResponse } from './error-response.js';
import { getPrismaErrorStatus } from './prisma-error.js';

function knownError(code: string) {
  return new Prisma.PrismaClientKnownRequestError('PRIVATE_DATABASE_INFORMATION', {
    code,
    clientVersion: '7.10.1',
    meta: {
      target: ['private_column'],
    },
  });
}

describe('Prisma error classification', () => {
  it.each([
    ['P2002', 409],
    ['P2003', 409],
    ['P2034', 409],
    ['P2025', 404],
    ['P1001', 503],
    ['P1002', 503],
    ['P1017', 503],
    ['P2024', 503],
    ['P2010', 500],
    ['P9999', 500],
  ] as const)('maps %s to HTTP %i', (code, status) => {
    expect(getPrismaErrorStatus(knownError(code))).toBe(status);
  });

  it.each(['P1001', 'P1002', 'P1017'])(
    'handles unavailable database initialization: %s',
    (code) => {
      const error = new Prisma.PrismaClientInitializationError(
        'PRIVATE_CONNECTION_INFORMATION',
        '7.10.1',
        code
      );

      expect(getPrismaErrorStatus(error)).toBe(503);
    }
  );

  it('handles invalid database credentials as internal errors', () => {
    const error = new Prisma.PrismaClientInitializationError(
      'PRIVATE_CREDENTIALS',
      '7.10.1',
      'P1000'
    );

    expect(getPrismaErrorStatus(error)).toBe(500);
  });

  it('handles initialization errors without a code', () => {
    const error = new Prisma.PrismaClientInitializationError('PRIVATE_INFORMATION', '7.10.1');

    expect(getPrismaErrorStatus(error)).toBe(500);
  });

  it('does not classify arbitrary errors as Prisma errors', () => {
    expect(getPrismaErrorStatus(new Error('unexpected'))).toBeUndefined();
  });

  it('does not trust objects with a simulated Prisma code', () => {
    expect(getPrismaErrorStatus({ code: 'P2002' })).toBeUndefined();
  });

  it('never exposes Prisma messages or metadata', () => {
    const response = createErrorResponse(knownError('P2002'), 'test-request-id');

    expect(response.statusCode).toBe(409);
    expect(response.code).toBe('RESOURCE_CONFLICT');
    expect(response.requestId).toBe('test-request-id');

    const serialized = JSON.stringify(response);

    expect(serialized).not.toContain('PRIVATE_DATABASE_INFORMATION');
    expect(serialized).not.toContain('private_column');
    expect(serialized).not.toContain('P2002');
  });
});
