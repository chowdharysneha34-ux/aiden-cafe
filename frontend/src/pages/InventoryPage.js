import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, Card, CardContent, Grid, IconButton, Chip 
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import InventoryIcon from '@mui/icons-material/Inventory';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import api from '../utils/api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import ConfirmDialog from '../components/common/ConfirmDialog';
import FormDialog from '../components/common/FormDialog';

const InventoryPage = () => {
  const [items, setItems] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Dialog States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isAdjustOpen, setIsAdjustOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [itemsRes, suppliersRes] = await Promise.all([
        api.get('/api/inventory-items'),
        api.get('/api/suppliers')
      ]);
      setItems(itemsRes.data);
      setSuppliers(suppliersRes.data);
    } catch (err) {
      setError('Failed to fetch inventory data');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenForm = (item = null) => {
    setCurrentItem(item);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setCurrentItem(null);
    setIsFormOpen(false);
  };

  const handleFormSubmit = async (formData) => {
    try {
      // transform numerical fields
      formData.current_stock = parseFloat(formData.current_stock || 0);
      formData.low_stock_threshold = parseFloat(formData.low_stock_threshold || 5);
      formData.cost_per_unit = parseFloat(formData.cost_per_unit || 0);

      if (currentItem) {
        await api.put(`/api/inventory-items/${currentItem.id}`, formData);
      } else {
        await api.post('/api/inventory-items', formData);
      }
      fetchData();
      handleCloseForm();
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to save inventory item');
    }
  };

  const handleOpenDelete = (item) => {
    setCurrentItem(item);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await api.delete(`/api/inventory-items/${currentItem.id}`);
      fetchData();
      setIsDeleteOpen(false);
      setCurrentItem(null);
    } catch (err) {
      console.error('Failed to delete item', err);
    }
  };

  const handleOpenAdjust = (item) => {
    setCurrentItem(item);
    setIsAdjustOpen(true);
  };

  const handleAdjustSubmit = async (formData) => {
    try {
      formData.change_amount = parseFloat(formData.change_amount);
      await api.post(`/api/inventory-items/${currentItem.id}/adjust`, formData);
      fetchData();
      setIsAdjustOpen(false);
      setCurrentItem(null);
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to adjust stock');
    }
  };

  const formFields = [
    { name: 'name', label: 'Item Name', type: 'text', required: true },
    { name: 'sku', label: 'SKU Code', type: 'text' },
    { name: 'unit', label: 'Unit (e.g., kg, L, pcs)', type: 'text', required: true },
    { name: 'supplier_id', label: 'Supplier', type: 'select', 
      options: [{ value: '', label: 'None' }, ...suppliers.map(s => ({ value: s.id, label: s.name }))] 
    },
    { name: 'current_stock', label: 'Current Stock', type: 'number', disabled: !!currentItem }, // disabled on edit, must use adjust
    { name: 'low_stock_threshold', label: 'Low Stock Threshold', type: 'number', required: true },
    { name: 'cost_per_unit', label: 'Cost Per Unit ($)', type: 'number' }
  ];

  const adjustFields = [
    { name: 'change_amount', label: 'Quantity Change (+/-)', type: 'number', required: true },
    { name: 'reason', label: 'Reason', type: 'select', required: true, 
      options: [
        { value: 'delivery', label: 'Delivery / Restock' },
        { value: 'waste', label: 'Waste / Spoilage' },
        { value: 'correction', label: 'Inventory Correction' },
        { value: 'sale', label: 'Menu Sale Manual Deduction' }
      ]
    },
    { name: 'notes', label: 'Notes', type: 'textarea' }
  ];

  if (loading) return <LoadingSpinner />;
  if (error) return <Box p={3}><Typography color="error">{error}</Typography></Box>;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} gutterBottom>Inventory Items</Typography>
          <Typography variant="body1" color="text.secondary">
            Manage raw ingredients and stock levels
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={() => handleOpenForm()}
          sx={{ borderRadius: 2, px: 3, py: 1 }}
        >
          Add Item
        </Button>
      </Box>

      {items.length === 0 ? (
        <EmptyState 
          title="No inventory items" 
          message="Start adding items to track your stock."
          actionText="Add Item"
          onAction={() => handleOpenForm()}
          icon={<InventoryIcon sx={{ fontSize: 60 }} />}
        />
      ) : (
        <Grid container spacing={3}>
          {items.map(item => {
            const isLowStock = parseFloat(item.current_stock) <= parseFloat(item.low_stock_threshold);
            return (
              <Grid item xs={12} md={6} lg={4} key={item.id}>
                <Card sx={{ 
                  borderRadius: 4, 
                  borderTop: isLowStock ? '4px solid #ef4444' : '4px solid transparent',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 24px rgba(102,126,234,0.15)' }
                }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{ 
                          p: 1.5, borderRadius: 3, 
                          background: isLowStock ? 'rgba(239, 68, 68, 0.1)' : 'rgba(102, 126, 234, 0.1)',
                          color: isLowStock ? 'error.main' : 'primary.main', display: 'flex'
                        }}>
                          <InventoryIcon />
                        </Box>
                        <Box>
                          <Typography variant="h6" fontWeight={700}>{item.name}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {item.sku ? `SKU: ${item.sku}` : 'No SKU'}
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                        <IconButton size="small" onClick={() => handleOpenForm(item)} color="primary">
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" onClick={() => handleOpenDelete(item)} color="error">
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>
                    
                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box>
                        <Typography variant="body2" color="text.secondary">Current Stock</Typography>
                        <Typography variant="h5" fontWeight={800} color={isLowStock ? 'error.main' : 'text.primary'}>
                          {item.current_stock} <Typography component="span" variant="body1" color="text.secondary">{item.unit}</Typography>
                        </Typography>
                      </Box>
                      <Button 
                        size="small" 
                        variant="outlined" 
                        startIcon={<CompareArrowsIcon />}
                        onClick={() => handleOpenAdjust(item)}
                        sx={{ borderRadius: 2 }}
                      >
                        Adjust
                      </Button>
                    </Box>

                    {item.Supplier && (
                      <Chip 
                        label={`Supplier: ${item.Supplier.name}`} 
                        size="small" 
                        sx={{ mt: 2, bgcolor: 'grey.100' }} 
                      />
                    )}
                  </CardContent>
                </Card>
              </Grid>
            )
          })}
        </Grid>
      )}

      {/* CREATE/EDIT FORM */}
      <FormDialog
        open={isFormOpen}
        title={currentItem ? 'Edit Inventory Item' : 'Add Inventory Item'}
        fields={formFields}
        initialData={currentItem || {}}
        onSubmit={handleFormSubmit}
        onClose={handleCloseForm}
        submitText={currentItem ? 'Save Changes' : 'Add Item'}
      />

      {/* ADJUST STOCK FORM */}
      <FormDialog
        open={isAdjustOpen}
        title={`Adjust Stock: ${currentItem?.name}`}
        fields={adjustFields}
        initialData={{ change_amount: 0, reason: 'delivery', notes: '' }}
        onSubmit={handleAdjustSubmit}
        onClose={() => setIsAdjustOpen(false)}
        submitText="Save Adjustment"
      />

      {/* DELETE CONFIRMATION */}
      <ConfirmDialog
        open={isDeleteOpen}
        title="Delete Item"
        message={`Are you sure you want to delete "${currentItem?.name}"?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setIsDeleteOpen(false)}
      />
    </Box>
  );
};

export default InventoryPage;
