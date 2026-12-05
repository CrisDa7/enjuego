import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

type Props = {
  id: string;
  title: string;
  description?: string;
};

export function SectionHeading({ id, title, description }: Props) {
  return (
    <Stack spacing={1} sx={{ mb: 3 }}>
      <Stack direction="row" alignItems="center" spacing={1.5}>
        <Box
          sx={{
            width: 32,
            height: 4,
            bgcolor: 'primary.main',
            flexShrink: 0,
          }}
        />

        <Typography
          id={id}
          component="h2"
          sx={{
            fontFamily: 'Barlow, sans-serif',
            fontWeight: 800,
            fontStyle: 'italic',
            fontSize: {
              xs: '1.5rem',
              md: '2rem',
            },
            textTransform: 'uppercase',
          }}
        >
          {title}
        </Typography>
      </Stack>

      {description && <Typography color="text.secondary">{description}</Typography>}
    </Stack>
  );
}
