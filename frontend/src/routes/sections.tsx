import type { RouteObject } from 'react-router';

import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';

// ----------------------------------------------------------------------

const AuthLayout = lazy(() =>
  import('src/layouts/auth').then((module) => ({
    default: module.AuthLayout,
  }))
);

const PublicLayout = lazy(() =>
  import('src/layouts/public').then((module) => ({
    default: module.PublicLayout,
  }))
);

const DashboardLayout = lazy(() =>
  import('src/layouts/dashboard').then((module) => ({
    default: module.DashboardLayout,
  }))
);

export const DashboardPage = lazy(() => import('src/pages/dashboard'));
const ChampionshipsPage = lazy(() => import('src/pages/championships'));
const ModulePlaceholder = lazy(() => import('src/pages/module-placeholder'));
export const SignInPage = lazy(() => import('src/pages/sign-in'));
export const Page404 = lazy(() => import('src/pages/page-not-found'));

const HomePage = lazy(() => import('src/pages/public/home'));
const PublicChampionshipsPage = lazy(() => import('src/pages/public/championships'));

const renderFallback = () => (
  <Box
    sx={{
      display: 'flex',
      flex: '1 1 auto',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <LinearProgress
      sx={{
        width: 1,
        maxWidth: 320,
        bgcolor: (theme) => varAlpha(theme.vars.palette.text.primaryChannel, 0.16),
        [`& .${linearProgressClasses.bar}`]: { bgcolor: 'text.primary' },
      }}
    />
  </Box>
);

export const routesSection: RouteObject[] = [
  {
    path: '/',
    element: (
      <Suspense fallback={renderFallback()}>
        <PublicLayout>
          <Outlet />
        </PublicLayout>
      </Suspense>
    ),
    children: [
      { index: true, element: <HomePage /> },
      { path: 'campeonatos', element: <PublicChampionshipsPage /> },
    ],
  },
  {
    path: 'admin',
    element: (
      <Suspense fallback={renderFallback()}>
        <DashboardLayout>
          <Outlet />
        </DashboardLayout>
      </Suspense>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'organizaciones', element: <ModulePlaceholder title="Organizaciones" /> },
      { path: 'campeonatos', element: <ChampionshipsPage /> },
      { path: 'deportes', element: <ModulePlaceholder title="Deportes" /> },
      { path: 'equipos', element: <ModulePlaceholder title="Equipos" /> },
      { path: 'deportistas', element: <ModulePlaceholder title="Deportistas" /> },
      { path: 'partidos', element: <ModulePlaceholder title="Partidos" /> },
      { path: 'escenarios', element: <ModulePlaceholder title="Escenarios deportivos" /> },
      { path: 'estadisticas', element: <ModulePlaceholder title="Estadísticas" /> },
      { path: 'suscripciones', element: <ModulePlaceholder title="Suscripciones" /> },
      { path: 'usuarios', element: <ModulePlaceholder title="Usuarios" /> },
      { path: 'configuracion', element: <ModulePlaceholder title="Configuración" /> },
    ],
  },
  {
    path: 'sign-in',
    element: (
      <Suspense fallback={renderFallback()}>
        <AuthLayout>
          <SignInPage />
        </AuthLayout>
      </Suspense>
    ),
  },
  {
    path: '404',
    element: <Page404 />,
  },
  { path: '*', element: <Page404 /> },
];
