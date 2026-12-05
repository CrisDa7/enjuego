import { useState } from 'react';
import { Icon } from '@iconify/react';
import { Link, NavLink } from 'react-router-dom';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemButton from '@mui/material/ListItemButton';

import { ThemeModeButton } from 'src/layouts/components/theme-mode-button';

import { Logo } from 'src/components/logo';

import { publicNav } from './nav-config';

export function PublicHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          bgcolor: 'background.default',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Toolbar
          disableGutters
          sx={{
            width: 1,
            maxWidth: 1600,
            mx: 'auto',
            px: { xs: 2, sm: 3, lg: 5 },
            minHeight: { xs: 64, md: 76 },
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Logo href="/" sx={{ width: { xs: 140, md: 176 } }} />

          <Stack
            component="nav"
            aria-label="Navegación principal"
            direction="row"
            spacing={4}
            sx={{ display: { xs: 'none', md: 'flex' } }}
          >
            {publicNav.map((item) => (
              <Box
                key={item.path}
                component={NavLink}
                to={item.path}
                end={item.path === '/'}
                sx={{
                  color: 'text.secondary',
                  textDecoration: 'none',
                  typography: 'subtitle2',
                  '&:hover, &.active': {
                    color: 'text.primary',
                  },
                  '&.active': {
                    borderBottom: '2px solid #B5FF00',
                  },
                  py: 1,
                }}
              >
                {item.title}
              </Box>
            ))}
          </Stack>

          <Stack direction="row" alignItems="center" spacing={1}>
            <ThemeModeButton />

            <Button
              component={Link}
              to="/sign-in"
              variant="contained"
              startIcon={<Icon icon="lucide:log-in" />}
              sx={{
                display: { xs: 'none', md: 'inline-flex' },
                bgcolor: '#B5FF00',
                color: '#0A0E0F',
                '&:hover': { bgcolor: '#D1FF70' },
              }}
            >
              Iniciar sesión
            </Button>

            <IconButton
              aria-label="Abrir menú"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              sx={{ display: { md: 'none' } }}
            >
              <Icon icon="lucide:menu" width={25} />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 'min(86vw, 360px)',
              p: 2.5,
              bgcolor: 'background.paper',
            },
          },
        }}
      >
        <Stack sx={{ height: 1 }} spacing={3}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Logo href="/" onClick={() => setOpen(false)} />

            <IconButton aria-label="Cerrar menú" onClick={() => setOpen(false)}>
              <Icon icon="lucide:x" width={24} />
            </IconButton>
          </Stack>

          <Stack component="nav" spacing={1}>
            {publicNav.map((item) => (
              <ListItemButton
                key={item.path}
                component={NavLink}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setOpen(false)}
                sx={{
                  borderRadius: 1,
                  minHeight: 52,
                  gap: 1.5,
                  '&.active': {
                    bgcolor: 'action.selected',
                    fontWeight: 700,
                  },
                }}
              >
                <Icon icon={item.icon} width={22} />
                <ListItemText primary={item.title} />
                <Icon icon="lucide:chevron-right" width={18} />
              </ListItemButton>
            ))}
          </Stack>

          <Box sx={{ flexGrow: 1 }} />

          <Button
            component={Link}
            to="/sign-in"
            variant="contained"
            size="large"
            fullWidth
            onClick={() => setOpen(false)}
            startIcon={<Icon icon="lucide:log-in" />}
            sx={{
              bgcolor: '#B5FF00',
              color: '#0A0E0F',
              '&:hover': { bgcolor: '#D1FF70' },
            }}
          >
            Iniciar sesión
          </Button>
        </Stack>
      </Drawer>
    </>
  );
}
