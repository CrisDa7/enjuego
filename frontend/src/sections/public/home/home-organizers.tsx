import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const features = [
  {
    icon: 'lucide:trophy',
    title: 'Gestión de campeonatos',
  },
  {
    icon: 'lucide:calendar-days',
    title: 'Programación de partidos',
  },
  {
    icon: 'lucide:users',
    title: 'Equipos y deportistas',
  },
  {
    icon: 'lucide:chart-no-axes-column',
    title: 'Resultados y estadísticas',
  },
];

export function HomeOrganizers() {
  return (
    <Box
      component="section"
      aria-labelledby="organizers-title"
      sx={{
        maxWidth: 1600,
        mx: 'auto',
        px: { xs: 2, sm: 3, lg: 5 },
        py: { xs: 4, md: 6 },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          isolation: 'isolate',
          overflow: 'hidden',
          borderRadius: 3,
          border: '1px solid rgba(181,255,0,.2)',
          bgcolor: '#171E20',
          color: '#FFFFFF',
          p: { xs: 3, sm: 4, md: 6 },
          backgroundImage:
            'radial-gradient(ellipse at 100% 0%, rgba(181,255,0,.10), transparent 60%)',
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            right: -30,
            bottom: -60,
            opacity: 0.035,
            zIndex: -1,
            pointerEvents: 'none',
          }}
        >
          <Icon icon="lucide:trophy" width={340} />
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              md: 'minmax(0, 1.2fr) minmax(0, 1fr)',
            },
            alignItems: 'center',
            gap: { xs: 4, md: 6 },
          }}
        >
          <Stack spacing={2.5}>
            <Typography
              variant="overline"
              sx={{
                color: '#B5FF00',
                letterSpacing: 2,
                fontWeight: 700,
              }}
            >
              Para organizadores
            </Typography>

            <Typography
              id="organizers-title"
              component="h2"
              sx={{
                fontFamily: 'Barlow, sans-serif',
                fontWeight: 800,
                fontStyle: 'italic',
                fontSize: {
                  xs: '2rem',
                  sm: '2.75rem',
                  lg: '3.5rem',
                },
                lineHeight: 1.05,
                textTransform: 'uppercase',
              }}
            >
              Tu campeonato.
              <Box
                component="span"
                sx={{
                  display: 'block',
                  color: '#B5FF00',
                }}
              >
                Otro nivel.
              </Box>
            </Typography>

            <Typography
              sx={{
                color: '#C4CFCC',
                maxWidth: 480,
                lineHeight: 1.8,
              }}
            >
              Organiza, administra y digitaliza tus competiciones deportivas desde una sola
              plataforma.
            </Typography>

            <Box>
              <Button
                component={Link}
                to="/sign-in"
                variant="contained"
                size="large"
                endIcon={<Icon icon="lucide:arrow-right" />}
                sx={{
                  minHeight: 50,
                  px: 3,
                  width: { xs: 1, sm: 'auto' },
                  bgcolor: '#B5FF00',
                  color: '#0A0E0F',
                  fontWeight: 800,
                  '&:hover': {
                    bgcolor: '#D1FF70',
                  },
                }}
              >
                Acceder a EnJuego
              </Button>
            </Box>
          </Stack>

          <Stack spacing={1.5}>
            {features.map((feature) => (
              <Stack
                key={feature.title}
                direction="row"
                alignItems="center"
                spacing={2}
                sx={{
                  p: 1.5,
                  borderRadius: 1.5,
                  bgcolor: 'rgba(255,255,255,.035)',
                  border: '1px solid rgba(255,255,255,.08)',
                }}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                    borderRadius: 1,
                    bgcolor: 'rgba(181,255,0,.08)',
                    color: '#B5FF00',
                  }}
                >
                  <Icon icon={feature.icon} width={24} aria-hidden="true" />
                </Box>

                <Typography variant="subtitle2" sx={{ color: '#FFFFFF' }}>
                  {feature.title}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
