// @vitest-environment jsdom

import type { ReactNode } from 'react';

import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { it, vi, expect, describe, beforeEach } from 'vitest';

import { createTheme, ThemeProvider } from '@mui/material/styles';

import { DataTable } from '../../src/components/data-table/data-table';

import type {
  TableQuery,
  TableColumn,
  DataTableProps,
} from '../../src/components/data-table/types';

vi.mock('src/components/iconify', () => ({
  Iconify: () => null,
}));

vi.mock('src/components/scrollbar', () => ({
  Scrollbar: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));

beforeEach(() => {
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

type Row = {
  id: string;
  name: string;
};

const theme = createTheme({ cssVariables: true });

const rows: Row[] = [
  { id: 'a', name: 'Campeonato A' },
  { id: 'b', name: 'Campeonato B' },
];

const columns: TableColumn<Row>[] = [
  {
    id: 'name',
    label: 'Nombre',
    sortable: true,
    render: (row) => row.name,
  },
];

const query: TableQuery = {
  page: 1,
  rowsPerPage: 5,
  search: '',
  orderBy: 'name',
  order: 'asc',
};

function renderTable(overrides: Partial<DataTableProps<Row>> = {}) {
  const onQueryChange = vi.fn();
  const onSelectionChange = vi.fn();
  const onRetry = vi.fn();

  const result = render(
    <ThemeProvider theme={theme}>
      <DataTable
        columns={columns}
        rows={rows}
        total={20}
        query={query}
        selected={[]}
        onQueryChange={onQueryChange}
        onSelectionChange={onSelectionChange}
        onRetry={onRetry}
        {...overrides}
      />
    </ThemeProvider>
  );

  return {
    ...result,
    onQueryChange,
    onSelectionChange,
    onRetry,
  };
}

describe('DataTable', () => {
  it('renders columns, records and custom actions', () => {
    renderTable({
      renderActions: (row) => <button>Ver {row.name}</button>,
    });

    expect(screen.getByRole('columnheader', { name: 'Nombre' })).toBeInTheDocument();

    expect(screen.getByText('Campeonato A')).toBeInTheDocument();
    expect(screen.getByText('Campeonato B')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Ver Campeonato A' })).toBeInTheDocument();
  });

  it('displays loading and hides previous records', () => {
    renderTable({ loading: true });

    expect(screen.getByRole('progressbar')).toBeInTheDocument();

    expect(screen.getByText('Cargando registros...')).toBeInTheDocument();

    expect(screen.queryByText('Campeonato A')).not.toBeInTheDocument();

    expect(screen.getByRole('textbox', { name: 'Buscar...' })).toBeDisabled();
  });

  it('displays the unavailable state', () => {
    renderTable({ unavailable: true });

    expect(screen.getByText('Información no disponible')).toBeInTheDocument();

    expect(screen.getByText('Pendiente de conexión con el backend.')).toBeInTheDocument();

    expect(screen.queryByText('Campeonato A')).not.toBeInTheDocument();
  });

  it('displays a custom empty message', () => {
    renderTable({
      rows: [],
      total: 0,
      query: { ...query, page: 0 },
      emptyMessage: 'Sin campeonatos registrados',
    });

    expect(screen.getByText('Sin campeonatos registrados')).toBeInTheDocument();
  });

  it('distinguishes an empty search result', () => {
    renderTable({
      rows: [],
      total: 0,
      query: { ...query, page: 0, search: 'Unknown' },
    });

    expect(screen.getByText('Sin resultados')).toBeInTheDocument();

    expect(screen.getByText('Prueba con otro término de búsqueda.')).toBeInTheDocument();
  });

  it('displays an error and supports retrying', async () => {
    const user = userEvent.setup();
    const { onRetry } = renderTable({
      error: 'Error de conexión de prueba',
    });

    expect(screen.getByRole('alert')).toHaveTextContent('Error de conexión de prueba');

    await user.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('toggles ascending sorting to descending', async () => {
    const user = userEvent.setup();
    const { onQueryChange, onSelectionChange } = renderTable();

    await user.click(screen.getByText('Nombre'));

    expect(onQueryChange).toHaveBeenCalledWith({
      ...query,
      page: 0,
      order: 'desc',
    });

    expect(onSelectionChange).toHaveBeenCalledWith([]);
  });

  it('starts a new sort in ascending order', async () => {
    const user = userEvent.setup();
    const { onQueryChange } = renderTable({
      query: { ...query, orderBy: 'id', order: 'desc' },
    });

    await user.click(screen.getByText('Nombre'));

    expect(onQueryChange).toHaveBeenCalledWith({
      ...query,
      page: 0,
      orderBy: 'name',
      order: 'asc',
    });
  });

  it('resets pagination when searching', async () => {
    const user = userEvent.setup();
    const { onQueryChange, onSelectionChange } = renderTable();

    await user.type(screen.getByRole('textbox', { name: 'Buscar...' }), 'X');

    expect(onQueryChange).toHaveBeenCalledWith({
      ...query,
      page: 0,
      search: 'X',
    });

    expect(onSelectionChange).toHaveBeenCalledWith([]);
  });

  it('emits the next page query', async () => {
    const user = userEvent.setup();
    const { onQueryChange } = renderTable();

    await user.click(screen.getByRole('button', { name: 'Página siguiente' }));

    expect(onQueryChange).toHaveBeenCalledWith({
      ...query,
      page: 2,
    });
  });

  it('changes page size and resets pagination', async () => {
    const user = userEvent.setup();
    const { onQueryChange } = renderTable();

    await user.click(screen.getByRole('combobox'));

    await user.click(screen.getByRole('option', { name: '10' }));

    expect(onQueryChange).toHaveBeenCalledWith({
      ...query,
      page: 0,
      rowsPerPage: 10,
    });
  });

  it('supports selecting an individual record', async () => {
    const user = userEvent.setup();
    const { onSelectionChange } = renderTable();

    await user.click(
      screen.getByRole('checkbox', {
        name: 'Seleccionar registro a',
      })
    );

    expect(onSelectionChange).toHaveBeenCalledWith(['a']);
  });

  it('supports deselecting an individual record', async () => {
    const user = userEvent.setup();
    const { onSelectionChange } = renderTable({
      selected: ['a', 'b'],
    });

    await user.click(
      screen.getByRole('checkbox', {
        name: 'Seleccionar registro a',
      })
    );

    expect(onSelectionChange).toHaveBeenCalledWith(['b']);
  });

  it('preserves off-page selection when selecting visible rows', async () => {
    const user = userEvent.setup();
    const { onSelectionChange } = renderTable({
      selected: ['off-page'],
    });

    await user.click(
      screen.getByRole('checkbox', {
        name: 'Seleccionar filas visibles',
      })
    );

    expect(onSelectionChange).toHaveBeenCalledWith(['off-page', 'a', 'b']);
  });

  it('preserves off-page selection when deselecting visible rows', async () => {
    const user = userEvent.setup();
    const { onSelectionChange } = renderTable({
      selected: ['off-page', 'a', 'b'],
    });

    await user.click(
      screen.getByRole('checkbox', {
        name: 'Seleccionar filas visibles',
      })
    );

    expect(onSelectionChange).toHaveBeenCalledWith(['off-page']);
  });

  it('blocks sorting and pagination while loading', async () => {
    const user = userEvent.setup();
    const { onQueryChange } = renderTable({
      loading: true,
    });

    await user.click(screen.getByText('Nombre'));

    expect(onQueryChange).not.toHaveBeenCalled();

    expect(screen.getByRole('button', { name: 'Página siguiente' })).toBeDisabled();

    expect(
      screen.getByRole('checkbox', {
        name: 'Seleccionar filas visibles',
      })
    ).toBeDisabled();
  });
});
