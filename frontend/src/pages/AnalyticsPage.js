import React, { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import {
  Box, Typography, Paper, Grid, Chip
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import PaidIcon from '@mui/icons-material/Paid';
import LoadingSpinner from '../components/common/LoadingSpinner';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#f59e0b', '#ef4444'];
const STATUS_COLORS = {
  PENDING: '#f59e0b',
  PREPARING: '#3b82f6',
  READY: '#22c55e',
  COMPLETED: '#667eea',
  CANCELLED: '#ef4444',
};

const AnalyticsPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = useCallback(async () => {
    try {
      const res = await api.get('/api/analytics');
      setData(res.data);
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAnalytics(); }, [fetchAnalytics]);

  if (loading) return <LoadingSpinner fullPage />;
  if (!data) return <Typography color="error">Failed to load analytics</Typography>;

  const { overview, ordersByStatus, dailyTrend, topItems } = data;

  const kpis = [
    { label: 'Total Orders', value: overview.totalOrders, icon: <ShoppingCartIcon />, color: '#667eea', bg: 'rgba(102,126,234,0.1)' },
    { label: 'Total Revenue', value: `₹${overview.totalRevenue.toLocaleString()}`, icon: <AttachMoneyIcon />, color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
    { label: 'Avg Order Value', value: `₹${overview.avgOrderValue.toFixed(0)}`, icon: <TrendingUpIcon />, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    { label: 'Menu Views', value: overview.menuViews, icon: <VisibilityIcon />, color: '#4facfe', bg: 'rgba(79,172,254,0.1)' },
    { label: 'Menu Items', value: overview.totalItems, icon: <FastfoodIcon />, color: '#f093fb', bg: 'rgba(240,147,251,0.1)' },
    { label: 'Paid Orders', value: `${overview.paidOrders}/${overview.totalOrders}`, icon: <PaidIcon />, color: '#764ba2', bg: 'rgba(118,75,162,0.1)' },
  ];

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="800" sx={{ letterSpacing: -0.5 }}>Analytics</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Business insights and performance metrics
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {kpis.map((kpi, i) => (
          <Grid item xs={6} sm={4} md={2} key={i}>
            <Paper
              elevation={0}
              sx={{
                p: 2.5, borderRadius: 3, height: '100%',
                border: '1px solid', borderColor: 'divider',
                display: 'flex', flexDirection: 'column', gap: 1.5,
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 24px ${kpi.bg}` },
              }}
            >
              <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: kpi.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: kpi.color }}>
                {kpi.icon}
              </Box>
              <Box>
                <Typography variant="overline" color="text.secondary" fontWeight={700} sx={{ fontSize: '0.65rem', letterSpacing: 1.2 }}>
                  {kpi.label}
                </Typography>
                <Typography variant="h5" fontWeight="900" sx={{ letterSpacing: -0.5, mt: -0.25, color: kpi.color }}>
                  {kpi.value}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Revenue Trend Chart */}
        <Grid item xs={12} md={8}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h6" fontWeight="800" sx={{ mb: 2, letterSpacing: -0.3 }}>Revenue Trend (Last 30 Days)</Typography>
            {dailyTrend.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={dailyTrend}>
                  <defs>
                    <linearGradient id="gradientRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#667eea" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#667eea" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(d) => new Date(d).toLocaleDateString('en', { month: 'short', day: 'numeric' })} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v}`} />
                  <Tooltip formatter={(v) => [`₹${v}`, 'Revenue']} labelFormatter={(d) => new Date(d).toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })} />
                  <Area type="monotone" dataKey="revenue" stroke="#667eea" strokeWidth={2.5} fill="url(#gradientRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'text.disabled' }}>
                <Typography variant="body2">No order data in the last 30 days</Typography>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Orders by Status Pie */}
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid', borderColor: 'divider', height: '100%' }}>
            <Typography variant="h6" fontWeight="800" sx={{ mb: 2, letterSpacing: -0.3 }}>Orders by Status</Typography>
            {ordersByStatus.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={ordersByStatus}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="count"
                      nameKey="status"
                    >
                      {ordersByStatus.map((entry, i) => (
                        <Cell key={i} fill={STATUS_COLORS[entry.status] || COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v, name) => [v, name]} />
                  </PieChart>
                </ResponsiveContainer>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, justifyContent: 'center', mt: 1 }}>
                  {ordersByStatus.map((s, i) => (
                    <Chip
                      key={s.status}
                      label={`${s.status} (${s.count})`}
                      size="small"
                      sx={{
                        fontWeight: 700, fontSize: '0.68rem',
                        bgcolor: (STATUS_COLORS[s.status] || COLORS[i]) + '18',
                        color: STATUS_COLORS[s.status] || COLORS[i],
                        border: 'none',
                      }}
                    />
                  ))}
                </Box>
              </>
            ) : (
              <Box sx={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'text.disabled' }}>
                <Typography variant="body2">No orders yet</Typography>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Orders Trend */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h6" fontWeight="800" sx={{ mb: 2, letterSpacing: -0.3 }}>Daily Orders (Last 30 Days)</Typography>
            {dailyTrend.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={dailyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(d) => new Date(d).toLocaleDateString('en', { month: 'short', day: 'numeric' })} />
                  <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                  <Tooltip labelFormatter={(d) => new Date(d).toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })} />
                  <Bar dataKey="orders" fill="#764ba2" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <Box sx={{ height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'text.disabled' }}>
                <Typography variant="body2">No order data in the last 30 days</Typography>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Top Selling Items */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h6" fontWeight="800" sx={{ mb: 2, letterSpacing: -0.3 }}>Top Selling Items</Typography>
            {topItems.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={topItems} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" tick={{ fontSize: 11 }} allowDecimals={false} />
                  <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 11, fontWeight: 600 }} />
                  <Tooltip formatter={(v) => [v, 'Quantity']} />
                  <Bar dataKey="quantity" fill="#667eea" radius={[0, 4, 4, 0]}>
                    {topItems.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <Box sx={{ height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'text.disabled' }}>
                <Typography variant="body2">No order data yet</Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalyticsPage;
