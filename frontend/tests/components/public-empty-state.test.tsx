// @vitest-environment jsdom

import { it, vi, expect, describe } from 'vitest';
import { render, screen } from '@testing-library/react';

import { PublicEmptyState } from '../../src/components/public-section/public-empty-state';

vi.mock('@iconify/react', () => ({
  Icon: () => null,
}));

describe('PublicEmptyState', () => {
  it('renders the title and description', () => {
    render(
      <PublicEmptyState
        icon="lucide:trophy"
        title="Campeonatos próximamente"
        description="No existen campeonatos publicados."
      />
    );

    expect(
      screen.getByRole('heading', {
        name: 'Campeonatos próximamente',
      })
    ).toBeInTheDocument();

    expect(screen.getByText('No existen campeonatos publicados.')).toBeInTheDocument();
  });

  it('updates the displayed information when props change', () => {
    const { rerender } = render(
      <PublicEmptyState
        icon="lucide:trophy"
        title="Sin campeonatos"
        description="Información pendiente."
      />
    );

    rerender(
      <PublicEmptyState
        icon="lucide:calendar"
        title="Sin resultados"
        description="No existen resultados publicados."
      />
    );

    expect(screen.queryByText('Sin campeonatos')).not.toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Sin resultados' })).toBeInTheDocument();

    expect(screen.getByText('No existen resultados publicados.')).toBeInTheDocument();
  });
});
