import { Link, useSearchParams } from 'react-router-dom';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import MuiLink from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';

import { PublicEmptyState } from 'src/components/public-section';

import { ChampionshipFilters } from './championship-filters';

import type { DirectoryFilters } from './championship-filters';

const filterParams: Record<keyof DirectoryFilters, string> = {
  search: 'buscar',
  sport: 'deporte',
  status: 'estado',
  location: 'ubicacion',
  season: 'temporada',
};

const allowedStatuses = ['proximamente', 'en-curso', 'finalizado'];

export function ChampionshipDirectory() {
  const [searchParams, setSearchParams] = useSearchParams();

  const status = searchParams.get('estado') ?? '';

  const filters: DirectoryFilters = {
    search: searchParams.get('buscar') ?? '',
    sport: searchParams.get('deporte') ?? '',
    status: allowedStatuses.includes(status) ? status : '',
    location: searchParams.get('ubicacion') ?? '',
    season: searchParams.get('temporada') ?? '',
  };

  const handleChange = (key: keyof DirectoryFilters, value: string) => {
    const next = new URLSearchParams(searchParams);

    if (value.trim()) {
      next.set(filterParams[key], value);
    } else {
      next.delete(filterParams[key]);
    }

    next.delete('pagina');

    setSearchParams(next, { replace: true });
  };

  const handleClear = () => {
    const next = new URLSearchParams(searchParams);

    Object.values(filterParams).forEach((param) => {
      next.delete(param);
    });

    next.delete('pagina');

    setSearchParams(next, { replace: true });
  };

  return (
    <Box
      sx={{
        maxWidth: 1600,
        width: 1,
        mx: 'auto',
        px: { xs: 2, sm: 3, lg: 5 },
        py: { xs: 3, md: 5 },
        boxSizing: 'border-box',
      }}
    >
      <Stack spacing={3}>
        <Breadcrumbs aria-label="Ruta de navegación">
          <MuiLink component={Link} to="/" color="inherit" underline="hover">
            Inicio
          </MuiLink>

          <Typography variant="body2" color="text.primary">
            Campeonatos
          </Typography>
        </Breadcrumbs>

        <Box>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Box
              sx={{
                width: 32,
                height: 4,
                bgcolor: 'primary.main',
                flexShrink: 0,
              }}
            />

            <Typography
              component="h1"
              sx={{
                fontFamily: 'Barlow, sans-serif',
                fontWeight: 800,
                fontStyle: 'italic',
                textTransform: 'uppercase',
                fontSize: {
                  xs: '2rem',
                  md: '3rem',
                },
                lineHeight: 1.15,
              }}
            >
              Campeonatos
            </Typography>
          </Stack>

          <Typography color="text.secondary" sx={{ mt: 1.5 }}>
            Descubre y sigue las competiciones deportivas.
          </Typography>
        </Box>

        <ChampionshipFilters filters={filters} onChange={handleChange} onClear={handleClear} />

        <PublicEmptyState
          icon="lucide:trophy"
          title="Campeonatos próximamente"
          description="El directorio estará disponible cuando se habilite el servicio de campeonatos de EnJuego."
        />
      </Stack>
    </Box>
  );
}
