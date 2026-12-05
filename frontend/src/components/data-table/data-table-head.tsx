import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import TableHead from '@mui/material/TableHead';
import TableCell from '@mui/material/TableCell';
import TableSortLabel from '@mui/material/TableSortLabel';

import type { TableQuery, TableColumn } from './types';

type Props<T> = {
  columns: TableColumn<T>[];
  query: TableQuery;
  selectable: boolean;
  rowCount: number;
  selectedCount: number;
  hasActions: boolean;
  onSort: (id: string) => void;
  onSelectAll: (checked: boolean) => void;
};

export function DataTableHead<T>({
  columns,
  query,
  selectable,
  rowCount,
  selectedCount,
  hasActions,
  onSort,
  onSelectAll,
}: Props<T>) {
  return (
    <TableHead
      sx={(theme) => ({
        '& .MuiTableCell-head': {
          bgcolor: 'grey.200',
          ...theme.applyStyles('dark', {
            bgcolor: 'background.neutral',
          }),
          color: 'text.primary',
          fontWeight: 600,
          borderBottom: '1px solid',
          borderColor: 'divider',
        },
      })}
    >
      <TableRow>
        {selectable && (
          <TableCell padding="checkbox">
            <Checkbox
              disabled={!rowCount}
              checked={rowCount > 0 && selectedCount === rowCount}
              indeterminate={selectedCount > 0 && selectedCount < rowCount}
              onChange={(event) => onSelectAll(event.target.checked)}
              slotProps={{
                input: {
                  'aria-label': 'Seleccionar filas visibles',
                },
              }}
            />
          </TableCell>
        )}

        {columns.map((column) => (
          <TableCell
            key={column.id}
            align={column.align || 'left'}
            sortDirection={column.sortable && query.orderBy === column.id ? query.order : false}
            sx={{
              width: column.width,
              minWidth: column.minWidth,
            }}
          >
            {column.sortable ? (
              <TableSortLabel
                hideSortIcon
                active={query.orderBy === column.id}
                direction={query.orderBy === column.id ? query.order : 'asc'}
                onClick={() => onSort(column.id)}
              >
                {column.label}
              </TableSortLabel>
            ) : (
              column.label
            )}
          </TableCell>
        ))}

        {hasActions && <TableCell align="right">Acciones</TableCell>}
      </TableRow>
    </TableHead>
  );
}
