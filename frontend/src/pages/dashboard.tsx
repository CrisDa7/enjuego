import { Icon } from '@iconify/react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

const indicators = [
  { title: 'Campeonatos', icon: 'lucide:trophy' },
  { title: 'Equipos', icon: 'lucide:shield' },
  { title: 'Deportistas', icon: 'lucide:users' },
  { title: 'Partidos', icon: 'lucide:calendar-days' },
];

export default function Page() {
  return (
    <>
      <title>Panel principal | EnJuego</title>

      <Box sx={{ mb: 4 }}>
        <Typography variant="h4">Panel principal</Typography>

        <Typography sx={{ mt: 1, color: 'text.secondary' }}>Bienvenido a EnJuego</Typography>
      </Box>

      <Box
        sx={{
          gap: 3,
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
        }}
      >
        {indicators.map((item) => (
          <Card key={item.title} sx={{ p: 3 }}>
            <Box sx={{ mb: 2, color: 'text.primary' }}>
              <Icon icon={item.icon} width={32} />
            </Box>

            <Typography variant="subtitle2" color="text.secondary">
              {item.title}
            </Typography>

            <Typography variant="h3" sx={{ mt: 1 }}>
              —
            </Typography>
          </Card>
        ))}
      </Box>

      <Card sx={{ mt: 3, p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Campeonatos recientes
        </Typography>

        <Alert severity="info">
          La información estará disponible cuando se conecte el servicio de campeonatos.
        </Alert>
      </Card>
    </>
  );
}
