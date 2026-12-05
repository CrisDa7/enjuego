import { useState } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function SignInView() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <Box
        sx={{
          gap: 1.5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          mb: 5,
        }}
      >
        <Typography variant="h5">Iniciar sesión</Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Accede a tu cuenta de EnJuego.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <TextField
          fullWidth
          disabled
          name="email"
          type="email"
          label="Correo electrónico"
          autoComplete="username"
        />

        <TextField
          fullWidth
          disabled
          name="password"
          label="Contraseña"
          autoComplete="current-password"
          type={showPassword ? 'text' : 'password'}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    disabled
                    edge="end"
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    onClick={() => setShowPassword((previous) => !previous)}
                  >
                    <Iconify icon={showPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Button fullWidth disabled size="large" variant="contained" color="primary">
          Iniciar sesión
        </Button>

        <Alert severity="info">El servicio de autenticación estará disponible próximamente.</Alert>
      </Box>
    </>
  );
}
