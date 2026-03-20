import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Box, Typography, Card, CardContent, Grid, Chip, Avatar, Paper } from '@mui/material';
import StatusChip from '../components/common/StatusChip';
import QRPanel from '../components/tenant/QRPanel';
import LinkIcon from '@mui/icons-material/Link';
import EmailIcon from '@mui/icons-material/Email';
import PersonIcon from '@mui/icons-material/Person';
import StoreIcon from '@mui/icons-material/Store';
import SecurityIcon from '@mui/icons-material/Security';
import PaletteIcon from '@mui/icons-material/Palette';

const SettingsPage = () => {
  const { user } = useAuth();
  const publicUrl = `/menu/${user?.tenant?.slug || 'your-slug'}`;

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="800" sx={{ letterSpacing: -0.5 }}>Settings</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Manage your profile and restaurant details
        </Typography>
      </Box>

      {/* Profile Banner */}
      <Paper 
        elevation={0}
        sx={{ 
          p: 4, mb: 4, borderRadius: 4,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white', position: 'relative', overflow: 'hidden',
          '&::before': {
            content: '""', position: 'absolute', top: -40, right: -40,
            width: 160, height: 160, borderRadius: '50%',
            background: 'rgba(255,255,255,0.08)',
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, position: 'relative', zIndex: 1 }}>
          <Avatar sx={{ 
            width: 72, height: 72, fontSize: 28, fontWeight: 700,
            bgcolor: 'rgba(255,255,255,0.2)', border: '3px solid rgba(255,255,255,0.3)',
          }}>
            {(user?.name || 'U')[0].toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="h5" fontWeight="800">{user?.name || 'Unnamed'}</Typography>
            <Typography variant="body2" sx={{ opacity: 0.85 }}>{user?.email}</Typography>
            <Box sx={{ mt: 1 }}>
              <StatusChip role={user?.role} />
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* QR Code Card — prominent for quick distribution */}
      <Box sx={{ mb: 4 }}>
        <QRPanel />
      </Box>

      <Grid container spacing={3}>
        {/* Profile Card */}
        <Grid item xs={12} md={6}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, height: '100%' }}>
            <CardContent sx={{ p: 3.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                <Avatar sx={{ bgcolor: 'rgba(102,126,234,0.1)', width: 40, height: 40 }}>
                  <PersonIcon sx={{ color: '#667eea' }} />
                </Avatar>
                <Typography variant="h6" fontWeight="bold">Profile Details</Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                {[
                  { icon: <PersonIcon />, label: 'Full Name', value: user?.name || 'Unnamed' },
                  { icon: <EmailIcon />, label: 'Email Address', value: user?.email },
                  { icon: <SecurityIcon />, label: 'Role', value: null, chip: <StatusChip role={user?.role} /> },
                ].map((item, i) => (
                  <Box key={i} sx={{ 
                    display: 'flex', alignItems: 'center', gap: 2, p: 2, borderRadius: 2.5,
                    bgcolor: (t) => t.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#f8f9fb',
                  }}>
                    <Box sx={{ color: 'text.disabled' }}>{item.icon}</Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="caption" color="text.disabled" sx={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>{item.label}</Typography>
                      {item.value ? (
                        <Typography variant="body2" fontWeight={600}>{item.value}</Typography>
                      ) : item.chip}
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Tenant Card */}
        <Grid item xs={12} md={6}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, height: '100%' }}>
            <CardContent sx={{ p: 3.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                <Avatar sx={{ bgcolor: 'rgba(118,75,162,0.1)', width: 40, height: 40 }}>
                  <StoreIcon sx={{ color: '#764ba2' }} />
                </Avatar>
                <Typography variant="h6" fontWeight="bold">Restaurant Info</Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <Box sx={{ 
                  display: 'flex', alignItems: 'center', gap: 2, p: 2, borderRadius: 2.5,
                  bgcolor: (t) => t.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#f8f9fb',
                }}>
                  <StoreIcon sx={{ color: 'text.disabled' }} />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="caption" color="text.disabled" sx={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>Business Name</Typography>
                    <Typography variant="body2" fontWeight={600}>{user?.tenant?.name || 'N/A'}</Typography>
                  </Box>
                </Box>
                <Box sx={{ 
                  display: 'flex', alignItems: 'center', gap: 2, p: 2, borderRadius: 2.5,
                  bgcolor: (t) => t.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#f8f9fb',
                }}>
                  <LinkIcon sx={{ color: 'text.disabled' }} />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="caption" color="text.disabled" sx={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>Public Menu URL</Typography>
                    <Chip 
                      label={publicUrl} size="small" variant="outlined" 
                      component="a" href={publicUrl} target="_blank" clickable
                      sx={{ mt: 0.5, borderRadius: 2, fontFamily: 'monospace', fontSize: '0.75rem' }} 
                    />
                  </Box>
                </Box>
                <Box sx={{ 
                  display: 'flex', alignItems: 'center', gap: 2, p: 2, borderRadius: 2.5,
                  bgcolor: (t) => t.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#f8f9fb',
                }}>
                  <PaletteIcon sx={{ color: 'text.disabled' }} />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="caption" color="text.disabled" sx={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>URL Slug</Typography>
                    <Typography variant="body2" fontWeight={600}>{user?.tenant?.slug || 'your-slug'}</Typography>
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SettingsPage;
