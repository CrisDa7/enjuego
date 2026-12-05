import { Icon } from '@iconify/react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

import { featuredSports } from 'src/constants/featured-sports';

export type DirectoryFilters = {
  search: string;
  sport: string;
  status: string;
  location: string;
  season: string;
};

type Props = {
  filters: DirectoryFilters;
  onChange: (key: keyof DirectoryFilters, value: string) => void;
  onClear: () => void;
};

export function ChampionshipFilters({ filters, onChange, onClear }: Props) {
  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <Card
      sx={{
        p: { xs: 2, md: 3 },
        border: 1,
        borderColor: 'divider',
        boxShadow: 'none',
      }}
    >
      <Stack spacing={2.5}>
        <TextField
          fullWidth
          label="Buscar campeonato"
          placeholder="Nombre del campeonato..."
          value={filters.search}
          onChange={(event) => onChange('search', event.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Icon icon="lucide:search" width={22} />
                </InputAdornment>
              ),
            },
          }}
        />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(4, minmax(0, 1fr))',
            },
            gap: 2,
          }}
        >
          <TextField
            select
            fullWidth
            label="Deporte"
            value={filters.sport}
            onChange={(event) => onChange('sport', event.target.value)}
          >
            <MenuItem value="">Todos los deportes</MenuItem>

            {filters.sport && !featuredSports.some((sport) => sport.slug === filters.sport) && (
              <MenuItem value={filters.sport}>{filters.sport}</MenuItem>
            )}

            {featuredSports.map((sport) => (
              <MenuItem key={sport.slug} value={sport.slug}>
                {sport.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            fullWidth
            label="Estado"
            value={filters.status}
            onChange={(event) => onChange('status', event.target.value)}
          >
            <MenuItem value="">Todos los estados</MenuItem>
            <MenuItem value="proximamente">Próximamente</MenuItem>
            <MenuItem value="en-curso">En curso</MenuItem>
            <MenuItem value="finalizado">Finalizado</MenuItem>
          </TextField>

          <TextField
            fullWidth
            label="Ubicación"
            placeholder="Ciudad o localidad"
            value={filters.location}
            onChange={(event) => onChange('location', event.target.value)}
          />

          <TextField
            fullWidth
            label="Temporada"
            placeholder="Buscar temporada"
            value={filters.season}
            onChange={(event) => onChange('season', event.target.value)}
          />
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <Button
            color="inherit"
            disabled={!hasFilters}
            onClick={onClear}
            startIcon={<Icon icon="lucide:rotate-ccw" />}
          >
            Limpiar filtros
          </Button>
        </Box>
      </Stack>
    </Card>
  );
}
