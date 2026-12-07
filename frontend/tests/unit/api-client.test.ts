import { vi, it, expect, describe, beforeEach } from 'vitest';

import { apiRequest, readRequestId } from 'src/lib/api';

const fetchMock = vi.fn<typeof fetch>();

const requestId = '550e8400-e29b-41d4-a716-446655440000';

describe('Centralized API client', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  it('returns successful JSON responses', async () => {
    fetchMock.mockResolvedValue(Response.json({ status: 'ok' }));

    await expect(apiRequest('health')).resolves.toEqual({
      status: 'ok',
    });

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/v1/health',
      expect.objectContaining({
        credentials: 'omit',
        redirect: 'error',
        cache: 'no-store',
      })
    );
  });

  it('encodes query parameters safely', async () => {
    fetchMock.mockResolvedValue(Response.json([]));

    await apiRequest('championships', {
      query: new URLSearchParams({ search: 'Liga local' }),
    });

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/v1/championships?search=Liga+local',
      expect.any(Object)
    );
  });

  it.each([204, 205])('supports empty HTTP %i responses', async (status) => {
    fetchMock.mockResolvedValue(new Response(null, { status }));

    await expect(apiRequest('health')).resolves.toBeUndefined();
  });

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
  ])('normalizes HTTP %i as %s', async (status, code) => {
    fetchMock.mockResolvedValue(
      Response.json(
        { message: 'PRIVATE_SERVER_INFORMATION' },
        {
          status,
          headers: { 'X-Request-Id': requestId },
        }
      )
    );

    await expect(apiRequest('health')).rejects.toMatchObject({
      name: 'ApiError',
      code,
      statusCode: status,
      requestId,
    });
  });

  it('does not expose original server error messages', async () => {
    fetchMock.mockResolvedValue(
      Response.json({ message: 'PRIVATE_SERVER_INFORMATION' }, { status: 500 })
    );

    await expect(apiRequest('health')).rejects.toThrow('No pudimos completar tu solicitud.');
  });

  it('handles network failures safely', async () => {
    fetchMock.mockRejectedValue(new Error('PRIVATE_NETWORK_INFORMATION'));

    await expect(apiRequest('health')).rejects.toMatchObject({
      code: 'NETWORK_ERROR',
      statusCode: null,
    });
  });

  it('rejects invalid JSON', async () => {
    fetchMock.mockResolvedValue(
      new Response('{invalid', {
        headers: { 'Content-Type': 'application/json' },
      })
    );

    await expect(apiRequest('health')).rejects.toMatchObject({
      code: 'INVALID_RESPONSE',
    });
  });

  it('rejects unexpected HTML responses', async () => {
    fetchMock.mockResolvedValue(
      new Response('<html>Unexpected page</html>', {
        headers: { 'Content-Type': 'text/html' },
      })
    );

    await expect(apiRequest('health')).rejects.toMatchObject({
      code: 'INVALID_RESPONSE',
    });
  });

  it('accepts JSON structured media types', async () => {
    fetchMock.mockResolvedValue(
      new Response('{"status":"ok"}', {
        headers: {
          'Content-Type': 'application/vnd.enjuego+json',
        },
      })
    );

    await expect(apiRequest('health')).resolves.toEqual({
      status: 'ok',
    });
  });

  it.each([
    '',
    '../health',
    '/health',
    'https://external.example.com',
    '//external.example.com',
    'health?unsafe=true',
    'health/%2e%2e',
    'health\\unsafe',
  ])('rejects invalid endpoint %s', async (endpoint) => {
    await expect(apiRequest(endpoint)).rejects.toMatchObject({
      code: 'INVALID_REQUEST',
    });

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each([0, -1, 1.5, 120001, NaN])('rejects invalid timeout %s', async (timeoutMs) => {
    await expect(apiRequest('health', { timeoutMs })).rejects.toMatchObject({
      code: 'INVALID_REQUEST',
    });

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('handles an already cancelled request', async () => {
    const controller = new AbortController();

    controller.abort();

    await expect(
      apiRequest('health', {
        signal: controller.signal,
      })
    ).rejects.toMatchObject({
      code: 'REQUEST_CANCELLED',
    });

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('cancels an ongoing request', async () => {
    const controller = new AbortController();

    fetchMock.mockImplementation(
      (_input, init) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => reject(new Error('aborted')), {
            once: true,
          });
        })
    );

    const pending = apiRequest('health', {
      signal: controller.signal,
    });

    const assertion = expect(pending).rejects.toMatchObject({
      code: 'REQUEST_CANCELLED',
    });

    controller.abort();

    await assertion;
  });

  it('enforces request timeout', async () => {
    vi.useFakeTimers();

    fetchMock.mockImplementation(
      (_input, init) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => reject(new Error('aborted')), {
            once: true,
          });
        })
    );

    const pending = apiRequest('health', {
      timeoutMs: 100,
    });

    const assertion = expect(pending).rejects.toMatchObject({
      code: 'REQUEST_TIMEOUT',
    });

    await vi.advanceTimersByTimeAsync(100);

    await assertion;
  });

  it('accepts valid request identifiers', () => {
    expect(readRequestId(new Headers({ 'X-Request-Id': requestId }))).toBe(requestId);
  });

  it('rejects invalid request identifiers', () => {
    expect(readRequestId(new Headers({ 'X-Request-Id': 'UNTRUSTED' }))).toBeNull();
  });

  it('handles missing request identifiers', () => {
    expect(readRequestId(new Headers())).toBeNull();
  });
});
