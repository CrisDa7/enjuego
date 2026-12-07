import Box from '@mui/material/Box';
import Snackbar from '@mui/material/Snackbar';

import { getPublicError } from 'src/lib/api';

import { ErrorFeedback } from './error-feedback';

type ErrorSnackbarProps = {
  error: unknown;
  onClose: () => void;
};

export function ErrorSnackbar({ error, onClose }: ErrorSnackbarProps) {
  if (error === null || error === undefined) {
    return null;
  }

  const publicError = getPublicError(error);

  if (publicError.code === 'REQUEST_CANCELLED') {
    return null;
  }

  return (
    <Snackbar
      open
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'center',
      }}
      onClose={(_event, reason) => {
        if (reason !== 'clickaway') {
          onClose();
        }
      }}
    >
      <Box sx={{ maxWidth: 480, width: 1 }}>
        <ErrorFeedback error={publicError} onClose={onClose} />
      </Box>
    </Snackbar>
  );
}
