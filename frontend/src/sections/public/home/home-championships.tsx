import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import { SectionHeading, PublicEmptyState } from 'src/components/public-section';

export function HomeChampionships() {
  return (
    <Box
      component="section"
      aria-labelledby="featured-championships-title"
      sx={{
        maxWidth: 1600,
        mx: 'auto',
        px: { xs: 2, sm: 3, lg: 5 },
        py: { xs: 4, md: 6 },
      }}
    >
      <SectionHeading
        id="featured-championships-title"
        title="Campeonatos destacados"
        description="Descubre las competiciones que no te puedes perder."
      />

      <PublicEmptyState
        icon="lucide:trophy"
        title="Próximamente, nuevas competiciones"
        description="Aquí podrás descubrir los campeonatos publicados en EnJuego."
      />

      <Box
        sx={{
          mt: 2.5,
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      >
        <Button
          component={Link}
          to="/campeonatos"
          endIcon={<Icon icon="lucide:arrow-right" />}
          sx={(theme) => ({
            color: 'primary.darker',
            ...theme.applyStyles('dark', {
              color: 'primary.main',
            }),
          })}
        >
          Ver todos los campeonatos
        </Button>
      </Box>
    </Box>
  );
}
