import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export function HomeHero() {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        isolation: 'isolate',
        overflow: 'hidden',
        bgcolor: '#0A0E0F',
        color: '#FFFFFF',
        minHeight: { xs: 620, md: 560, lg: 650 },
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Box
        component="img"
        src={`${import.meta.env.BASE_URL}assets/sports/hero-sports.webp`}
        alt=""
        fetchPriority="high"
        sx={{
          position: 'absolute',
          inset: 0,
          width: 1,
          height: 1,
          objectFit: 'cover',
          objectPosition: {
            xs: '65% center',
            md: 'center',
          },
          zIndex: -2,
        }}
      />

      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: -1,
          background: {
            xs: 'linear-gradient(0deg, #0A0E0F 0%, rgba(10,14,15,.88) 35%, rgba(10,14,15,.2) 100%)',
            md: 'linear-gradient(90deg, #0A0E0F 0%, rgba(10,14,15,.94) 25%, rgba(10,14,15,.55) 55%, transparent 100%)',
          },
        }}
      />

      <Box
        sx={{
          width: 1,
          maxWidth: 1600,
          mx: 'auto',
          px: { xs: 3, sm: 4, lg: 5 },
          py: { xs: 6, md: 10 },
          alignSelf: {
            xs: 'flex-end',
            md: 'center',
          },
        }}
      >
        <Stack spacing={3} sx={{ maxWidth: 690 }}>
          <Typography
            variant="overline"
            sx={{
              color: '#B5FF00',
              letterSpacing: 2,
              fontWeight: 700,
            }}
          >
            Vive la pasión del deporte
          </Typography>

          <Typography
            component="h1"
            sx={{
              fontFamily: 'Barlow, sans-serif',
              fontWeight: 800,
              fontStyle: 'italic',
              fontSize: {
                xs: '2.75rem',
                sm: '4rem',
                md: '4.5rem',
                lg: '5.5rem',
              },
              lineHeight: 0.98,
              letterSpacing: '-0.035em',
              textTransform: 'uppercase',
            }}
          >
            Donde comienza la
            <Box
              component="span"
              sx={{
                display: 'block',
                color: '#B5FF00',
                fontSize: '0.9em',
              }}
            >
              competición.
            </Box>
          </Typography>

          <Typography
            sx={{
              color: '#D2DAD8',
              maxWidth: 480,
              fontSize: {
                xs: '1rem',
                md: '1.125rem',
              },
              lineHeight: 1.7,
            }}
          >
            Descubre campeonatos, consulta resultados y sigue de cerca a tus equipos favoritos. Todo
            el deporte en un solo lugar.
          </Typography>

          <Stack
            direction={{
              xs: 'column',
              sm: 'row',
            }}
            spacing={2}
            sx={{ pt: 1 }}
          >
            <Button
              component={Link}
              to="/campeonatos"
              variant="contained"
              size="large"
              endIcon={<Icon icon="lucide:arrow-right" />}
              sx={{
                minHeight: 54,
                px: 3,
                bgcolor: '#B5FF00',
                color: '#0A0E0F',
                fontWeight: 800,
                '&:hover': {
                  bgcolor: '#D1FF70',
                },
              }}
            >
              Explorar campeonatos
            </Button>

            <Button
              component={Link}
              to="/sign-in"
              variant="outlined"
              size="large"
              sx={{
                minHeight: 54,
                px: 3,
                color: '#FFFFFF',
                borderColor: 'rgba(255,255,255,.35)',
                '&:hover': {
                  borderColor: '#FFFFFF',
                  bgcolor: 'rgba(255,255,255,.08)',
                },
              }}
            >
              Iniciar sesión
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
