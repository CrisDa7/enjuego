import type { ReactNode } from 'react';

import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';

import { Iconify } from 'src/components/iconify';

type Props = {
  search: string;
  placeholder: string;
  selectedCount: number;
  disabled?: boolean;
  actions?: ReactNode;
  onSearchChange: (value: string) => void;
};

export function DataTableToolbar({
  search,
  placeholder,
  selectedCount,
  disabled,
  actions,
  onSearchChange,
}: Props) {
  return (
    <Toolbar
      sx={{
        minHeight: 96,
        gap: 2,
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        p: (theme) => theme.spacing(2, 3),
        ...(selectedCount > 0 && {
          bgcolor: (theme) => varAlpha(theme.vars.palette.primary.mainChannel, 0.08),
        }),
      }}
    >
      {selectedCount > 0 ? (
        <Typography variant="subtitle1">{selectedCount} seleccionados</Typography>
      ) : (
        <OutlinedInput
          fullWidth
          disabled={disabled}
          value={search}
          placeholder={placeholder}
          onChange={(event) => onSearchChange(event.target.value)}
          inputProps={{ 'aria-label': placeholder }}
          startAdornment={
            <InputAdornment position="start">
              <Iconify width={20} icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
            </InputAdornment>
          }
          sx={{ maxWidth: 320 }}
        />
      )}

      {actions && <Box sx={{ display: 'flex', gap: 1 }}>{actions}</Box>}
    </Toolbar>
  );
}
