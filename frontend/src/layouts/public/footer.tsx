import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Logo } from 'src/components/logo';

export function PublicFooter() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        alignItems="center"
        justifyContent="space-between"
        spacing={3}
        sx={{
          maxWidth: 1600,
          mx: 'auto',
          px: { xs: 2, sm: 3, lg: 5 },
          py: 4,
          textAlign: { xs: 'center', md: 'left' },
        }}
      >
        <Box>
          <Logo href="/" />

          <Typography variant="body2" color="text.secondary">
            El deporte nos conecta.
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} EnJuego · Un producto de{' '}
          <Box
            component="span"
            sx={(theme) => ({
              fontWeight: 700,
              color: 'primary.darker',
              whiteSpace: 'nowrap',
              ...theme.applyStyles('dark', {
                color: 'primary.main',
              }),
            })}
          >
            CK Systems
          </Box>
        </Typography>
      </Stack>
    </Box>
  );
}
