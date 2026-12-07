import { HttpException } from '@nestjs/common';
import { getPrismaErrorStatus } from './prisma-error.js';

type ErrorDetails = {
  code: string;
  message: string;
};

export type ErrorResponse = ErrorDetails & {
  success: false;
  statusCode: number;
  requestId: string;
  timestamp: string;
};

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
    message: 'La operación solicitada no está permitida.',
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
    message: 'La información enviada supera el tamaño permitido.',
  },
  415: {
    code: 'UNSUPPORTED_MEDIA_TYPE',
    message: 'El formato de la información no es compatible.',
  },
  422: {
    code: 'VALIDATION_ERROR',
    message: 'Revisa la información ingresada.',
  },
  429: {
    code: 'TOO_MANY_REQUESTS',
    message: 'Has realizado demasiadas solicitudes. Inténtalo más tarde.',
  },
  500: {
    code: 'INTERNAL_SERVER_ERROR',
    message: 'No pudimos completar tu solicitud.',
  },
  502: {
    code: 'BAD_GATEWAY',
    message: 'No pudimos comunicarnos con un servicio.',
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

export function createErrorResponse(exception: unknown, requestId: string): ErrorResponse {
  const status =
    exception instanceof HttpException
      ? exception.getStatus()
      : (getPrismaErrorStatus(exception) ?? 500);

  const statusCode = Number.isInteger(status) && status >= 400 && status <= 599 ? status : 500;

  const details = errors[statusCode] ?? {
    code: statusCode >= 500 ? 'INTERNAL_SERVER_ERROR' : 'HTTP_ERROR',
    message: 'No pudimos completar tu solicitud.',
  };

  return {
    success: false,
    statusCode,
    code: details.code,
    message: details.message,
    requestId,
    timestamp: new Date().toISOString(),
  };
}
