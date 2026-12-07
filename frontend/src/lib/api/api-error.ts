type ErrorDetails = {
  code: string;
  message: string;
};

export class ApiError extends Error {
  readonly code: string;
  readonly statusCode: number | null;
  readonly requestId: string | null;

  constructor(
    code: string,
    message: string,
    statusCode: number | null = null,
    requestId: string | null = null
  ) {
    super(message);

    this.name = 'ApiError';
    this.code = code;
    this.statusCode = statusCode;
    this.requestId = requestId;
  }
}

const errors: Partial<Record<number, ErrorDetails>> = {
  400: {
    code: 'BAD_REQUEST',
    message: 'La solicitud no es válida.',
  },
  401: {
    code: 'UNAUTHORIZED',
    message: 'Debes iniciar sesión para continuar.',
  },
  403: {
    code: 'FORBIDDEN',
    message: 'No tienes permisos para realizar esta acción.',
  },
  404: {
    code: 'RESOURCE_NOT_FOUND',
    message: 'No encontramos el recurso solicitado.',
  },
  405: {
    code: 'METHOD_NOT_ALLOWED',
    message: 'La operación no está permitida.',
  },
  408: {
    code: 'REQUEST_TIMEOUT',
    message: 'La solicitud superó el tiempo de espera.',
  },
  409: {
    code: 'RESOURCE_CONFLICT',
    message: 'La solicitud presenta un conflicto.',
  },
  413: {
    code: 'PAYLOAD_TOO_LARGE',
    message: 'La información enviada es demasiado grande.',
  },
  415: {
    code: 'UNSUPPORTED_MEDIA_TYPE',
    message: 'El formato enviado no es compatible.',
  },
  422: {
    code: 'VALIDATION_ERROR',
    message: 'Revisa la información ingresada.',
  },
  429: {
    code: 'TOO_MANY_REQUESTS',
    message: 'Demasiadas solicitudes. Inténtalo más tarde.',
  },
  500: {
    code: 'INTERNAL_SERVER_ERROR',
    message: 'No pudimos completar tu solicitud.',
  },
  502: {
    code: 'BAD_GATEWAY',
    message: 'No pudimos comunicarnos con el servicio.',
  },
  503: {
    code: 'SERVICE_UNAVAILABLE',
    message: 'El servicio no está disponible temporalmente.',
  },
  504: {
    code: 'GATEWAY_TIMEOUT',
    message: 'El servicio superó el tiempo de espera.',
  },
};

export function createHttpError(statusCode: number, requestId: string | null): ApiError {
  const details = errors[statusCode] ?? {
    code: statusCode >= 500 ? 'INTERNAL_SERVER_ERROR' : 'HTTP_ERROR',
    message: 'No pudimos completar tu solicitud.',
  };

  return new ApiError(details.code, details.message, statusCode, requestId);
}

function normalizeRequestId(value: string | null): string | null {
  const pattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  return typeof value === 'string' && pattern.test(value) ? value : null;
}

export function readRequestId(headers: Headers): string | null {
  return normalizeRequestId(headers.get('X-Request-Id'));
}

export function getPublicError(error: unknown): ApiError {
  if (!(error instanceof ApiError)) {
    return createHttpError(500, null);
  }

  const requestId = normalizeRequestId(error.requestId);
  const status = error.statusCode;

  if (typeof status === 'number' && Number.isInteger(status) && status >= 400 && status <= 599) {
    return createHttpError(status, requestId);
  }

  switch (error.code) {
    case 'NETWORK_ERROR':
      return new ApiError(
        'NETWORK_ERROR',
        'No pudimos conectarnos con el servicio.',
        null,
        requestId
      );

    case 'REQUEST_TIMEOUT':
      return new ApiError(
        'REQUEST_TIMEOUT',
        'La solicitud superó el tiempo de espera.',
        null,
        requestId
      );

    case 'REQUEST_CANCELLED':
      return new ApiError('REQUEST_CANCELLED', 'La solicitud fue cancelada.', null, requestId);

    case 'INVALID_REQUEST':
      return new ApiError('INVALID_REQUEST', 'La solicitud no es válida.', null, requestId);

    case 'INVALID_RESPONSE':
      return new ApiError(
        'INVALID_RESPONSE',
        'El servicio devolvió una respuesta no válida.',
        null,
        requestId
      );

    default:
      return createHttpError(500, requestId);
  }
}
