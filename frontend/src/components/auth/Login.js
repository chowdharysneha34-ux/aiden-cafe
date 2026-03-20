import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import api from '../../utils/api';
import { 
  Box, Button, Container, Paper, TextField, Typography, Link, Alert, 
  CircularProgress, Chip, Avatar, Tooltip
} from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import SecurityIcon from '@mui/icons-material/Security';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PersonIcon from '@mui/icons-material/Person';
import StorefrontIcon from '@mui/icons-material/Storefront';

const personas = [
  { name: 'Sanjay Prabhakar', role: 'OWNER', email: 'owner@southkitchen.com', tenant: 'South Kitchen', icon: <SecurityIcon sx={{ fontSize: 18 }} />, color: '#667eea', description: 'Full access — manage menu, settings, staff' },
  { name: 'Kiran Kumar', role: 'ADMIN', email: 'admin@southkitchen.com', tenant: 'South Kitchen', icon: <AdminPanelSettingsIcon sx={{ fontSize: 18 }} />, color: '#764ba2', description: 'Manage categories, sections, menu items' },
  { name: 'Ramesh Ravi', role: 'STAFF', email: 'staff@southkitchen.com', tenant: 'South Kitchen', icon: <PersonIcon sx={{ fontSize: 18 }} />, color: '#6c757d', description: 'Read-only dashboard access' },
  { name: 'Sarah Mitchell', role: 'OWNER', email: 'owner@brewbarn.com', tenant: 'The Brew Barn', icon: <StorefrontIcon sx={{ fontSize: 18 }} />, color: '#e67e22', description: 'Owner of a different tenant' },
];

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePersonaClick = (persona) => {
    setFormData({ email: persona.email, password: 'password' });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/api/auth/login', {
        email: formData.email,
        password: formData.password
      });
      
      const { token, user, tenant } = response.data;
      const userData = { ...user, tenant_id: tenant.id, tenant };
      
      localStorage.setItem('token', token);
      login(userData, token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: (t) => t.palette.mode === 'dark' 
          ? 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)' 
          : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        py: 4,
      }}
    >
      <Container component="main" maxWidth="sm">
        <Paper 
          elevation={12} 
          sx={{ 
            p: 5, 
            borderRadius: 4, 
            backdropFilter: 'blur(20px)', 
            bgcolor: (t) => t.palette.mode === 'dark' ? 'rgba(30,30,30,0.9)' : 'rgba(255,255,255,0.95)',
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
            <Box sx={{ 
              p: 1.5, borderRadius: 3, mb: 2,
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <RestaurantMenuIcon sx={{ color: 'white', fontSize: 32 }} />
            </Box>
            <Typography component="h1" variant="h5" fontWeight="bold">
              Aiden Cafe Dashboard
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Sign in to manage your digital menu
            </Typography>
          </Box>
          
          {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}
          
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              margin="normal" required fullWidth id="email" label="Email Address"
              name="email" autoComplete="email" autoFocus
              value={formData.email} onChange={handleChange}
            />
            <TextField
              margin="normal" required fullWidth name="password" label="Password"
              type="password" id="password" autoComplete="current-password"
              value={formData.password} onChange={handleChange}
            />
            <Button
              type="submit" fullWidth variant="contained"
              sx={{ 
                mt: 3, mb: 2, py: 1.5, borderRadius: 2, fontWeight: 600,
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                '&:hover': { background: 'linear-gradient(135deg, #5a6fd6, #6a4298)' }
              }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'Sign In'}
            </Button>
            <Box sx={{ textAlign: 'center' }}>
              <Link component={RouterLink} to="/register" variant="body2" sx={{ textDecoration: 'none' }}>
                Don't have an account? <strong>Sign Up</strong>
              </Link>
            </Box>
          </Box>
        </Paper>

        {/* Demo Personas */}
        <Paper
          elevation={6}
          sx={{
            mt: 3, p: 3, borderRadius: 3,
            bgcolor: (t) => t.palette.mode === 'dark' ? 'rgba(30,30,30,0.85)' : 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2, textAlign: 'center', textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.7rem' }}>
            Quick Login — Demo Personas
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {personas.map((p) => (
              <Tooltip key={p.email} title={p.description} placement="right" arrow>
                <Box
                  onClick={() => handlePersonaClick(p)}
                  sx={{
                    display: 'flex', alignItems: 'center', gap: 1.5,
                    p: 1.5, borderRadius: 2, cursor: 'pointer',
                    border: '1px solid', borderColor: formData.email === p.email ? p.color : 'divider',
                    bgcolor: formData.email === p.email ? `${p.color}10` : 'transparent',
                    transition: 'all 0.2s ease',
                    '&:hover': { borderColor: p.color, bgcolor: `${p.color}08`, transform: 'translateX(4px)' },
                  }}
                >
                  <Avatar sx={{ width: 32, height: 32, bgcolor: p.color, fontSize: 14 }}>
                    {p.name[0]}
                  </Avatar>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Typography variant="body2" fontWeight={600} noWrap>{p.name}</Typography>
                      <Chip icon={p.icon} label={p.role} size="small" variant="outlined"
                        sx={{ height: 22, fontSize: '0.65rem', borderColor: p.color, color: p.color, '& .MuiChip-icon': { color: p.color } }} />
                    </Box>
                    <Typography variant="caption" color="text.disabled" noWrap>{p.tenant} · {p.email}</Typography>
                  </Box>
                </Box>
              </Tooltip>
            ))}
          </Box>
          <Typography variant="caption" color="text.disabled" sx={{ display: 'block', textAlign: 'center', mt: 1.5 }}>
            Password for all: <strong>password</strong>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;