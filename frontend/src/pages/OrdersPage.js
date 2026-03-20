import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Box, Typography, Chip, Button, 
  CircularProgress, Alert, Snackbar,
  Paper, IconButton
} from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CloseIcon from '@mui/icons-material/Close';
import HistoryIcon from '@mui/icons-material/History';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import api from '../utils/api';

// Elapsed timer component that updates every minute
const ElapsedTime = ({ createdAt, onUrgencyChange }) => {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const calculate = () => {
      const mins = Math.floor((new Date() - new Date(createdAt)) / 60000);
      setElapsed(mins);
      if (onUrgencyChange) {
        if (mins >= 20) onUrgencyChange('critical');
        else if (mins >= 10) onUrgencyChange('warning');
        else onUrgencyChange('normal');
      }
    };
    calculate();
    const interval = setInterval(calculate, 60000);
    return () => clearInterval(interval);
  }, [createdAt, onUrgencyChange]);

  return (
    <Typography variant="h5" fontWeight="900" display="flex" alignItems="center" gap={0.5}>
      <AccessTimeIcon fontSize="medium" />
      {elapsed}m
    </Typography>
  );
};

const getStatusColor = (status) => {
  switch (status) {
    case 'PENDING': return '#f44336'; // Red for new
    case 'PREPARING': return '#ff9800'; // Orange
    case 'READY': return '#4caf50'; // Green
    default: return '#9e9e9e';
  }
};

