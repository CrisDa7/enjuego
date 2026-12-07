import { Catch, Logger } from '@nestjs/common';
import type { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import type { Response } from 'express';
import { createErrorResponse } from './error-response.js';
import { getOrCreateRequestId, REQUEST_ID_HEADER } from './request-id.middleware.js';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();

    const body = createErrorResponse(exception, getOrCreateRequestId(response));

    if (body.statusCode >= 500) {
      this.logger.error(
        JSON.stringify({
          event: 'http_error',
          statusCode: body.statusCode,
          code: body.code,
          requestId: body.requestId,
          timestamp: body.timestamp,
        })
      );
    }

    if (response.headersSent) {
      response.end();
      return;
    }

    response.setHeader(REQUEST_ID_HEADER, body.requestId);
    response.setHeader('Cache-Control', 'no-store');
    response.status(body.statusCode).json(body);
  }
}
