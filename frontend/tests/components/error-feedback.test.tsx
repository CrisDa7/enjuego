// @vitest-environment jsdom

import { vi, it, expect, describe } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

import { ApiError } from 'src/lib/api';

import { ErrorFeedback, ErrorSnackbar } from 'src/components/error-feedback';

const requestId = '550e8400-e29b-41d4-a716-446655440000';

describe('Reusable error feedback', () => {
  it('renders safe messages for unknown errors', () => {
    render(<ErrorFeedback error={new Error('PRIVATE_INFORMATION')} />);

    expect(screen.getByRole('alert')).toHaveTextContent('No pudimos completar tu solicitud.');

    expect(document.body.textContent).not.toContain('PRIVATE_INFORMATION');
  });

  it('normalizes HTTP errors and displays valid references', () => {
    render(
      <ErrorFeedback
        error={new ApiError('RESOURCE_CONFLICT', 'PRIVATE_DATABASE_MESSAGE', 409, requestId)}
      />
    );

    expect(screen.getByRole('alert')).toHaveTextContent('La solicitud presenta un conflicto.');

    expect(screen.getByRole('alert')).toHaveTextContent(requestId);

    expect(document.body.textContent).not.toContain('PRIVATE_DATABASE_MESSAGE');
  });

  it('rejects invalid request identifiers', () => {
    render(
      <ErrorFeedback
        error={new ApiError('INTERNAL_SERVER_ERROR', 'PRIVATE_MESSAGE', 500, 'UNTRUSTED_REFERENCE')}
      />
    );

    expect(document.body.textContent).not.toContain('UNTRUSTED_REFERENCE');
  });

  it('renders a safe network error', () => {
    render(<ErrorFeedback error={new ApiError('NETWORK_ERROR', 'PRIVATE_NETWORK')} />);

    expect(screen.getByRole('alert')).toHaveTextContent('No pudimos conectarnos con el servicio.');

    expect(document.body.textContent).not.toContain('PRIVATE_NETWORK');
  });

  it('executes the retry callback', () => {
    const onRetry = vi.fn();

    render(<ErrorFeedback error={new Error('Unexpected')} onRetry={onRetry} />);

    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('shows dismissible error notifications', () => {
    const onClose = vi.fn();

    render(<ErrorSnackbar error={new Error('PRIVATE_MESSAGE')} onClose={onClose} />);

    expect(screen.getByRole('alert')).toHaveTextContent('No pudimos completar tu solicitud.');

    fireEvent.click(screen.getByRole('button', { name: 'Cerrar' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not notify cancelled requests', () => {
    render(
      <ErrorSnackbar error={new ApiError('REQUEST_CANCELLED', 'Cancelled')} onClose={vi.fn()} />
    );

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('does not notify when no error exists', () => {
    render(<ErrorSnackbar error={null} onClose={vi.fn()} />);

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
