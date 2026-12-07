import { HttpException, Logger } from '@nestjs/common';
import type { ArgumentsHost } from '@nestjs/common';
import type { Request, Response } from 'express';

import { GlobalExceptionFilter } from './global-exception.filter.js';
import { getOrCreateRequestId, requestIdMiddleware } from './request-id.middleware.js';

function createContext(headersSent = false) {
  const response = {
    headersSent,
    setHeader: vi.fn(),
    status: vi.fn(),
    json: vi.fn(),
    end: vi.fn(),
  };

  response.status.mockReturnValue(response);

  const host = {
    switchToHttp: () => ({
      getResponse: () => response,
    }),
  } as unknown as ArgumentsHost;

  return {
    response,
    httpResponse: response as unknown as Response,
    host,
  };
}

describe('Global exception filter', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns safe HTTP errors without logging private messages', () => {
    const logger = vi.spyOn(Logger.prototype, 'error').mockImplementation(() => undefined);

    const { response, host } = createContext();

    new GlobalExceptionFilter().catch(new HttpException('PRIVATE_INFORMATION', 403), host);

    expect(response.status).toHaveBeenCalledWith(403);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: false,
        statusCode: 403,
        code: 'FORBIDDEN',
      })
    );

    expect(response.json).not.toHaveBeenCalledWith(
      expect.objectContaining({
        message: 'PRIVATE_INFORMATION',
      })
    );

    expect(logger).not.toHaveBeenCalled();
  });

  it('correlates server errors with secure internal logs', () => {
    const logger = vi.spyOn(Logger.prototype, 'error').mockImplementation(() => undefined);

    const { response, httpResponse, host } = createContext();

    const requestId = getOrCreateRequestId(httpResponse);

    const error = new Error('PRIVATE_DATABASE_PASSWORD');
    error.stack = 'PRIVATE_STACK_TRACE';

    new GlobalExceptionFilter().catch(error, host);

    expect(response.status).toHaveBeenCalledWith(500);

    expect(response.setHeader).toHaveBeenCalledWith('X-Request-Id', requestId);

    expect(response.setHeader).toHaveBeenCalledWith('Cache-Control', 'no-store');

    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: 500,
        code: 'INTERNAL_SERVER_ERROR',
        requestId,
        message: 'No pudimos completar tu solicitud.',
      })
    );

    expect(logger).toHaveBeenCalledTimes(1);

    expect(logger).toHaveBeenCalledWith(expect.stringContaining(requestId));

    expect(logger).not.toHaveBeenCalledWith(expect.stringContaining('PRIVATE_DATABASE_PASSWORD'));

    expect(logger).not.toHaveBeenCalledWith(expect.stringContaining('PRIVATE_STACK_TRACE'));
  });

  it('does not write headers when the response already started', () => {
    const { response, host } = createContext(true);

    new GlobalExceptionFilter().catch(new HttpException('Unexpected', 400), host);

    expect(response.end).toHaveBeenCalledTimes(1);
    expect(response.setHeader).not.toHaveBeenCalled();
    expect(response.status).not.toHaveBeenCalled();
    expect(response.json).not.toHaveBeenCalled();
  });

  it('preserves the identifier throughout the request lifecycle', () => {
    const { response, httpResponse } = createContext();
    const next = vi.fn();

    requestIdMiddleware({} as Request, httpResponse, next);

    const requestId = getOrCreateRequestId(httpResponse);

    expect(response.setHeader).toHaveBeenCalledWith('X-Request-Id', requestId);

    expect(getOrCreateRequestId(httpResponse)).toBe(requestId);
    expect(next).toHaveBeenCalledTimes(1);
  });

  it('isolates identifiers between responses', () => {
    const first = createContext();
    const second = createContext();

    expect(getOrCreateRequestId(first.httpResponse)).not.toBe(
      getOrCreateRequestId(second.httpResponse)
    );
  });
});
