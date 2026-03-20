import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, Card, CardContent, Grid, IconButton 
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import api from '../utils/api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import ConfirmDialog from '../components/common/ConfirmDialog';
import FormDialog from '../components/common/FormDialog';

const SuppliersPage = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Dialog States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [currentSupplier, setCurrentSupplier] = useState(null);

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const { data } = await api.get('/api/suppliers');
      setSuppliers(data);
    } catch (err) {
      setError('Failed to fetch suppliers');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenForm = (supplier = null) => {
    setCurrentSupplier(supplier);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setCurrentSupplier(null);
    setIsFormOpen(false);
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (currentSupplier) {
        await api.put(`/api/suppliers/${currentSupplier.id}`, formData);
      } else {
        await api.post('/api/suppliers', formData);
      }
      fetchSuppliers();
      handleCloseForm();
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to save supplier');
    }
  };

  const handleOpenDelete = (supplier) => {
    setCurrentSupplier(supplier);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await api.delete(`/api/suppliers/${currentSupplier.id}`);
      fetchSuppliers();
      setIsDeleteOpen(false);
      setCurrentSupplier(null);
    } catch (err) {
      console.error('Failed to delete supplier', err);
    }
  };

  const formFields = [
    { name: 'name', label: 'Supplier Name', type: 'text', required: true },
    { name: 'contact_name', label: 'Contact Person', type: 'text' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'phone', label: 'Phone', type: 'text' }
  ];

  if (loading) return <LoadingSpinner />;
  if (error) return <Box p={3}><Typography color="error">{error}</Typography></Box>;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} gutterBottom>Suppliers</Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your vendors and ingredients providers
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={() => handleOpenForm()}
          sx={{ borderRadius: 2, px: 3, py: 1 }}
        >
          Add Supplier
        </Button>
      </Box>

      {suppliers.length === 0 ? (
        <EmptyState 
          title="No suppliers found" 
          message="Start adding suppliers to manage your inventory sources."
          actionText="Add Supplier"
          onAction={() => handleOpenForm()}
          icon={<LocalShippingIcon sx={{ fontSize: 60 }} />}
        />
      ) : (
        <Grid container spacing={3}>
          {suppliers.map(supplier => (
            <Grid item xs={12} md={6} lg={4} key={supplier.id}>
              <Card sx={{ 
                borderRadius: 4, 
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 24px rgba(102,126,234,0.15)' }
              }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ 
                        p: 1.5, borderRadius: 3, 
                        background: 'linear-gradient(135deg, rgba(102,126,234,0.1) 0%, rgba(118,75,162,0.1) 100%)',
                        color: 'primary.main', display: 'flex'
                      }}>
                        <LocalShippingIcon />
                      </Box>
                      <Typography variant="h6" fontWeight={700}>{supplier.name}</Typography>
                    </Box>
                    <Box>
                      <IconButton size="small" onClick={() => handleOpenForm(supplier)} color="primary">
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" onClick={() => handleOpenDelete(supplier)} color="error">
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>
                  
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" color="text.secondary">Contact: {supplier.contact_name || 'N/A'}</Typography>
                    <Typography variant="body2" color="text.secondary">Email: {supplier.email || 'N/A'}</Typography>
                    <Typography variant="body2" color="text.secondary">Phone: {supplier.phone || 'N/A'}</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <FormDialog
        open={isFormOpen}
        title={currentSupplier ? 'Edit Supplier' : 'Add Supplier'}
        fields={formFields}
        initialData={currentSupplier || {}}
        onSubmit={handleFormSubmit}
        onClose={handleCloseForm}
        submitText={currentSupplier ? 'Save Changes' : 'Add Supplier'}
      />

      <ConfirmDialog
        open={isDeleteOpen}
        title="Delete Supplier"
        message={`Are you sure you want to delete "${currentSupplier?.name}"? This will not delete associated inventory items, but will remove the supplier link.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setIsDeleteOpen(false)}
      />
    </Box>
  );
};

export default SuppliersPage;
