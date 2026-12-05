import type { ReactNode } from 'react';
import type { TableCellProps } from '@mui/material/TableCell';

export type SortOrder = 'asc' | 'desc';

export type TableColumn<T> = {
  id: string;
  label: string;
  align?: TableCellProps['align'];
  width?: number;
  minWidth?: number;
  sortable?: boolean;
  render: (row: T) => ReactNode;
};

export type TableQuery = {
  page: number;
  rowsPerPage: number;
  search: string;
  orderBy: string;
  order: SortOrder;
};

export type DataTableProps<T extends { id: string }> = {
  columns: TableColumn<T>[];
  rows: T[];
  total: number;
  query: TableQuery;
  onQueryChange: (query: TableQuery) => void;
  loading?: boolean;
  error?: string;
  unavailable?: boolean;
  searchPlaceholder?: string;
  emptyMessage?: string;
  selected?: string[];
  onSelectionChange?: (ids: string[]) => void;
  renderActions?: (row: T) => ReactNode;
  toolbarActions?: ReactNode;
  onRetry?: () => void;
  minWidth?: number;
};
