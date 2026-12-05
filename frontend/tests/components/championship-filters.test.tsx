// @vitest-environment jsdom

import { it, vi, expect, describe } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';

import { ChampionshipFilters } from '../../src/sections/public/championships/championship-filters';

import type { DirectoryFilters } from '../../src/sections/public/championships/championship-filters';

vi.mock('@iconify/react', () => ({
  Icon: () => null,
}));

const emptyFilters: DirectoryFilters = {
  search: '',
  sport: '',
  status: '',
  location: '',
  season: '',
};

function renderFilters(filters: Partial<DirectoryFilters> = {}) {
  const onChange = vi.fn();
  const onClear = vi.fn();

  render(
    <ChampionshipFilters
      filters={{ ...emptyFilters, ...filters }}
      onChange={onChange}
      onClear={onClear}
    />
  );

  return { onChange, onClear };
}

describe('ChampionshipFilters', () => {
  it('disables clearing when no filters are active', () => {
    renderFilters();

    expect(screen.getByRole('button', { name: 'Limpiar filtros' })).toBeDisabled();
  });

  it('allows clearing active filters', async () => {
    const user = userEvent.setup();
    const { onClear } = renderFilters({ search: 'Copa' });

    const button = screen.getByRole('button', {
      name: 'Limpiar filtros',
    });

    expect(button).toBeEnabled();

    await user.click(button);

    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['Buscar campeonato', 'search'],
    ['Ubicación', 'location'],
    ['Temporada', 'season'],
  ])('notifies changes to %s', async (label, key) => {
    const user = userEvent.setup();
    const { onChange } = renderFilters();

    await user.type(screen.getByRole('textbox', { name: label }), 'X');

    expect(onChange).toHaveBeenCalledWith(key, 'X');
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('notifies changes to the championship status', async () => {
    const user = userEvent.setup();
    const { onChange } = renderFilters();

    await user.click(screen.getByRole('combobox', { name: 'Estado' }));

    await user.click(screen.getByRole('option', { name: 'En curso' }));

    expect(onChange).toHaveBeenCalledWith('status', 'en-curso');
  });

  it('preserves a sport that is not in the featured list', () => {
    renderFilters({ sport: 'deporte-prueba' });

    expect(screen.getByRole('combobox', { name: 'Deporte' })).toHaveTextContent('deporte-prueba');
  });
});

describe('ChampionshipFilters sport selection', () => {
  it('notifies changes to the selected sport', async () => {
    const user = userEvent.setup();
    const { onChange } = renderFilters();

    await user.click(screen.getByRole('combobox', { name: 'Deporte' }));

    await user.click(
      screen.getByRole('option', {
        name: /^Fútbol$/,
      })
    );

    expect(onChange).toHaveBeenCalledExactlyOnceWith('sport', 'futbol');
  });
});
