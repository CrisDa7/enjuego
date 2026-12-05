import { Icon } from '@iconify/react';

// ----------------------------------------------------------------------

export type NavItem = {
  title: string;
  path: string;
  icon: React.ReactNode;
  info?: React.ReactNode;
};

const icon = (name: string) => <Icon icon={`lucide:${name}`} width={24} height={24} />;

export const navData: NavItem[] = [
  {
    title: 'Resumen',
    path: '/admin',
    icon: icon('layout-dashboard'),
  },
  {
    title: 'Organizaciones',
    path: '/admin/organizaciones',
    icon: icon('building-2'),
  },
  {
    title: 'Campeonatos',
    path: '/admin/campeonatos',
    icon: icon('trophy'),
  },
  {
    title: 'Deportes',
    path: '/admin/deportes',
    icon: icon('volleyball'),
  },
  {
    title: 'Equipos',
    path: '/admin/equipos',
    icon: icon('shield'),
  },
  {
    title: 'Deportistas',
    path: '/admin/deportistas',
    icon: icon('users'),
  },
  {
    title: 'Partidos',
    path: '/admin/partidos',
    icon: icon('calendar-days'),
  },
  {
    title: 'Escenarios deportivos',
    path: '/admin/escenarios',
    icon: icon('map-pin'),
  },
  {
    title: 'Estadísticas',
    path: '/admin/estadisticas',
    icon: icon('chart-column'),
  },
  {
    title: 'Suscripciones',
    path: '/admin/suscripciones',
    icon: icon('credit-card'),
  },
  {
    title: 'Usuarios',
    path: '/admin/usuarios',
    icon: icon('user-round-cog'),
  },
  {
    title: 'Configuración',
    path: '/admin/configuracion',
    icon: icon('settings'),
  },
];
