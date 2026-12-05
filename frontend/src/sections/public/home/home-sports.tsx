import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

import { featuredSports } from 'src/constants/featured-sports';

export function HomeSports() {
  return (
    <Box
      component="section"
      aria-labelledby="home-sports-title"
      sx={{
        maxWidth: 1600,
        mx: 'auto',
        px: { xs: 2, sm: 3, lg: 5 },
        py: { xs: 4, md: 6 },
      }}
    >
      <Stack spacing={1} sx={{ mb: 3 }}>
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
            id="home-sports-title"
            component="h2"
            sx={{
              fontFamily: 'Barlow, sans-serif',
              fontWeight: 800,
              fontStyle: 'italic',
              fontSize: {
                xs: '1.5rem',
                md: '2rem',
              },
              textTransform: 'uppercase',
            }}
          >
            Explora por deporte
          </Typography>
        </Stack>

        <Typography color="text.secondary">
          Encuentra las competiciones de tu deporte favorito.
        </Typography>
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(4, minmax(0, 1fr))',
          },
          gap: { xs: 1.5, md: 2.5 },
          '@media (max-width: 359px)': {
            gridTemplateColumns: 'minmax(0, 1fr)',
          },
        }}
      >
        {featuredSports.map((sport) => (
          <Card
            key={sport.slug}
            sx={{
              overflow: 'hidden',
              border: 1,
              borderColor: 'divider',
              boxShadow: 'none',
              transition: 'border-color .2s',
              '&:hover': {
                borderColor: 'primary.main',
              },
            }}
          >
            <CardActionArea
              component={Link}
              to={`/campeonatos?deporte=${sport.slug}`}
              aria-label={`Explorar campeonatos de ${sport.name}`}
              sx={{
                display: 'block',
                position: 'relative',
                isolation: 'isolate',
                overflow: 'hidden',
                height: { xs: 165, sm: 210, lg: 250 },
                color: '#FFFFFF',
                bgcolor: '#171E20',
                '&:hover img': {
                  transform: 'scale(1.06)',
                },
                '@media (prefers-reduced-motion: reduce)': {
                  '& img': {
                    transition: 'none',
                  },
                  '&:hover img': {
                    transform: 'none',
                  },
                },
              }}
            >
              <Box
                component="img"
                src={`${import.meta.env.BASE_URL}assets/sports/${sport.image}`}
                alt=""
                loading="lazy"
                sx={{
                  position: 'absolute',
                  inset: 0,
                  width: 1,
                  height: 1,
                  objectFit: 'cover',
                  transition: 'transform .35s ease',
                  zIndex: -2,
                }}
              />

              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(0deg, rgba(10,14,15,.98), rgba(10,14,15,.12) 85%)',
                  zIndex: -1,
                }}
              />

              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                spacing={1}
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  p: { xs: 1.5, md: 2 },
                }}
              >
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: 'Barlow, sans-serif',
                    fontWeight: 800,
                    fontStyle: 'italic',
                    textTransform: 'uppercase',
                    fontSize: {
                      xs: '1rem',
                      sm: '1.25rem',
                      lg: '1.5rem',
                    },
                    overflowWrap: 'anywhere',
                  }}
                >
                  {sport.name}
                </Typography>

                <Box
                  sx={{
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                    width: { xs: 26, md: 36 },
                    height: { xs: 26, md: 36 },
                    borderRadius: '50%',
                    bgcolor: '#B5FF00',
                    color: '#0A0E0F',
                  }}
                >
                  <Icon icon="lucide:arrow-up-right" width={18} />
                </Box>
              </Stack>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
