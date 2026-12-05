import type { ReactNode } from 'react';

import Box from '@mui/material/Box';

import { PublicHeader } from './header';
import { PublicFooter } from './footer';

type Props = {
  children: ReactNode;
};

export function PublicLayout({ children }: Props) {
  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
        color: 'text.primary',
      }}
    >
      <PublicHeader />

      <Box component="main" sx={{ flex: '1 1 auto', minWidth: 0 }}>
        {children}
      </Box>

      <PublicFooter />
    </Box>
  );
}
