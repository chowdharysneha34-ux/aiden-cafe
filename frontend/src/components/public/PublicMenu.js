import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import {
  Box, Container, Typography, CircularProgress, Avatar,
  IconButton, Tabs, Tab, Divider, Chip, Button, Drawer, TextField, Snackbar, Alert
} from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocalDiningIcon from '@mui/icons-material/LocalDining';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import CloseIcon from '@mui/icons-material/Close';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5001';
const HEADER_HEIGHT = 160; // approximate hero header height
const TAB_BAR_HEIGHT = 52;

const PublicMenu = () => {
  const { slug } = useParams();
  const [menuData, setMenuData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const categoryRefs = useRef({});
  const scrolling = useRef(false);

  // Cart State
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [snack, setSnack] = useState({ open: false, msg: '', severity: 'success' });

  const notify = (msg, severity = 'success') => setSnack({ open: true, msg, severity });

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...item, quantity: 1, name: item.name, price: item.price }];
    });
    notify('Added to order');
  };

  const removeFromCart = (itemId) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === itemId);
      if (existing.quantity === 1) return prev.filter(i => i.id !== itemId);
      return prev.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
    });
  };

  const cartTotalAmount = cart.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0);
  const cartTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const submitOrder = async () => {
    if (!customerName.trim()) {
      notify("Please enter your name", "error");
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = {
        customer_name: customerName,
        table_number: tableNumber,
        items: cart.map(i => ({ menu_item_id: i.id, quantity: i.quantity }))
      };
      await axios.post(`${API_BASE}/public/menu/${slug}/orders`, payload);
      setOrderSuccess(true);
      setCart([]);
      setDrawerOpen(false);
      setCustomerName('');
      setTableNumber('');
    } catch (err) {
      notify(err.response?.data?.message || 'Failed to send order', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await axios.get(`${API_BASE}/public/menu/${slug}`);
        setMenuData(response.data);
      } catch (err) {
        setError(err.response?.status === 404 ? 'Menu not found' : 'Failed to load menu');
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchMenu();
  }, [slug]);

  // Filter categories that have at least one item
  const categories = (menuData?.categories || []).filter(cat => {
    const sectionItems = (cat.sections || []).reduce((sum, s) => sum + (s.items?.length || 0), 0);
    const directItems = cat.items_without_section?.length || 0;
    return sectionItems + directItems > 0;
  });

  // Filter sections with items within each category
  const getSections = (cat) => (cat.sections || []).filter(s => s.items?.length > 0);

  const scrollToCategory = useCallback((index) => {
    const cat = categories[index];
    if (!cat) return;
    const el = categoryRefs.current[cat.id];
    if (!el) return;
    scrolling.current = true;
    window.scrollTo({
      top: el.offsetTop - HEADER_HEIGHT - TAB_BAR_HEIGHT - 8,
      behavior: 'smooth',
    });
    setTimeout(() => { scrolling.current = false; }, 800);
  }, [categories]);

  // Update active tab based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (scrolling.current) return;
      let current = 0;
      categories.forEach((cat, i) => {
        const el = categoryRefs.current[cat.id];
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top < HEADER_HEIGHT + TAB_BAR_HEIGHT + 40) current = i;
        }
      });
      setActiveTab(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [categories]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', bgcolor: '#f4f6fa' }}>
        <CircularProgress sx={{ color: '#667eea' }} />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', bgcolor: '#f4f6fa', gap: 2 }}>
        <RestaurantMenuIcon sx={{ fontSize: 64, color: '#ccc' }} />
        <Typography variant="h5" color="text.secondary">{error}</Typography>
      </Box>
    );
  }

  const tenantName = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  const totalItems = categories.reduce((sum, cat) => {
    return sum + getSections(cat).reduce((s, sec) => s + sec.items.length, 0) + (cat.items_without_section?.length || 0);
  }, 0);

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      bgcolor: '#f4f6fa',
      WebkitOverflowScrolling: 'touch',
      overscrollBehaviorY: 'contain'
    }}>

      {/* Hero Header */}
      <Box sx={{
        background: 'linear-gradient(rgba(102,126,234,0.7), rgba(118,75,162,0.8)), url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80")',
        backgroundSize: 'cover', backgroundPosition: 'center',
        color: 'white', pt: 6, pb: 8, textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <Box sx={{ position: 'absolute', top: 12, left: 12 }}>
          <IconButton component={RouterLink} to="/" sx={{ color: 'rgba(255,255,255,0.8)', '&:hover': { color: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
            <ArrowBackIcon />
          </IconButton>
        </Box>
        <Avatar sx={{ width: 60, height: 60, mx: 'auto', mb: 1.5, bgcolor: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.3)' }}>
          <RestaurantMenuIcon sx={{ fontSize: 28 }} />
        </Avatar>
        <Typography variant="h4" fontWeight="900" sx={{ letterSpacing: -0.5, px: 2 }}>
          {tenantName}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8, mt: 0.5 }}>
          {totalItems} items · {categories.length} categories
        </Typography>
      </Box>

      {/* Sticky Category Tabs */}
      {categories.length > 1 && (
        <Box sx={{
          position: 'sticky', top: 0, zIndex: 100,
          bgcolor: 'background.paper',
          borderBottom: '1px solid', borderColor: 'divider',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}>
          <Container maxWidth="md" disableGutters>
            <Tabs
              value={activeTab}
              onChange={(_, v) => { setActiveTab(v); scrollToCategory(v); }}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{
                '& .MuiTab-root': { fontSize: '0.8rem', fontWeight: 600, minWidth: 'auto', px: 2.5, py: 1.5, textTransform: 'none' },
                '& .MuiTabs-indicator': { bgcolor: '#667eea', height: 3, borderRadius: '3px 3px 0 0' },
                '& .Mui-selected': { color: '#667eea !important' },
              }}
            >
              {categories.map((cat) => (
                <Tab key={cat.id} label={cat.name} disableRipple />
              ))}
            </Tabs>
          </Container>
        </Box>
      )}

      {/* Menu Content */}
      <Container maxWidth="md" sx={{ pb: 6, pt: 2 }}>
        {categories.map((category) => {
          const sections = getSections(category);
          const directItems = category.items_without_section || [];
          return (
            <Box
              key={category.id}
              ref={el => { categoryRefs.current[category.id] = el; }}
              sx={{ mt: 3 }}
            >
              {/* Category Header */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2, px: 1 }}>
                <Avatar sx={{ bgcolor: '#667eea18', width: 36, height: 36 }}>
                  <LocalDiningIcon sx={{ color: '#667eea', fontSize: 18 }} />
                </Avatar>
                <Typography variant="h6" fontWeight="800" sx={{ letterSpacing: -0.3 }}>
                  {category.name}
                </Typography>
              </Box>

              {/* Sections */}
              {sections.map((section, secIdx) => (
                <Box key={section.id} sx={{ mb: 2 }}>
                  {/* Section Title */}
                  <Typography
                    variant="overline"
                    sx={{
                      display: 'block', px: 2, mb: 0.5,
                      fontWeight: 800, color: '#764ba2',
                      fontSize: '0.68rem', letterSpacing: 1.5,
                    }}
                  >
                    {section.name}
                  </Typography>
                  <Box sx={{ bgcolor: 'background.paper', borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
                    {section.items.map((item, i) => (
                      <React.Fragment key={item.id}>
                        <ItemRow item={item} qty={cart.find(c => c.id === item.id)?.quantity || 0} onAdd={() => addToCart(item)} onRemove={() => removeFromCart(item.id)} />
                        {i < section.items.length - 1 && <Divider sx={{ mx: 2, opacity: 0.5 }} />}
                      </React.Fragment>
                    ))}
                  </Box>
                </Box>
              ))}

              {/* Direct items (no section) */}
              {directItems.length > 0 && (
                <Box sx={{ mb: 2 }}>
                  {sections.length > 0 && (
                    <Typography variant="overline" sx={{ display: 'block', px: 2, mb: 0.5, fontWeight: 800, color: '#764ba2', fontSize: '0.68rem', letterSpacing: 1.5 }}>
                      More
                    </Typography>
                  )}
                  <Box sx={{ bgcolor: 'background.paper', borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
                    {directItems.map((item, i) => (
                      <React.Fragment key={item.id}>
                        <ItemRow item={item} qty={cart.find(c => c.id === item.id)?.quantity || 0} onAdd={() => addToCart(item)} onRemove={() => removeFromCart(item.id)} />
                        {i < directItems.length - 1 && <Divider sx={{ mx: 2, opacity: 0.5 }} />}
                      </React.Fragment>
                    ))}
                  </Box>
                </Box>
              )}
            </Box>
          );
        })}

        <Box sx={{ textAlign: 'center', pt: 4, pb: 10 }}>
          <Typography variant="caption" color="text.disabled">
            Powered by <strong>AidenCafe</strong> · Digital menu platform
          </Typography>
        </Box>
      </Container>


      {/* Floating Cart Button */}
      {cart.length > 0 && !orderSuccess && (
        <Box sx={{ position: 'fixed', bottom: 20, left: 0, right: 0, px: 2, zIndex: 1200 }}>
          <Button
            fullWidth variant="contained" onClick={() => setDrawerOpen(true)}
            sx={{
              py: 1.5, borderRadius: 3, fontWeight: 800, fontSize: '1.05rem',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              boxShadow: '0 8px 24px rgba(102,126,234,0.4)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem' }}>
                {cartTotalItems}
              </Box>
              <Typography variant="body1" fontWeight={700}>View Order</Typography>
            </Box>
            <Typography variant="body1" fontWeight={800}>₹{cartTotalAmount.toFixed(2)}</Typography>
          </Button>
        </Box>
      )}

      {/* Checkout Drawer */}
      <Drawer anchor="bottom" open={drawerOpen} onClose={() => setDrawerOpen(false)} PaperProps={{ sx: { borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '90vh' } }}>
        <Box sx={{ p: 3, pb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5" fontWeight={800} sx={{ letterSpacing: -0.5 }}>Your Order</Typography>
            <IconButton onClick={() => setDrawerOpen(false)} sx={{ bgcolor: '#f4f6fa' }}><CloseIcon /></IconButton>
          </Box>
          <Box sx={{ maxHeight: '45vh', overflowY: 'auto', mb: 3 }}>
            {cart.map(item => (
              <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, pr: 1 }}>
                <Box sx={{ flex: 1, pr: 2 }}>
                  <Typography variant="body1" fontWeight={700} sx={{ lineHeight: 1.2 }}>{item.name}</Typography>
                  <Typography variant="body2" color="text.secondary">₹{parseFloat(item.price).toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: '#f4f6fa', borderRadius: 2, p: 0.5 }}>
                  <IconButton size="small" onClick={() => removeFromCart(item.id)}><RemoveIcon fontSize="small" /></IconButton>
                  <Typography variant="body2" fontWeight={800} sx={{ minWidth: 16, textAlign: 'center' }}>{item.quantity}</Typography>
                  <IconButton size="small" onClick={() => addToCart(item)}><AddIcon fontSize="small" /></IconButton>
                </Box>
              </Box>
            ))}
            {cart.length === 0 && <Typography variant="body2" color="text.secondary" textAlign="center" py={4}>Your cart is empty.</Typography>}
          </Box>
          {cart.length > 0 && (
            <>
              <Divider sx={{ mb: 3, opacity: 0.5 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" fontWeight={800}>Total</Typography>
                <Typography variant="h6" fontWeight={800}>₹{cartTotalAmount.toFixed(2)}</Typography>
              </Box>
              <TextField fullWidth placeholder="Your Name" value={customerName} onChange={e => setCustomerName(e.target.value)} sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: 3, bgcolor: '#f4f6fa' }, '& fieldset': { border: 'none' } }} />
              <TextField fullWidth placeholder="Table Number (Optional)" value={tableNumber} onChange={e => setTableNumber(e.target.value)} sx={{ mb: 3, '& .MuiOutlinedInput-root': { borderRadius: 3, bgcolor: '#f4f6fa' }, '& fieldset': { border: 'none' } }} />
              <Button fullWidth variant="contained" disabled={!customerName.trim() || isSubmitting} onClick={submitOrder} sx={{ py: 2, borderRadius: 3, fontWeight: 800, fontSize: '1.05rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', boxShadow: '0 8px 24px rgba(102,126,234,0.4)', textTransform: 'none' }}>
                {isSubmitting ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'Send Order to Kitchen'}
              </Button>
            </>
          )}
        </Box>
      </Drawer>

      <Snackbar open={snack.open} autoHideDuration={2000} onClose={() => setSnack(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} sx={{ bottom: 90 }}>
        <Alert severity={snack.severity} variant="filled" sx={{ borderRadius: 3 }}>{snack.msg}</Alert>
      </Snackbar>
    </Box>
  );
};

// Item row — mobile-optimised
const ItemRow = ({ item, qty = 0, onAdd, onRemove }) => (
  <Box
    sx={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
      px: 2.5, py: 2,
      transition: 'background 0.15s',
      '&:hover': { bgcolor: 'rgba(102,126,234,0.03)' },
    }}
  >
    <Box sx={{ flex: 1, mr: 2, minWidth: 0 }}>
      {/* Row: image (if any) + text */}
      <Box sx={{ display: 'flex', gap: item.image_url ? 1.5 : 0, alignItems: 'flex-start' }}>
        {item.image_url && (
          <Box
            component="img"
            src={item.image_url}
            alt={item.name}
            loading="lazy"
            sx={{ width: 60, height: 60, borderRadius: 2, objectFit: 'cover', flexShrink: 0 }}
          />
        )}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="body1" fontWeight={700} sx={{ fontSize: '0.93rem', lineHeight: 1.3 }}>
            {item.name}
          </Typography>
          {item.description && (
            <Typography
              variant="body2" color="text.secondary"
              sx={{
                mt: 0.25, lineHeight: 1.4, fontSize: '0.8rem',
                display: '-webkit-box', WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical', overflow: 'hidden',
              }}
            >
              {item.description}
            </Typography>
          )}
          {item.tags && item.tags.length > 0 && (
            <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mt: 0.5 }}>
              {item.tags.map(tag => (
                <Chip key={tag.id} label={tag.name} size="small" sx={{ height: 18, fontSize: '0.6rem', fontWeight: 700, bgcolor: tag.color + '18', color: tag.color, border: 'none' }} />
              ))}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
      <Chip
        label={`₹${parseFloat(item.price).toFixed(2)}`}
        size="small"
        sx={{
          fontWeight: 700, fontSize: '0.78rem', flexShrink: 0,
          background: 'linear-gradient(135deg, #667eea15, #764ba218)',
          color: '#667eea', border: 'none',
        }}
      />
      {qty > 0 ? (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: '#f4f6fa', borderRadius: 2, p: 0.5 }}>
          <IconButton size="small" onClick={() => onRemove()} sx={{ p: 0.25 }}><RemoveIcon fontSize="small" /></IconButton>
          <Typography variant="body2" fontWeight={800}>{qty}</Typography>
          <IconButton size="small" onClick={() => onAdd()} sx={{ p: 0.25 }}><AddIcon fontSize="small" /></IconButton>
        </Box>
      ) : (
        <Button size="small" variant="outlined" onClick={() => onAdd()} sx={{ borderRadius: 2, textTransform: 'none', px: 2, py: 0.25, fontWeight: 700 }}>
          ADD
        </Button>
      )}
    </Box>
  </Box>
);

export default PublicMenu;