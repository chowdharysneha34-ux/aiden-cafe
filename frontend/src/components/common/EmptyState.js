import React from 'react';
import { Box, Typography } from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';

const EmptyState = ({ icon: Icon = InboxIcon, title = 'No data yet', subtitle = '', action }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 10,
        px: 3,
        textAlign: 'center',
        borderRadius: 4,
        border: '1px dashed',
        borderColor: 'primary.light',
        bgcolor: (t) => t.palette.mode === 'dark' ? 'rgba(102,126,234,0.02)' : 'rgba(102,126,234,0.01)',
      }}
    >
      <Box sx={{ 
        p: 2.5, borderRadius: 3, mb: 3,
        background: 'linear-gradient(135deg, rgba(102,126,234,0.1) 0%, rgba(118,75,162,0.1) 100%)',
      }}>
        <Icon sx={{ fontSize: 56, color: '#667eea' }} />
      </Box>
      <Typography variant="h6" fontWeight={700} color="text.secondary" gutterBottom>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" color="text.disabled" sx={{ maxWidth: 360, mb: 3, lineHeight: 1.6 }}>
          {subtitle}
        </Typography>
      )}
      {action}
    </Box>
  );
};

export default EmptyState;
