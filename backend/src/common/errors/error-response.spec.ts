import { HttpException } from '@nestjs/common';
import { createErrorResponse } from './error-response.js';

describe('Global error response contract', () => {
  it.each([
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
  ] as const)('normalizes HTTP %i as %s', (status, code) => {
    const response = createErrorResponse(
      new HttpException('PRIVATE_INFORMATION', status),
      'test-request-id'
    );

    expect(response).toEqual({
      success: false,
      statusCode: status,
      code,
      message: expect.any(String),
      requestId: 'test-request-id',
      timestamp: expect.any(String),
    });

    expect(JSON.stringify(response)).not.toContain('PRIVATE_INFORMATION');

    expect(new Date(response.timestamp).toISOString()).toBe(response.timestamp);
  });

  it.each([200, 399, 600, 400.5, NaN])('normalizes invalid exception status %s', (status) => {
    const response = createErrorResponse(
      new HttpException('PRIVATE_INFORMATION', status),
      'test-request-id'
    );

    expect(response.statusCode).toBe(500);
    expect(response.code).toBe('INTERNAL_SERVER_ERROR');
  });

  it('does not expose unexpected exception messages', () => {
    const response = createErrorResponse(new Error('PRIVATE_STACK_INFORMATION'), 'test-request-id');

    expect(response.statusCode).toBe(500);
    expect(JSON.stringify(response)).not.toContain('PRIVATE_STACK_INFORMATION');
  });

  it('does not trust arbitrary error objects', () => {
    const response = createErrorResponse(
      {
        statusCode: 403,
        message: 'PRIVATE_OBJECT',
      },
      'test-request-id'
    );

    expect(response.statusCode).toBe(500);
    expect(JSON.stringify(response)).not.toContain('PRIVATE_OBJECT');
  });
});
