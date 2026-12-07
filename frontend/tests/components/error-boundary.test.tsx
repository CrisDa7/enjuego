// @vitest-environment jsdom

import { it, expect, describe } from 'vitest';
import { render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router';

import { ErrorBoundary } from 'src/routes/components/error-boundary';

import { ApiError } from 'src/lib/api';

function renderBoundary(error: unknown) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <div>Application</div>,
        errorElement: <ErrorBoundary />,
        HydrateFallback: () => null,
        loader: () => {
          throw error;
        },
      },
    ],
    { initialEntries: ['/'] }
  );

  return render(<RouterProvider router={router} />);
}

describe('Global route error boundary', () => {
  it('renders a safe fallback for unexpected errors', async () => {
    renderBoundary(new Error('PRIVATE_ERROR_MESSAGE'));

    expect(
      await screen.findByRole('heading', {
        name: 'Algo salió mal',
      })
    ).toBeInTheDocument();

    expect(screen.getByRole('alert')).toHaveTextContent('No pudimos completar tu solicitud.');

    expect(document.body.textContent).not.toContain('PRIVATE_ERROR_MESSAGE');
  });

  it('never exposes stack traces', async () => {
    const error = new Error('Unexpected error');

    error.stack = 'PRIVATE_STACK_TRACE /src/private/file.ts';

    renderBoundary(error);

    await screen.findByRole('alert');

    expect(document.body.textContent).not.toContain('PRIVATE_STACK_TRACE');

    expect(document.body.textContent).not.toContain('/src/private/file.ts');
  });

  it('provides recovery actions', async () => {
    renderBoundary(new Error('Unexpected error'));

    expect(
      await screen.findByRole('button', {
        name: 'Recargar página',
      })
    ).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/');
  });

  it('handles unknown thrown values', async () => {
    renderBoundary('PRIVATE_UNKNOWN_VALUE');

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No pudimos completar tu solicitud.'
    );

    expect(document.body.textContent).not.toContain('PRIVATE_UNKNOWN_VALUE');
  });

  it('handles HTTP 404 safely', async () => {
    renderBoundary(new Response('PRIVATE_RESOURCE_DATA', { status: 404 }));

    expect(
      await screen.findByRole('heading', {
        name: 'Página no encontrada',
      })
    ).toBeInTheDocument();

    expect(document.body.textContent).not.toContain('PRIVATE_RESOURCE_DATA');
  });

  it('handles HTTP 403 without exposing route data', async () => {
    renderBoundary(
      new Response('PRIVATE_PERMISSION_DATA', {
        status: 403,
        statusText: 'PRIVATE_STATUS',
      })
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No tienes permisos para realizar esta acción.'
    );

    expect(document.body.textContent).not.toContain('PRIVATE_PERMISSION_DATA');

    expect(document.body.textContent).not.toContain('PRIVATE_STATUS');
  });

  it('normalizes errors from the centralized API client', async () => {
    renderBoundary(new ApiError('RESOURCE_CONFLICT', 'PRIVATE_API_MESSAGE', 409));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'La solicitud presenta un conflicto.'
    );

    expect(document.body.textContent).not.toContain('PRIVATE_API_MESSAGE');
  });
});
