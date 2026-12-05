import Box from '@mui/material/Box';

import { SectionHeading, PublicEmptyState } from 'src/components/public-section';

export function HomeResults() {
  return (
    <Box
      component="section"
      aria-labelledby="latest-results-title"
      sx={{
        maxWidth: 1600,
        mx: 'auto',
        px: { xs: 2, sm: 3, lg: 5 },
        py: { xs: 4, md: 6 },
      }}
    >
      <SectionHeading
        id="latest-results-title"
        title="Últimos resultados"
        description="Mantente al día con los encuentros deportivos."
      />

      <PublicEmptyState
        icon="lucide:clipboard-list"
        title="Resultados próximamente"
        description="Consulta los marcadores de las competiciones cuando estén disponibles."
      />
    </Box>
  );
}
