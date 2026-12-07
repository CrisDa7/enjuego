import { randomUUID } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

export const REQUEST_ID_HEADER = 'X-Request-Id';

const requestIds = new WeakMap<Response, string>();

export function getOrCreateRequestId(response: Response): string {
  const existing = requestIds.get(response);

  if (existing) {
    return existing;
  }

  const requestId = randomUUID();

  requestIds.set(response, requestId);

  return requestId;
}

export function requestIdMiddleware(
  _request: Request,
  response: Response,
  next: NextFunction
): void {
  response.setHeader(REQUEST_ID_HEADER, getOrCreateRequestId(response));

  next();
}
