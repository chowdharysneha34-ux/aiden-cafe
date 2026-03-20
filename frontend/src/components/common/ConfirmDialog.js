import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Typography,
  Box
} from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

const ConfirmDialog = ({ open, title, message, onConfirm, onCancel, confirmText = 'Delete', confirmColor = 'error' }) => {
  return (
    <Dialog 
      open={open} onClose={onCancel} maxWidth="xs" fullWidth
      PaperProps={{ sx: { borderRadius: 4, overflow: 'hidden' } }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{ 
            p: 1, borderRadius: 2, 
            bgcolor: 'error.lighter',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <WarningAmberIcon sx={{ color: 'error.main', fontSize: 20 }} />
          </Box>
          <Typography variant="h6" fontWeight={700}>{title}</Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ lineHeight: 1.6 }}>{message}</DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button onClick={onCancel} sx={{ borderRadius: 2, px: 3 }}>Cancel</Button>
        <Button onClick={onConfirm} variant="contained" color={confirmColor} sx={{ borderRadius: 2, px: 3 }}>
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
