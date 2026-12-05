import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import CircularProgress from '@mui/material/CircularProgress';

import { Scrollbar } from 'src/components/scrollbar';

import { DataTableHead } from './data-table-head';
import { DataTableToolbar } from './data-table-toolbar';

import type { DataTableProps } from './types';

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  total,
  query,
  onQueryChange,
  loading = false,
  error,
  unavailable = false,
  searchPlaceholder = 'Buscar...',
  emptyMessage = 'No hay registros disponibles',
  selected = [],
  onSelectionChange,
  renderActions,
  toolbarActions,
  onRetry,
  minWidth = 700,
}: DataTableProps<T>) {
  const selectable = Boolean(onSelectionChange);
  const blocked = loading || unavailable || Boolean(error);

  const visibleRows = blocked ? [] : rows;

  const visibleIds = visibleRows.map((row) => row.id);

  const selectedCount = visibleIds.filter((id) => selected.includes(id)).length;

  const handleSelectAll = (checked: boolean) => {
    const remaining = selected.filter((id) => !visibleIds.includes(id));

    onSelectionChange?.(checked ? [...remaining, ...visibleIds] : remaining);
  };

  const handleSelectRow = (id: string) => {
    onSelectionChange?.(
      selected.includes(id) ? selected.filter((value) => value !== id) : [...selected, id]
    );
  };

  const updateQuery = (changes: Partial<typeof query>) => {
    onSelectionChange?.([]);
    onQueryChange({ ...query, ...changes });
  };

  return (
    <Card sx={{ minWidth: 0 }}>
      <DataTableToolbar
        search={query.search}
        placeholder={searchPlaceholder}
        selectedCount={selected.length}
        disabled={blocked}
        actions={toolbarActions}
        onSearchChange={(search) => updateQuery({ search, page: 0 })}
      />

      <Scrollbar>
        <TableContainer sx={{ overflow: 'unset' }}>
          <Table sx={{ minWidth }}>
            <DataTableHead
              columns={columns}
              query={query}
              selectable={selectable}
              rowCount={visibleRows.length}
              selectedCount={selectedCount}
              hasActions={Boolean(renderActions)}
              onSelectAll={handleSelectAll}
              onSort={(id) => {
                if (blocked) return;

                updateQuery({
                  page: 0,
                  orderBy: id,
                  order: query.orderBy === id && query.order === 'asc' ? 'desc' : 'asc',
                });
              }}
            />

            <TableBody>
              {visibleRows.map((row) => (
                <TableRow hover key={row.id} selected={selected.includes(row.id)}>
                  {selectable && (
                    <TableCell padding="checkbox">
                      <Checkbox
                        disableRipple
                        checked={selected.includes(row.id)}
                        onChange={() => handleSelectRow(row.id)}
                        slotProps={{
                          input: {
                            'aria-label': `Seleccionar registro ${row.id}`,
                          },
                        }}
                      />
                    </TableCell>
                  )}

                  {columns.map((column) => (
                    <TableCell key={column.id} align={column.align || 'left'}>
                      {column.render(row)}
                    </TableCell>
                  ))}

                  {renderActions && <TableCell align="right">{renderActions(row)}</TableCell>}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Scrollbar>

      {!visibleRows.length && (
        <Box
          sx={{
            py: 8,
            px: 2,
            textAlign: 'center',
          }}
        >
          {loading ? (
            <>
              <CircularProgress size={32} />
              <Typography sx={{ mt: 2 }}>Cargando registros...</Typography>
            </>
          ) : error ? (
            <>
              <Alert severity="error">{error}</Alert>

              {onRetry && (
                <Button sx={{ mt: 2 }} onClick={onRetry}>
                  Reintentar
                </Button>
              )}
            </>
          ) : (
            <>
              <Typography variant="h6" sx={{ mb: 1 }}>
                {unavailable
                  ? 'Información no disponible'
                  : query.search
                    ? 'Sin resultados'
                    : emptyMessage}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {unavailable
                  ? 'Pendiente de conexión con el backend.'
                  : query.search
                    ? 'Prueba con otro término de búsqueda.'
                    : 'No existen registros para mostrar.'}
              </Typography>
            </>
          )}
        </Box>
      )}

      <TablePagination
        sx={{
          borderTop: '1px solid',
          borderColor: 'divider',
          '& .MuiTablePagination-toolbar': {
            flexWrap: { xs: 'wrap', sm: 'nowrap' },
            justifyContent: { xs: 'center', sm: 'flex-end' },
            px: { xs: 1, sm: 2 },
            py: { xs: 1, sm: 0 },
            gap: { xs: 0.5, sm: 0 },
          },
          '& .MuiTablePagination-spacer': {
            display: { xs: 'none', sm: 'block' },
          },
          '& .MuiTablePagination-select': {
            mr: { xs: 0, sm: 2 },
          },
          '& .MuiTablePagination-actions': {
            ml: { xs: 0, sm: 2 },
          },
        }}
        component="div"
        count={total}
        page={query.page}
        rowsPerPage={query.rowsPerPage}
        rowsPerPageOptions={[5, 10, 25, 50]}
        labelRowsPerPage="Filas por página:"
        labelDisplayedRows={({ from, to, count }) => `${from}–${to} de ${count}`}
        getItemAriaLabel={(type) =>
          ({
            first: 'Primera página',
            last: 'Última página',
            next: 'Página siguiente',
            previous: 'Página anterior',
          })[type]
        }
        disabled={blocked}
        onPageChange={(_, page) => updateQuery({ page })}
        onRowsPerPageChange={(event) =>
          updateQuery({
            page: 0,
            rowsPerPage: Number(event.target.value),
          })
        }
      />
    </Card>
  );
}
