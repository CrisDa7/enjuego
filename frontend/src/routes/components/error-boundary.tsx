import { useRouteError, isRouteErrorResponse } from 'react-router';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { ApiError, createHttpError } from 'src/lib/api';
import { ThemeProvider } from 'src/theme/theme-provider';

import { ErrorFeedback } from 'src/components/error-feedback';

function getErrorStatus(error: unknown): number {
  const status = isRouteErrorResponse(error)
    ? error.status
    : error instanceof ApiError
      ? error.statusCode
      : null;

  if (typeof status === 'number' && Number.isInteger(status) && status >= 400 && status <= 599) {
    return status;
  }

  return 500;
}

export function ErrorBoundary() {
  const error: unknown = useRouteError();
  const status = getErrorStatus(error);
  const publicError = error instanceof ApiError ? error : createHttpError(status, null);

  const title = status === 404 ? 'Página no encontrada' : 'Algo salió mal';

  return (
    <ThemeProvider>
      <Box
        component="main"
        sx={{
          minHeight: '100dvh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'background.default',
          py: 6,
        }}
      >
        <Container maxWidth="sm">
          <Stack spacing={3} alignItems="center">
            <Typography variant="h5" sx={{ color: 'primary.main', fontWeight: 800 }}>
              ENJUEGO
            </Typography>

            <Typography component="h1" variant="h3" textAlign="center">
              {title}
            </Typography>

            <ErrorFeedback error={publicError} />

            <Stack
              spacing={2}
              direction={{ xs: 'column', sm: 'row' }}
              sx={{ width: 1, justifyContent: 'center' }}
            >
              <Button variant="contained" size="large" onClick={() => window.location.reload()}>
                Recargar página
              </Button>

              <Button href="/" variant="outlined" size="large">
                Volver al inicio
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
