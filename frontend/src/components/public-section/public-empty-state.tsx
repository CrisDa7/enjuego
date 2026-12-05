import { Icon } from '@iconify/react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

type Props = {
  icon: string;
  title: string;
  description: string;
};

export function PublicEmptyState({ icon, title, description }: Props) {
  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      spacing={1.5}
      sx={{
        minHeight: 200,
        px: 3,
        py: 4,
        textAlign: 'center',
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
      }}
    >
      <Box
        sx={(theme) => ({
          width: 60,
          height: 60,
          display: 'grid',
          placeItems: 'center',
          borderRadius: 2,
          bgcolor: 'primary.lighter',
          color: 'primary.darker',
          ...theme.applyStyles('dark', {
            bgcolor: 'rgba(181,255,0,.08)',
            color: 'primary.main',
          }),
        })}
      >
        <Icon icon={icon} width={30} />
      </Box>

      <Typography variant="h6">{title}</Typography>

      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420 }}>
        {description}
      </Typography>
    </Stack>
  );
}
