import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';

type Props = {
  title: string;
};

export default function ModulePlaceholder({ title }: Props) {
  return (
    <>
      <title>{`${title} | EnJuego`}</title>

      <Typography variant="h4" sx={{ mb: 3 }}>
        {title}
      </Typography>

      <Card sx={{ p: 3 }}>
        <Alert severity="info">Este módulo se implementará en su sprint correspondiente.</Alert>
      </Card>
    </>
  );
}
