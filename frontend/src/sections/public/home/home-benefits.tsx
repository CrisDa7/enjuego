import { Icon } from '@iconify/react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const benefits = [
  {
    icon: 'lucide:trophy',
    title: 'Gestiona tu torneo',
    description: 'Organiza tus competiciones.',
  },
  {
    icon: 'lucide:chart-no-axes-column',
    title: 'Consulta resultados',
    description: 'Sigue cada encuentro.',
  },
  {
    icon: 'lucide:users',
    title: 'Equipos y estadísticas',
    description: 'Conoce a tus protagonistas.',
  },
  {
    icon: 'lucide:shield-check',
    title: 'Una sola plataforma',
    description: 'Todo el deporte conectado.',
  },
];

export function HomeBenefits() {
  return (
    <Box
      component="section"
      aria-label="Beneficios de EnJuego"
      sx={{
        bgcolor: 'background.paper',
        borderBlock: 1,
        borderColor: 'divider',
      }}
    >
      <Box
        sx={{
          maxWidth: 1600,
          mx: 'auto',
          px: { xs: 2, sm: 3, lg: 5 },
          py: { xs: 3, md: 3.5 },
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            sm: 'repeat(2, minmax(0, 1fr))',
            lg: 'repeat(4, minmax(0, 1fr))',
          },
          gap: { xs: 2.5, md: 3 },
        }}
      >
        {benefits.map((item) => (
          <Stack
            key={item.title}
            direction="row"
            alignItems="center"
            spacing={1.5}
            sx={{
              minWidth: 0,
              justifyContent: {
                xs: 'flex-start',
                lg: 'center',
              },
            }}
          >
            <Box
              sx={(theme) => ({
                width: 48,
                height: 48,
                flexShrink: 0,
                display: 'grid',
                placeItems: 'center',
                borderRadius: 1.5,
                bgcolor: 'primary.lighter',
                color: 'primary.darker',
                ...theme.applyStyles('dark', {
                  bgcolor: 'rgba(181,255,0,.08)',
                  color: 'primary.main',
                }),
              })}
            >
              <Icon icon={item.icon} width={25} aria-hidden="true" />
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                {item.title}
              </Typography>

              <Typography variant="caption" color="text.secondary">
                {item.description}
              </Typography>
            </Box>
          </Stack>
        ))}
      </Box>
    </Box>
  );
}
