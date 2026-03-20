import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Box, Typography, Button, Card, CardContent, CardActions, Grid, IconButton, Divider, Chip, Avatar, Snackbar, Alert } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FolderIcon from '@mui/icons-material/Folder';
import ViewListIcon from '@mui/icons-material/ViewList';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import FormDialog from '../components/common/FormDialog';
import ConfirmDialog from '../components/common/ConfirmDialog';

const categoryColors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe', '#43e97b', '#fa709a', '#fee140'];

const CategoriesPage = () => {
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [formValues, setFormValues] = useState({ name: '' });
  const [snack, setSnack] = useState({ open: false, msg: '', severity: 'success' });
  
  const notify = (msg, severity = 'success') => setSnack({ open: true, msg, severity });

  const isOwnerOrAdmin = user?.role === 'OWNER' || user?.role === 'ADMIN';

  const fetchCategories = useCallback(async () => {
    try {
      const res = await api.get('/api/categories');
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCategories(); }, [fetchCategories]);

  const handleFormChange = (e) => setFormValues({ ...formValues, [e.target.name]: e.target.value });

  const handleAdd = () => {
    setEditItem(null);
    setFormValues({ name: '' });
    setFormOpen(true);
  };

  const handleEdit = (cat) => {
    setEditItem(cat);
    setFormValues({ name: cat.name });
    setFormOpen(true);
  };

  const handleSubmit = async () => {
    if (!formValues.name.trim()) {
      notify('Category name cannot be empty', 'error');
      return;
    }
    try {
      if (editItem) {
        await api.put(`/api/categories/${editItem.id}`, { name: formValues.name.trim() });
      } else {
        await api.post('/api/categories', { name: formValues.name.trim(), display_order: categories.length });
      }
      setFormOpen(false);
      fetchCategories();
      notify(editItem ? 'Category updated' : 'Category created');
    } catch (err) {
      notify(err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Failed to save category', 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/api/categories/${deleteId}`);
      setConfirmOpen(false);
      fetchCategories();
      notify('Category deleted');
    } catch (err) {
      notify('Delete failed', 'error');
    }
  };

  if (loading) return <LoadingSpinner fullPage />;

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4,
        flexWrap: 'wrap', gap: 2
      }}>
        <Box>
          <Typography variant="h4" fontWeight="800" sx={{ letterSpacing: -0.5 }}>Categories</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Organize your menu into logical groups
          </Typography>
        </Box>
        {isOwnerOrAdmin && (
          <Button 
            variant="contained" startIcon={<AddIcon />} onClick={handleAdd}
            sx={{ 
              borderRadius: 2.5, px: 3, py: 1.25, fontWeight: 600,
              background: 'linear-gradient(135deg, #667eea, #764ba2)', 
              boxShadow: '0 4px 12px rgba(102,126,234,0.3)',
              '&:hover': { 
                background: 'linear-gradient(135deg, #5a6fd6, #6a4298)',
                boxShadow: '0 6px 16px rgba(102,126,234,0.4)',
              } 
            }}
          >
            New Category
          </Button>
        )}
      </Box>

      {categories.length === 0 ? (
        <EmptyState icon={FolderIcon} title="No categories yet" subtitle="Create your first category to start building your menu."
          action={isOwnerOrAdmin && <Button variant="contained" startIcon={<AddIcon />} onClick={handleAdd} sx={{ borderRadius: 2.5, background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>Create Category</Button>} />
      ) : (
        <Grid container spacing={3}>
          {categories.map((cat, index) => {
            const color = categoryColors[index % categoryColors.length];
            const itemCount = (cat.Sections?.reduce((acc, s) => acc + (s.MenuItems?.length || 0), 0) || 0) + (cat.MenuItems?.length || 0);
            const sectionCount = cat.Sections?.length || 0;
            return (
              <Grid item xs={12} sm={6} md={4} key={cat.id}>
                <Card 
                  elevation={0} 
                  sx={{ 
                    borderRadius: 4, overflow: 'hidden',
                    border: '1px solid', borderColor: 'divider',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': { 
                      transform: 'translateY(-4px)', 
                      boxShadow: `0 12px 24px ${color}18`,
                      borderColor: `${color}40`,
                    } 
                  }}
                >
                  {/* Color accent bar */}
                  <Box sx={{ height: 4, background: `linear-gradient(90deg, ${color}, ${color}80)` }} />
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Avatar sx={{ bgcolor: `${color}15`, width: 48, height: 48 }}>
                        <FolderIcon sx={{ color, fontSize: 24 }} />
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" fontWeight="700" sx={{ lineHeight: 1.2 }}>{cat.name}</Typography>
                        <Typography variant="caption" color="text.disabled">Order #{cat.display_order + 1}</Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip 
                        icon={<ViewListIcon sx={{ fontSize: '14px !important' }} />}
                        label={`${sectionCount} sections`} 
                        size="small" variant="outlined" 
                        sx={{ borderRadius: 2, fontSize: '0.72rem' }} 
                      />
                      <Chip 
                        icon={<RestaurantIcon sx={{ fontSize: '14px !important' }} />}
                        label={`${itemCount} items`} 
                        size="small" variant="outlined" 
                        sx={{ borderRadius: 2, fontSize: '0.72rem' }} 
                      />
                    </Box>
                  </CardContent>
                  {isOwnerOrAdmin && (
                    <>
                      <Divider />
                      <CardActions sx={{ justifyContent: 'flex-end', px: 2, py: 1 }}>
                        <IconButton size="small" onClick={() => handleEdit(cat)} sx={{ '&:hover': { color: 'primary.main' } }}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" onClick={() => { setDeleteId(cat.id); setConfirmOpen(true); }} sx={{ '&:hover': { color: 'error.main' } }}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </CardActions>
                    </>
                  )}
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}

      <FormDialog open={formOpen} title={editItem ? 'Edit Category' : 'New Category'}
        fields={[{ name: 'name', label: 'Category Name' }]}
        values={formValues} onChange={handleFormChange} onSubmit={handleSubmit} onCancel={() => setFormOpen(false)} />

      <ConfirmDialog open={confirmOpen} title="Delete Category"
        message="This will hide the category and all its contents. Are you sure?"
        onConfirm={handleDelete} onCancel={() => setConfirmOpen(false)} />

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

export default CategoriesPage;
