import { it, expect, describe } from 'vitest';

import { ApiError, getPublicError } from 'src/lib/api';

describe('Public error normalization', () => {
  it.each([
    ['NETWORK_ERROR', 'No pudimos conectarnos con el servicio.'],
    ['REQUEST_TIMEOUT', 'La solicitud superó el tiempo de espera.'],
    ['REQUEST_CANCELLED', 'La solicitud fue cancelada.'],
    ['INVALID_REQUEST', 'La solicitud no es válida.'],
    ['INVALID_RESPONSE', 'El servicio devolvió una respuesta no válida.'],
  ])('normalizes %s safely', (code, message) => {
    const error = getPublicError(new ApiError(code, 'PRIVATE_INFORMATION'));

    expect(error.code).toBe(code);
    expect(error.message).toBe(message);
    expect(error.message).not.toContain('PRIVATE_INFORMATION');
  });

  it('does not trust arbitrary internal error codes', () => {
    const error = getPublicError(new ApiError('PRIVATE_CODE', 'PRIVATE_MESSAGE'));

    expect(error.code).toBe('INTERNAL_SERVER_ERROR');
    expect(error.statusCode).toBe(500);
  });

  it.each([200, 399, 600, 400.5, NaN])('normalizes invalid HTTP status %s', (status) => {
    const error = getPublicError(new ApiError('UNKNOWN', 'PRIVATE_MESSAGE', status));

    expect(error.statusCode).toBe(500);
    expect(error.code).toBe('INTERNAL_SERVER_ERROR');
  });

  it('does not trust errors that imitate ApiError', () => {
    const error = getPublicError({
      code: 'FORBIDDEN',
      statusCode: 403,
      message: 'PRIVATE_MESSAGE',
    });

    expect(error.statusCode).toBe(500);
    expect(error.message).toBe('No pudimos completar tu solicitud.');
  });
});
