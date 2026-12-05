import { Icon } from '@iconify/react';

import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import { useColorScheme } from '@mui/material/styles';

// ----------------------------------------------------------------------

export function ThemeModeButton() {
  const { mode, setMode } = useColorScheme();

  const isDark = mode !== 'light';

  const label = isDark ? 'Activar modo claro' : 'Activar modo oscuro';

  return (
    <Tooltip title={label}>
      <IconButton aria-label={label} onClick={() => setMode(isDark ? 'light' : 'dark')}>
        <Icon width={22} icon={isDark ? 'lucide:sun' : 'lucide:moon'} />
      </IconButton>
    </Tooltip>
  );
}
