import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  AppBar, Box, Drawer, IconButton, List, ListItem, ListItemButton,
  ListItemIcon, ListItemText, Toolbar, Typography, useTheme, Avatar, Divider, Tooltip, Badge
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import CategoryIcon from '@mui/icons-material/Category';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import InventoryIcon from '@mui/icons-material/Inventory';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import BarChartIcon from '@mui/icons-material/BarChart';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SearchIcon from '@mui/icons-material/Search';

import { useAuth } from '../../context/AuthContext';
import { useColorMode } from '../../context/ThemeContext';

const drawerWidth = 272;

const MainLayout = ({ children }) => {
  const theme = useTheme();
  const colorMode = useColorMode();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Orders', icon: <ReceiptLongIcon />, path: '/orders' },
    { text: 'Categories', icon: <CategoryIcon />, path: '/categories' },
    { text: 'Menu Items', icon: <FastfoodIcon />, path: '/menu-items' },
    { text: 'Analytics', icon: <BarChartIcon />, path: '/analytics' },
    { text: 'Inventory', icon: <InventoryIcon />, path: '/inventory', roles: ['OWNER', 'ADMIN', 'STAFF'] },
    { text: 'Suppliers', icon: <LocalShippingIcon />, path: '/suppliers', roles: ['OWNER', 'ADMIN'] },
    { text: 'Settings', icon: <SettingsIcon />, path: '/settings', roles: ['OWNER', 'ADMIN'] },
  ];

  const filteredMenu = menuItems.filter(item => !item.roles || (user && item.roles.includes(user.role)));

  const publicUrl = `/menu/${user?.tenant?.slug || 'your-slug'}`;

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: theme.palette.mode === 'dark' ? '#111318' : '#fafbfc' }}>
      {/* Logo Header */}
      <Box sx={{ 
        p: 3, 
        display: 'flex', alignItems: 'center', gap: 1.5,
      }}>
        <Box sx={{ 
          p: 1, borderRadius: 2.5, 
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
        }}>
          <RestaurantMenuIcon sx={{ color: 'white', fontSize: 22 }} />
        </Box>
        <Box>
          <Typography variant="subtitle1" fontWeight="800" sx={{ lineHeight: 1.2, letterSpacing: -0.3, color: 'text.primary' }}>
            Aiden Cafe
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: '0.65rem' }}>
            Digital Menu Suite
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ mx: 2, opacity: 0.5 }} />

      {/* Nav Items */}
      <List sx={{ flex: 1, px: 2, py: 2.5 }}>
        {filteredMenu.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.75 }}>
              <ListItemButton 
                onClick={() => { navigate(item.path); setMobileOpen(false); }}
                sx={{
                  borderRadius: 2.5,
                  px: 2, py: 1.25,
                  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                  ...(isActive ? {
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    color: 'white',
                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.35)',
                    '& .MuiListItemIcon-root': { color: 'white' },
                    '&:hover': { 
                      background: 'linear-gradient(135deg, #5a6fd6, #6a4298)',
                      boxShadow: '0 6px 16px rgba(102, 126, 234, 0.45)',
                    },
                  } : {
                    color: 'text.secondary',
                    '&:hover': { 
                      bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(102,126,234,0.06)',
                      color: 'text.primary',
                      transform: 'translateX(4px)',
                      '& .MuiListItemIcon-root': { color: 'primary.main' },
                    },
                  }),
                }}
              >
                <ListItemIcon sx={{ minWidth: 38, color: isActive ? 'white' : 'text.disabled' }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: isActive ? 700 : 500, fontSize: '0.875rem' }} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* Public Menu Link */}
      <Box sx={{ px: 2, mb: 2 }}>
        <ListItemButton
          href={publicUrl}
          target="_blank"
          sx={{
            borderRadius: 2.5,
            px: 2, py: 1.25,
            border: '1px dashed',
            borderColor: 'divider',
            '&:hover': { 
              borderColor: 'primary.main',
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(102,126,234,0.08)' : 'rgba(102,126,234,0.04)',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 38, color: 'text.disabled' }}><OpenInNewIcon fontSize="small" /></ListItemIcon>
          <ListItemText primary="Public Menu" primaryTypographyProps={{ fontSize: '0.8rem', color: 'text.secondary' }} />
        </ListItemButton>
      </Box>

      <Divider sx={{ mx: 2, opacity: 0.5 }} />

      {/* User section */}
      <Box sx={{ p: 2.5 }}>
        <Box sx={{ 
          display: 'flex', alignItems: 'center', gap: 1.5, mb: 2,
          p: 1.5, borderRadius: 2.5,
          bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)',
        }}>
          <Avatar sx={{ 
            width: 38, height: 38, fontSize: 15, fontWeight: 700,
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
          }}>
            {(user?.name || user?.email || 'U')[0].toUpperCase()}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body2" fontWeight={700} noWrap sx={{ lineHeight: 1.3 }}>{user?.name || user?.email?.split('@')[0]}</Typography>
            <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: '0.7rem' }}>{user?.tenant?.name} · {user?.role}</Typography>
          </Box>
        </Box>
        <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, px: 2, color: 'text.secondary', '&:hover': { color: 'error.main', bgcolor: 'error.lighter' } }}>
          <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}><LogoutIcon fontSize="small" /></ListItemIcon>
          <ListItemText primary="Sign Out" primaryTypographyProps={{ fontSize: '0.8rem', fontWeight: 500 }} />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: theme.palette.mode === 'dark' ? 'rgba(17,19,24,0.8)' : 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(12px)',
          color: 'text.primary',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Toolbar sx={{ gap: 1 }}>
          <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(!mobileOpen)} sx={{ mr: 1, display: { sm: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap sx={{ flexGrow: 1, fontWeight: 700, letterSpacing: -0.3 }}>
            {user?.tenant?.name || 'My Cafe'}
          </Typography>
          <Tooltip title="Search">
            <IconButton sx={{ color: 'text.secondary' }}><SearchIcon /></IconButton>
          </Tooltip>
          <Tooltip title="Notifications">
            <IconButton sx={{ color: 'text.secondary' }}>
              <Badge variant="dot" color="error"><NotificationsNoneIcon /></Badge>
            </IconButton>
          </Tooltip>
          <Tooltip title={theme.palette.mode === 'dark' ? 'Light mode' : 'Dark mode'}>
            <IconButton onClick={colorMode.toggleColorMode} sx={{ color: 'text.secondary' }}>
              {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer variant="temporary" open={mobileOpen} onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, border: 'none' } }}>
          {drawer}
        </Drawer>
        <Drawer variant="permanent"
          sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, border: 'none', borderRight: '1px solid', borderColor: 'divider' } }}
          open>
          {drawer}
        </Drawer>
      </Box>

      <Box component="main" sx={{ 
        flexGrow: 1, 
        p: { xs: 2, sm: 4 }, 
        width: { sm: `calc(100% - ${drawerWidth}px)` }, 
        minHeight: '100vh', 
        bgcolor: theme.palette.mode === 'dark' ? '#0d0f13' : '#f4f6fa',
      }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};

export default MainLayout;
