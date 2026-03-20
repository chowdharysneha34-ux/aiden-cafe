import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import {
  Box, Typography, Paper, Grid, CircularProgress,
  Button, LinearProgress, Avatar, TextField, Snackbar, Alert
} from '@mui/material';
import WavingHandIcon from '@mui/icons-material/WavingHand';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import TuneIcon from '@mui/icons-material/Tune';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LoadingSpinner from '../common/LoadingSpinner';
import StatusChip from '../common/StatusChip';
import QRPanel from './QRPanel';

const TenantDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ categories: 0, items: 0, sections: 0, views: 0 });
  const [loading, setLoading] = useState(true);
  
  // Guided Onboarding State
  const [newCategoryName, setNewCategoryName] = useState('');
  const [creatingCat, setCreatingCat] = useState(false);
  const [snack, setSnack] = useState({ open: false, msg: '', severity: 'success' });

  const notify = (msg, severity = 'success') => setSnack({ open: true, msg, severity });

  const fetchStats = useCallback(async () => {
    try {
      if (!user?.tenant?.slug) return;
      
      const [catRes, tenantRes] = await Promise.all([
        api.get('/api/categories'),
        api.get(`/api/tenants/${user.tenant.slug}`)
      ]);
      const categories = catRes.data;
      const tenantData = tenantRes.data;
      
      let totalItems = 0;
      let totalSections = 0;
      categories.forEach(cat => {
        totalSections += cat.Sections?.length || 0;
        cat.Sections?.forEach(sec => {
          totalItems += sec.MenuItems?.length || 0;
        });
        totalItems += cat.MenuItems?.length || 0;
      });
      setStats({ 
        categories: categories.length, 
        items: totalItems, 
        sections: totalSections,
        views: tenantData.views || 0
      });
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const handleCreateCategory = async () => {
    if (!newCategoryName.trim()) {
      notify('Category name cannot be empty', 'error');
      return;
    }
    setCreatingCat(true);
    try {
      await api.post('/api/categories', { name: newCategoryName.trim(), display_order: 0 });
      setNewCategoryName('');
      await fetchStats();
      notify('Category created!', 'success');
    } catch (err) {
      notify(err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Failed to create category', 'error');
    } finally {
      setCreatingCat(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage />;

  const completionSteps = [
    { label: 'Create categories', done: stats.categories > 0 },
    { label: 'Add menu items', done: stats.items > 0 },
    { label: 'Share your menu', done: stats.views > 0 },
  ];
  const completion = Math.round((completionSteps.filter(s => s.done).length / completionSteps.length) * 100);

  return (
    <Box>
      {/* Hero Welcome */}
      <Paper 
        elevation={0}
        sx={{ 
          mb: 4, p: { xs: 3, md: 4 }, borderRadius: 4,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""', position: 'absolute', top: -50, right: -50,
            width: 200, height: 200, borderRadius: '50%',
            background: 'rgba(255,255,255,0.08)',
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <WavingHandIcon sx={{ fontSize: 28 }} />
            <Typography variant="h4" fontWeight="800" sx={{ letterSpacing: -0.5 }}>
              Welcome back, {user?.name?.split(' ')[0] || 'Chef'}!
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 1 }}>
            <Typography variant="body1" sx={{ opacity: 0.85 }}>
              {user?.tenant?.name || 'Your Restaurant'}
            </Typography>
            <StatusChip role={user?.role} />
          </Box>
        </Box>
      </Paper>

      {/* Anchor Metrics Row */}
      <Box sx={{ display: 'flex', gap: 3, mb: 4, flexWrap: 'wrap' }}>
        <Paper elevation={0} sx={{ flex: 1, minWidth: 200, p: 3.5, borderRadius: 4, border: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'center', gap: 2.5 }}>
          <Box sx={{ width: 64, height: 64, borderRadius: 3, bgcolor: 'rgba(240,147,251,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FastfoodIcon sx={{ color: '#f093fb', fontSize: 32 }} />
          </Box>
          <Box>
            <Typography variant="overline" color="text.secondary" fontWeight={700} sx={{ letterSpacing: 1.5 }}>Total Items</Typography>
            <Typography variant="h3" fontWeight="900" sx={{ letterSpacing: -1, mt: -0.5, color: '#1a1a2e' }}>{stats.items || 0}</Typography>
          </Box>
        </Paper>

        <Paper elevation={0} sx={{ flex: 1, minWidth: 200, p: 3.5, borderRadius: 4, border: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'center', gap: 2.5 }}>
          <Box sx={{ width: 64, height: 64, borderRadius: 3, bgcolor: 'rgba(79,172,254,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <TrendingUpIcon sx={{ color: '#4facfe', fontSize: 32 }} />
          </Box>
          <Box>
            <Typography variant="overline" color="text.secondary" fontWeight={700} sx={{ letterSpacing: 1.5 }}>Menu Views</Typography>
            <Typography variant="h3" fontWeight="900" sx={{ letterSpacing: -1, mt: -0.5, color: '#1a1a2e' }}>{stats.views || 0}</Typography>
          </Box>
        </Paper>
      </Box>

      <Grid container spacing={3}>
        {/* QR Code Card */}
        <Grid item xs={12} md={6}>
          <Box sx={{ height: '100%' }}>
             <QRPanel />
          </Box>
        </Grid>

        {/* Quick Start / Guided Onboarding Card */}
        <Grid item xs={12} md={6}>
          <Paper 
            elevation={0}
            sx={{ 
              p: 3, borderRadius: 4, height: '100%',
              border: '1px solid', borderColor: 'divider',
              display: 'flex', flexDirection: 'column',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Avatar sx={{ bgcolor: 'rgba(240,147,251,0.1)', width: 40, height: 40 }}>
                <MenuBookIcon sx={{ color: '#f093fb' }} />
              </Avatar>
              <Typography variant="h6" fontWeight="bold">Guided Setup</Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <LinearProgress 
                variant="determinate" value={completion} 
                sx={{ flex: 1, height: 8, borderRadius: 4, bgcolor: 'divider',
                  '& .MuiLinearProgress-bar': { borderRadius: 4, background: 'linear-gradient(135deg, #667eea, #764ba2)' }
                }} 
              />
              <Typography variant="caption" fontWeight={700} color="text.secondary">{completion}%</Typography>
            </Box>

            {/* Guided Onboarding Flow based on current state */}
            {stats.categories === 0 ? (
              <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', p: 3, bgcolor: '#f4f6fa', borderRadius: 3, border: '1px dashed #667eea' }}>
                <Typography variant="subtitle1" fontWeight="800" color="#667eea" mb={1}>
                  👋 Step 1: Create your first category
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  Group your menu items (e.g., Starters, Main Course, Drinks)
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <TextField 
                    size="small" fullWidth placeholder="Category Name" 
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCreateCategory()}
                    sx={{ bgcolor: 'white', borderRadius: 1 }}
                  />
                  <Button 
                    variant="contained" disabled={!newCategoryName.trim() || creatingCat} 
                    onClick={handleCreateCategory} 
                    sx={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', whiteSpace: 'nowrap' }}
                  >
                    {creatingCat ? <CircularProgress size={20} color="inherit" /> : 'Create'}
                  </Button>
                </Box>
              </Box>
            ) : stats.items === 0 ? (
              <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', p: 3, bgcolor: '#f4f6fa', borderRadius: 3, border: '1px dashed #f093fb' }}>
                <Typography variant="subtitle1" fontWeight="800" color="#764ba2" mb={1}>
                  🚀 Step 2: Add your first menu items
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  Your category is ready! Now let's add some delicious dishes to it using our rapid inline editor.
                </Typography>
                <Button 
                  variant="contained" onClick={() => navigate('/menu-items')} 
                  sx={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}
                >
                  Go to Menu Items
                </Button>
              </Box>
            ) : stats.views === 0 ? (
              <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', p: 3, bgcolor: '#f4f6fa', borderRadius: 3, border: '1px dashed #4facfe' }}>
                <Typography variant="subtitle1" fontWeight="800" color="#4facfe" mb={1}>
                  🎉 Step 3: You're live! 
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                  Your menu is ready. Scan your QR code or share your link to get your first view.
                </Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, flex: 1 }}>
                {completionSteps.map((step, i) => (
                  <Box 
                    key={i}
                    sx={{ 
                      display: 'flex', alignItems: 'center', gap: 1.5, p: 1.5, borderRadius: 2.5,
                      border: '1px solid', borderColor: step.done ? 'success.main' : 'divider',
                      bgcolor: step.done ? (t) => t.palette.mode === 'dark' ? 'rgba(34,197,94,0.06)' : 'rgba(34,197,94,0.04)' : 'transparent',
                    }}
                  >
                    <Box sx={{ 
                      width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      bgcolor: step.done ? 'success.main' : 'action.hover', color: step.done ? 'white' : 'text.secondary',
                    }}>
                      {step.done ? <TuneIcon sx={{ fontSize: 14 }} /> : <ArrowForwardIcon sx={{ fontSize: 14 }} />}
                    </Box>
                    <Typography variant="body2" fontWeight={600} sx={{ flex: 1, textDecoration: step.done ? 'line-through' : 'none', color: step.done ? 'text.disabled' : 'text.primary' }}>
                      {step.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>

      <Snackbar
        open={snack.open}
        autoHideDuration={2500}
        onClose={() => setSnack(s => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snack.severity} variant="filled" sx={{ borderRadius: 3 }}>
          {snack.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default TenantDashboard;