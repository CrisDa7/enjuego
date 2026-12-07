import { CONFIG } from 'src/config-global';

import { ApiError, readRequestId, createHttpError } from './api-error';

export type ApiRequestOptions = Omit<RequestInit, 'redirect' | 'credentials' | 'cache' | 'mode'> & {
  timeoutMs?: number;
  query?: URLSearchParams;
};

const DEFAULT_TIMEOUT_MS = 10000;

export async function apiRequest(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<unknown> {
  const { timeoutMs = DEFAULT_TIMEOUT_MS, signal, query, ...requestOptions } = options;

  const endpointPattern = /^[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/;

  if (!endpointPattern.test(endpoint)) {
    throw new ApiError('INVALID_REQUEST', 'La dirección solicitada no es válida.');
  }

  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 120000) {
    throw new ApiError('INVALID_REQUEST', 'El tiempo de espera configurado no es válido.');
  }

  const baseUrl = CONFIG.apiBaseUrl.replace(/\/+$/, '');
  const queryString = query?.toString();

  const url = `${baseUrl}/${endpoint}` + (queryString ? `?${queryString}` : '');

  const headers = new Headers(requestOptions.headers);

  headers.set('Accept', 'application/json');

  const controller = new AbortController();

  let timedOut = false;

  const cancelRequest = () => controller.abort();

  signal?.addEventListener('abort', cancelRequest, {
    once: true,
  });

  if (signal?.aborted) {
    cancelRequest();
  }

  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  let requestId: string | null = null;

  try {
    if (controller.signal.aborted) {
      throw new ApiError('REQUEST_CANCELLED', 'La solicitud fue cancelada.');
    }

    const response = await fetch(url, {
      ...requestOptions,
      headers,
      signal: controller.signal,
      credentials: 'omit',
      redirect: 'error',
      cache: 'no-store',
      mode: 'cors',
    });

    requestId = readRequestId(response.headers);

    if (!response.ok) {
      throw createHttpError(response.status, requestId);
    }

    if (response.status === 204 || response.status === 205) {
      return undefined;
    }

    const contentType = response.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase();

    if (
      contentType !== 'application/json' &&
      !/^application\/[a-z0-9.+-]+\+json$/.test(contentType ?? '')
    ) {
      throw new ApiError(
        'INVALID_RESPONSE',
        'El servicio devolvió una respuesta no válida.',
        response.status,
        requestId
      );
    }

    try {
      const payload: unknown = await response.json();
      return payload;
    } catch (error) {
      if (controller.signal.aborted) {
        throw error;
      }

      throw new ApiError(
        'INVALID_RESPONSE',
        'El servicio devolvió una respuesta no válida.',
        response.status,
        requestId
      );
    }
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (timedOut) {
      throw new ApiError(
        'REQUEST_TIMEOUT',
        'La solicitud superó el tiempo de espera.',
        null,
        requestId
      );
    }

    if (controller.signal.aborted) {
      throw new ApiError('REQUEST_CANCELLED', 'La solicitud fue cancelada.', null, requestId);
    }

    throw new ApiError('NETWORK_ERROR', 'No pudimos conectarnos con el servicio.', null, requestId);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', cancelRequest);
  }
}
