// @vitest-environment jsdom

import { it, vi, expect, describe } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { useLocation, MemoryRouter } from 'react-router-dom';

import { ChampionshipDirectory } from '../../src/sections/public/championships/championship-directory';

vi.mock('@iconify/react', () => ({
  Icon: () => null,
}));

function LocationProbe() {
  const location = useLocation();

  return <output data-testid="current-search">{location.search}</output>;
}

function renderDirectory(search = '') {
  return render(
    <MemoryRouter initialEntries={[`/campeonatos${search}`]}>
      <ChampionshipDirectory />
      <LocationProbe />
    </MemoryRouter>
  );
}

function currentParams() {
  return new URLSearchParams(screen.getByTestId('current-search').textContent ?? '');
}

describe('ChampionshipDirectory integration', () => {
  it('renders the directory and its empty state', () => {
    renderDirectory();

    expect(screen.getByRole('heading', { name: 'Campeonatos', level: 1 })).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Campeonatos próximamente' })).toBeInTheDocument();
  });

  it('initializes filters from URL parameters', () => {
    renderDirectory('?buscar=Copa&deporte=futbol&estado=en-curso&ubicacion=Loja&temporada=2026');

    expect(screen.getByRole('textbox', { name: 'Buscar campeonato' })).toHaveValue('Copa');

    expect(screen.getByRole('combobox', { name: 'Deporte' })).toHaveTextContent('Fútbol');

    expect(screen.getByRole('combobox', { name: 'Estado' })).toHaveTextContent('En curso');

    expect(screen.getByRole('textbox', { name: 'Ubicación' })).toHaveValue('Loja');

    expect(screen.getByRole('textbox', { name: 'Temporada' })).toHaveValue('2026');
  });

  it('ignores unsupported championship statuses', async () => {
    const user = userEvent.setup();

    renderDirectory('?estado=invalid-status');

    expect(screen.getByRole('button', { name: 'Limpiar filtros' })).toBeDisabled();

    await user.click(screen.getByRole('combobox', { name: 'Estado' }));

    expect(
      await screen.findByRole('option', {
        name: 'Todos los estados',
        selected: true,
      })
    ).toBeInTheDocument();

    expect(screen.getByRole('option', { name: 'En curso' })).toHaveAttribute(
      'aria-selected',
      'false'
    );

    await user.click(screen.getByRole('option', { name: 'En curso' }));

    expect(currentParams().get('estado')).toBe('en-curso');
  });

  it('updates the URL and resets pagination when searching', async () => {
    const user = userEvent.setup();

    renderDirectory('?pagina=3&deporte=futbol');

    await user.type(screen.getByRole('textbox', { name: 'Buscar campeonato' }), 'Copa');

    expect(currentParams().get('buscar')).toBe('Copa');
    expect(currentParams().get('deporte')).toBe('futbol');
    expect(currentParams().has('pagina')).toBe(false);
  });

  it('removes an empty filter from the URL', async () => {
    const user = userEvent.setup();

    renderDirectory('?ubicacion=Loja&deporte=futbol&pagina=2');

    await user.clear(screen.getByRole('textbox', { name: 'Ubicación' }));

    expect(currentParams().has('ubicacion')).toBe(false);
    expect(currentParams().has('pagina')).toBe(false);
    expect(currentParams().get('deporte')).toBe('futbol');
  });

  it('clears directory filters while preserving unrelated parameters', async () => {
    const user = userEvent.setup();

    renderDirectory(
      '?buscar=Copa&deporte=futbol&estado=en-curso&ubicacion=Loja&temporada=2026&pagina=3&ref=test'
    );

    await user.click(screen.getByRole('button', { name: 'Limpiar filtros' }));

    expect(Object.fromEntries(currentParams())).toEqual({
      ref: 'test',
    });

    expect(screen.getByRole('button', { name: 'Limpiar filtros' })).toBeDisabled();
  });
});
