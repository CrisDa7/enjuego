import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { getPublicError } from 'src/lib/api';

type ErrorFeedbackProps = {
  error: unknown;
  onRetry?: () => void;
  onClose?: () => void;
};

export function ErrorFeedback({ error, onRetry, onClose }: ErrorFeedbackProps) {
  const publicError = getPublicError(error);

  const severity =
    publicError.statusCode !== null && publicError.statusCode < 500 ? 'warning' : 'error';

  return (
    <Alert
      severity={severity}
      onClose={onClose}
      closeText="Cerrar"
      sx={{ width: 1 }}
      action={
        onRetry ? (
          <Button color="inherit" size="small" onClick={onRetry}>
            Reintentar
          </Button>
        ) : undefined
      }
    >
      {publicError.message}

      {publicError.requestId && (
        <Typography
          component="p"
          variant="caption"
          sx={{
            display: 'block',
            mt: 1,
            overflowWrap: 'anywhere',
          }}
        >
          Referencia: {publicError.requestId}
        </Typography>
      )}
    </Alert>
  );
}
