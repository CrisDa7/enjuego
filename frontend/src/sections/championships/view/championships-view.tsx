import type { ChampionshipListItem } from 'src/types/championship';
import type { TableQuery, TableColumn } from 'src/components/data-table';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { Label } from 'src/components/label';
import { DataTable } from 'src/components/data-table';

// ----------------------------------------------------------------------

const columns: TableColumn<ChampionshipListItem>[] = [
  {
    id: 'name',
    label: 'Nombre',
    minWidth: 220,
    sortable: true,
    render: (row) => row.name,
  },
  {
    id: 'sportName',
    label: 'Deporte',
    minWidth: 140,
    sortable: true,
    render: (row) => row.sportName,
  },
  {
    id: 'formatName',
    label: 'Formato',
    minWidth: 160,
    render: (row) => row.formatName,
  },
  {
    id: 'status',
    label: 'Estado',
    minWidth: 120,
    render: (row) => <Label>{row.status}</Label>,
  },
];

// ----------------------------------------------------------------------

export function ChampionshipsView() {
  const [query, setQuery] = useState<TableQuery>({
    page: 0,
    rowsPerPage: 10,
    search: '',
    orderBy: 'name',
    order: 'asc',
  });

  return (
    <>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4">Campeonatos</Typography>

        <Typography sx={{ mt: 1, color: 'text.secondary' }}>
          Gestión de competiciones deportivas
        </Typography>
      </Box>

      <DataTable<ChampionshipListItem>
        columns={columns}
        rows={[]}
        total={0}
        query={query}
        onQueryChange={setQuery}
        unavailable
        searchPlaceholder="Buscar campeonato..."
        emptyMessage="No hay campeonatos registrados"
        minWidth={700}
      />
    </>
  );
}
