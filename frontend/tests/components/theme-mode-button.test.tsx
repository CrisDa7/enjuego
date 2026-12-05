// @vitest-environment jsdom

import type * as IconifyModule from '@iconify/react';

import userEvent from '@testing-library/user-event';
import { it, vi, expect, describe, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';

import { useColorScheme } from '@mui/material/styles';

import { ThemeProvider } from '../../src/theme/theme-provider';
import { ThemeModeButton } from '../../src/layouts/components/theme-mode-button';

vi.mock('@iconify/react', async (importOriginal) => ({
  ...(await importOriginal<typeof IconifyModule>()),
  Icon: () => null,
}));

beforeEach(() => {
  localStorage.clear();

  vi.stubGlobal(
    'matchMedia',
    vi.fn((media: string) => ({
      matches: false,
      media,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(() => true),
    }))
  );
});

function ModeProbe() {
  const { mode } = useColorScheme();

  return <output data-testid="current-mode">{mode}</output>;
}

function renderTheme() {
  return render(
    <ThemeProvider>
      <ThemeModeButton />
      <ModeProbe />
    </ThemeProvider>
  );
}

describe('ThemeModeButton', () => {
  it('initializes the application in dark mode', async () => {
    renderTheme();

    await waitFor(() => {
      expect(screen.getByTestId('current-mode')).toHaveTextContent(/^dark$/);
    });

    expect(screen.getByRole('button', { name: 'Activar modo claro' })).toBeInTheDocument();
  });

  it('switches between light and dark modes', async () => {
    const user = userEvent.setup();

    renderTheme();

    await waitFor(() => {
      expect(screen.getByTestId('current-mode')).toHaveTextContent(/^dark$/);
    });

    await user.click(screen.getByRole('button', { name: 'Activar modo claro' }));

    expect(screen.getByTestId('current-mode')).toHaveTextContent(/^light$/);

    expect(localStorage.getItem('enjuego-appearance')).toBe('light');

    await user.click(screen.getByRole('button', { name: 'Activar modo oscuro' }));

    expect(screen.getByTestId('current-mode')).toHaveTextContent(/^dark$/);

    expect(localStorage.getItem('enjuego-appearance')).toBe('dark');
  });

  it('restores the saved preference when the provider is mounted again', async () => {
    const user = userEvent.setup();

    const { unmount } = renderTheme();

    await waitFor(() => {
      expect(screen.getByTestId('current-mode')).toHaveTextContent(/^dark$/);
    });

    await user.click(screen.getByRole('button', { name: 'Activar modo claro' }));

    expect(localStorage.getItem('enjuego-appearance')).toBe('light');

    unmount();

    renderTheme();

    await waitFor(() => {
      expect(screen.getByTestId('current-mode')).toHaveTextContent(/^light$/);
    });

    expect(screen.getByRole('button', { name: 'Activar modo oscuro' })).toBeInTheDocument();
  });
});
