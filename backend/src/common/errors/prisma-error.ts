import { Prisma } from '../../generated/prisma/client.js';

const unavailableCodes = new Set(['P1001', 'P1002', 'P1017', 'P2024']);

export function getPrismaErrorStatus(exception: unknown): number | undefined {
  if (exception instanceof Prisma.PrismaClientKnownRequestError) {
    if (unavailableCodes.has(exception.code)) {
      return 503;
    }

    switch (exception.code) {
      case 'P2002':
      case 'P2003':
      case 'P2034':
        return 409;

      case 'P2025':
        return 404;

      default:
        return 500;
    }
  }

  if (exception instanceof Prisma.PrismaClientInitializationError) {
    return exception.errorCode && unavailableCodes.has(exception.errorCode) ? 503 : 500;
  }

  return undefined;
}