// KDS Card Component (Moved outside to prevent re-mounting and React Hook warnings)
const OrderCard = ({ order, isPriority, togglePriority, updateStatus }) => {
  const [urgency, setUrgency] = useState('normal'); // normal, warning, critical
  const borderColor = getStatusColor(order.status);
  
  let headerBg = '#ffffff';
  let headerColor = '#1a1a2e';
  if (urgency === 'critical') {
    headerBg = '#ffebee';
    headerColor = '#d32f2f';
  } else if (urgency === 'warning') {
    headerBg = '#fff8e1';
    headerColor = '#f57c00';
  }
  if (isPriority) {
    headerBg = '#f3e5f5';
    headerColor = '#7b1fa2';
  }

  return (
    <Paper 
      elevation={2} 
      sx={{ 
        display: 'flex', flexDirection: 'column', height: '100%',
        borderTop: `6px solid ${borderColor}`,
        borderRadius: 2, overflow: 'hidden',
        opacity: order.status === 'READY' ? 0.85 : 1
      }}
    >
      {/* Card Header */}
      <Box p={2} sx={{ bgcolor: headerBg, color: headerColor, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="h5" fontWeight="900" lineHeight={1.1}>
              {order.customer_name}
            </Typography>
            <Typography variant="subtitle1" fontWeight="700" sx={{ opacity: 0.8, mt: 0.5 }}>
              {order.table_number ? `Table ${order.table_number}` : `Order #${order.id.substring(0,6).toUpperCase()}`}
            </Typography>
          </Box>
          <Box textAlign="right" display="flex" flexDirection="column" alignItems="flex-end">
            <ElapsedTime createdAt={order.createdAt} onUrgencyChange={setUrgency} />
            <Chip 
              label={order.status} 
              size="small" 
              sx={{ 
                mt: 1, fontWeight: 800, fontSize: '0.7rem',
                bgcolor: borderColor, color: '#fff'
              }} 
            />
          </Box>
        </Box>
      </Box>

      {/* Card Body - Items */}
      <Box p={2} flex={1} sx={{ bgcolor: '#fafafa', overflowY: 'auto' }}>
        {order.OrderItems?.map((item, idx) => (
          <Box 
            key={item.id} 
            display="flex" 
            justifyContent="space-between" 
            alignItems="flex-start" 
            mb={1.5}
            pb={1.5}
            borderBottom={idx === order.OrderItems.length - 1 ? 'none' : '1px dashed rgba(0,0,0,0.1)'}
          >
            <Box>
              <Typography variant="h6" fontWeight="800" color="text.primary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography component="span" variant="h6" fontWeight="900" color="primary.main">{item.quantity}x</Typography>
                {item.MenuItem?.name}
              </Typography>
              {item.notes && (
                <Typography variant="body2" color="error.main" fontWeight="600" ml={3.5} mt={0.5}>
                  * {item.notes}
                </Typography>
              )}
            </Box>
          </Box>
        ))}
      </Box>

      {/* Action Bar */}
      <Box p={1.5} sx={{ bgcolor: '#fff', borderTop: '1px solid rgba(0,0,0,0.05)', display: 'flex', gap: 1 }}>
        {order.status === 'PENDING' && (
          <Button 
            fullWidth variant="contained" size="large" disableElevation
            onClick={() => updateStatus(order.id, 'PREPARING')}
            sx={{ bgcolor: '#ff9800', '&:hover': { bgcolor: '#f57c00' }, fontWeight: 800, py: 1.5, fontSize: '1rem' }}
          >
            Start Preparing
          </Button>
        )}
        {order.status === 'PREPARING' && (
          <Button 
            fullWidth variant="contained" size="large" disableElevation
            onClick={() => updateStatus(order.id, 'READY')}
            sx={{ bgcolor: '#4caf50', '&:hover': { bgcolor: '#388e3c' }, fontWeight: 800, py: 1.5, fontSize: '1rem' }}
          >
            Mark Ready
          </Button>
        )}
        {order.status === 'READY' && (
          <Button 
            fullWidth variant="outlined" size="large"
            onClick={() => updateStatus(order.id, 'COMPLETED')}
            sx={{ color: '#4caf50', borderColor: '#4caf50', fontWeight: 800, py: 1.5 }}
          >
            Complete
          </Button>
        )}

        {/* Quick Actions */}
        <IconButton 
          onClick={() => togglePriority(order.id)}
          sx={{ bgcolor: isPriority ? '#f3e5f5' : 'rgba(0,0,0,0.04)', color: isPriority ? '#7b1fa2' : 'inherit', borderRadius: 2 }}
        >
          <PriorityHighIcon />
        </IconButton>
        {order.status === 'PENDING' && (
          <IconButton 
            onClick={() => updateStatus(order.id, 'CANCELLED')}
            sx={{ bgcolor: '#ffebee', color: '#d32f2f', borderRadius: 2 }}
          >
            <CloseIcon />
          </IconButton>
        )}
      </Box>
    </Paper>
  );
};

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [snack, setSnack] = useState({ open: false, msg: '', severity: 'success' });
  const [priorities, setPriorities] = useState(new Set()); // local state for priorities
  const [showRecalled, setShowRecalled] = useState(false);
  const [categories, setCategories] = useState([]);

  const notify = (msg, severity = 'success') => setSnack({ open: true, msg, severity });

  const fetchData = useCallback(async () => {
    try {
      const [ordRes, catRes] = await Promise.all([
        api.get('/api/orders'),
        api.get('/api/categories')
      ]);
      setOrders(ordRes.data);
      setCategories(catRes.data);
    } catch (err) {
      console.error('Failed to fetch data', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(async () => {
      try {
        const res = await api.get('/api/orders');
        setOrders(res.data);
      } catch(err){}
    }, 10000); // Poll purely for orders on interval
    return () => clearInterval(interval);
  }, [fetchData]);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/api/orders/${id}/status`, { status });
      notify(`Order moved to ${status}`);
      const res = await api.get('/api/orders');
      setOrders(res.data);
    } catch (err) {
      notify('Failed to update status', 'error');
    }
  };

  const togglePriority = (id) => {
    setPriorities(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  // Filter out completed/cancelled unless showing recalled
  const liveOrders = orders.filter(o => 
    showRecalled ? o.status === 'COMPLETED' : !['COMPLETED', 'CANCELLED'].includes(o.status)
  );

  // Sorting: Oldest first. If priority, bubble to top.
  const sortedOrders = [...liveOrders].sort((a, b) => {
    const aPrio = priorities.has(a.id) ? 1 : 0;
    const bPrio = priorities.has(b.id) ? 1 : 0;
    if (aPrio !== bPrio) return bPrio - aPrio;
    return new Date(a.createdAt) - new Date(b.createdAt);
  });

  // Aggregate items by category for active (not ready/completed) items
  const aggregatedCategories = useMemo(() => {
    const cats = {};
    const catMap = {};
    categories.forEach(c => catMap[c.id] = c.name);

    orders.forEach(order => {
      // Only aggregate items we actually need to cook/prepare
      if (['COMPLETED', 'CANCELLED', 'READY'].includes(order.status)) return;
      
      order.OrderItems?.forEach(item => {
         const catName = catMap[item.MenuItem?.category_id] || 'Other';
         if (!cats[catName]) cats[catName] = 0;
         cats[catName] += item.quantity;
      });
    });
    return Object.entries(cats).sort((a, b) => b[1] - a[1]); // sort by count desc
  }, [orders, categories]);

  // Loading state block moved after all hooks
  if (loading && orders.length === 0) return <Box display="flex" justifyContent="center" p={8}><CircularProgress /></Box>;

  return (
    <Box sx={{ width: '100%', height: 'calc(100vh - 64px)', overflow: 'hidden', display: 'flex' }}>
      
      {/* LEFT PANEL: Aggregated Items */}
      <Box sx={{ 
        width: 300, flexShrink: 0, bgcolor: '#1a1a2e', color: 'white', 
        display: 'flex', flexDirection: 'column', height: '100%' 
      }}>
        <Box p={3} pb={2} bgcolor="rgba(255,255,255,0.05)">
          <Typography variant="h5" fontWeight="900" sx={{ letterSpacing: -0.5, display: 'flex', alignItems: 'center', gap: 1 }}>
            <ReceiptLongIcon />
            Kitchen Display
          </Typography>
        </Box>
        
        <Box p={3} flex={1} overflow="auto">
          <Typography variant="overline" color="rgba(255,255,255,0.6)" fontWeight="800" sx={{ letterSpacing: 1.5 }}>
            To Prepare ({aggregatedCategories.reduce((acc, curr) => acc + curr[1], 0)})
          </Typography>
          
          <Box display="flex" flexDirection="column" gap={2} mt={2}>
            {aggregatedCategories.length === 0 ? (
              <Typography variant="body2" sx={{ opacity: 0.5 }}>No items to prepare.</Typography>
            ) : (
              aggregatedCategories.map(([category, count]) => (
                <Box key={category} display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="subtitle1" fontWeight="700">{category}</Typography>
                  <Chip 
                    label={count} 
                    size="small" 
                    sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 900, fontSize: '0.9rem' }} 
                  />
                </Box>
              ))
            )}
          </Box>
        </Box>

        <Box p={2} borderTop="1px solid rgba(255,255,255,0.1)">
          <Button 
            fullWidth variant={showRecalled ? "contained" : "outlined"} 
            onClick={() => setShowRecalled(!showRecalled)}
            sx={{ color: showRecalled ? '#1a1a2e' : 'white', borderColor: 'rgba(255,255,255,0.3)', bgcolor: showRecalled ? 'white' : 'transparent', fontWeight: 800, gap: 1 }}
          >
            <HistoryIcon />
            {showRecalled ? 'Live Orders' : 'Recall Completed'}
          </Button>
        </Box>
      </Box>

      {/* MAIN GRID: Order Cards */}
      <Box sx={{ flex: 1, p: 3, bgcolor: '#ebedf0', overflowY: 'auto' }}>
        <Box 
          display="grid" 
          gridTemplateColumns="repeat(auto-fill, minmax(320px, 1fr))" 
          gap={3} 
          alignItems="start"
        >
          {sortedOrders.length === 0 ? (
            <Box p={4} textAlign="center" gridColumn="1 / -1">
               <Typography variant="h6" color="text.secondary" fontWeight="700">
                 {showRecalled ? 'No completed orders to recall.' : 'No active orders. Kitchen is caught up! 🏃'}
               </Typography>
            </Box>
          ) : (
            sortedOrders.map(order => (
              <OrderCard 
                key={order.id} 
                order={order} 
                isPriority={priorities.has(order.id)}
                togglePriority={togglePriority}
                updateStatus={updateStatus}
              />
            ))
          )}
        </Box>
      </Box>

      <Snackbar open={snack.open} autoHideDuration={3000} onClose={() => setSnack({ ...snack, open: false })}>
        <Alert severity={snack.severity} sx={{ width: '100%', borderRadius: 2 }} variant="filled">{snack.msg}</Alert>
      </Snackbar>
    </Box>
  );
};

export default OrdersPage;
