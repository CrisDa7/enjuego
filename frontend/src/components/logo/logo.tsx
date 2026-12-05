import type { LinkProps } from '@mui/material/Link';

import { mergeClasses } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import { styled, useColorScheme } from '@mui/material/styles';

import { RouterLink } from 'src/routes/components';

import { logoClasses } from './classes';

// ----------------------------------------------------------------------

export type LogoProps = LinkProps & {
  isSingle?: boolean;
  disabled?: boolean;
};

export function Logo({
  sx,
  disabled,
  className,
  href = '/',
  isSingle = false,
  ...other
}: LogoProps) {
  const { mode, systemMode } = useColorScheme();

  const resolvedMode = mode === 'system' ? systemMode : mode;
  const isDark = resolvedMode !== 'light';

  const base = `${import.meta.env.BASE_URL}assets/brand`;

  const logoSrc = isSingle
    ? `${base}/favicon.svg`
    : `${base}/${isDark ? 'logo-white.svg' : 'logo-dark.svg'}`;

  return (
    <LogoRoot
      component={RouterLink}
      href={href}
      aria-label="EnJuego"
      aria-disabled={disabled || undefined}
      underline="none"
      className={mergeClasses([logoClasses.root, className])}
      sx={[
        {
          width: isSingle ? 40 : 156,
          height: 44,
          ...(disabled && { pointerEvents: 'none' }),
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...other}
    >
      <Box
        component="img"
        src={logoSrc}
        alt="EnJuego"
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          objectPosition: 'left center',
        }}
      />
    </LogoRoot>
  );
}

// ----------------------------------------------------------------------

const LogoRoot = styled(Link)(() => ({
  flexShrink: 0,
  display: 'inline-flex',
  verticalAlign: 'middle',
}));
