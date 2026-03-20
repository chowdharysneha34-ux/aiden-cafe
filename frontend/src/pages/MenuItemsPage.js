import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import {
  Box, Typography, Tabs, Tab, Divider, Chip, IconButton, InputBase,
  Tooltip, Paper, CircularProgress, Snackbar, Alert, Button, Autocomplete, TextField
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ImageIcon from '@mui/icons-material/Image';
import { API_BASE_URL } from '../utils/api';
import EmptyState from '../components/common/EmptyState';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ConfirmDialog from '../components/common/ConfirmDialog';

const MenuItemsPage = () => {
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [selectedCatIdx, setSelectedCatIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [snack, setSnack] = useState({ open: false, msg: '', severity: 'success' });
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const isOwnerOrAdmin = user?.role === 'OWNER' || user?.role === 'ADMIN';

  // Inline "add" form state (persistent at the bottom)
  const [addForm, setAddForm] = useState({ name: '', price: '' });
  const [addLoading, setAddLoading] = useState(false);
  const [addTags, setAddTags] = useState([]);
  const nameRef = useRef(null);

  // Inline edit state
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', price: '' });
  const [editTags, setEditTags] = useState([]);

  // Tags state
  const [allTags, setAllTags] = useState([]);

  // Image upload state
  const [addImageUrl, setAddImageUrl] = useState('');
  const [editImageUrl, setEditImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const addImageRef = useRef(null);
  const editImageRef = useRef(null);

  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    setUploading(true);
    try {
      const res = await api.post('/api/upload/image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return res.data.image_url;
    } catch (err) {
      notify(err.response?.data?.message || 'Image upload failed', 'error');
      return null;
    } finally {
      setUploading(false);
    }
  };

  const fetchCategories = useCallback(async () => {
    try {
      const res = await api.get('/api/categories');
      setCategories(res.data);
      setSelectedCatIdx(idx => Math.min(idx, Math.max(0, res.data.length - 1)));
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchCategories(); }, [fetchCategories]);

  // Fetch all tags for the tenant
  useEffect(() => {
    const fetchTags = async () => {
      try {
        const res = await api.get('/api/tags');
        setAllTags(res.data);
      } catch (err) { console.error('Failed to fetch tags:', err); }
    };
    fetchTags();
  }, []);

  const currentCategory = categories[selectedCatIdx];

  // Flatten items: sectioned + unsectioned
  const allItems = [];
  currentCategory?.Sections?.forEach(sec => {
    (sec.MenuItems || []).forEach(item => allItems.push({ ...item, sectionName: sec.name }));
  });
  (currentCategory?.MenuItems || []).forEach(item => allItems.push({ ...item, sectionName: null }));

  const notify = (msg, severity = 'success') => setSnack({ open: true, msg, severity });

  // ─── Add Item ────────────────────────────────────────────
  const handleAddSubmit = async (addAnother = false) => {
    if (!addForm.name.trim()) { notify('Item name cannot be empty', 'error'); return; }
    if (!addForm.price || parseFloat(addForm.price) <= 0) { notify('Price must be greater than 0', 'error'); return; }
    setAddLoading(true);
    try {
      await api.post('/api/menu-items', {
        category_id: currentCategory.id,
        section_id: currentCategory.Sections?.[0]?.id || null,
        name: addForm.name.trim(),
        price: parseFloat(addForm.price),
        display_order: allItems.length,
        is_available: true,
        tag_ids: addTags.map(t => t.id),
        image_url: addImageUrl || undefined,
      });
      setAddForm({ name: '', price: '' });
      setAddTags([]);
      setAddImageUrl('');
      await fetchCategories();
      if (addAnother) {
        setTimeout(() => nameRef.current?.focus(), 50);
        notify('Added! Ready for next item.');
      } else {
        notify('Item added.');
      }
    } catch (err) {
      notify(err.response?.data?.errors?.[0]?.message || err.response?.data?.message || 'Failed to add item', 'error');
    } finally { setAddLoading(false); }
  };

  // ─── Duplicate Item ───────────────────────────────────────
  const handleDuplicate = async (item) => {
    try {
      await api.post('/api/menu-items', {
        category_id: currentCategory.id,
        section_id: item.section_id || null,
        name: `${item.name} (copy)`,
        price: parseFloat(item.price),
        description: item.description,
        display_order: allItems.length,
        is_available: true,
      });
      await fetchCategories();
      notify('Item duplicated.');
    } catch (err) { notify('Duplicate failed', 'error'); }
  };

  // ─── Inline Edit ──────────────────────────────────────────
  const startEdit = (item) => {
    setEditId(item.id);
    setEditForm({ name: item.name, price: String(item.price) });
    setEditTags(item.Tags || []);
    setEditImageUrl(item.image_url || '');
  };

  const cancelEdit = () => setEditId(null);

  const saveEdit = async (item) => {
    if (!editForm.name.trim()) { notify('Item name cannot be empty', 'error'); return; }
    if (!editForm.price || parseFloat(editForm.price) <= 0) { notify('Price must be greater than 0', 'error'); return; }
    try {
      await api.put(`/api/menu-items/${item.id}`, {
        name: editForm.name.trim(),
        price: parseFloat(editForm.price),
        tag_ids: editTags.map(t => t.id),
        image_url: editImageUrl || null,
      });
      setEditId(null);
      await fetchCategories();
      notify('Saved.');
    } catch (err) { notify('Save failed', 'error'); }
  };

  // ─── Delete ───────────────────────────────────────────────
  const handleDelete = async () => {
    try {
      await api.delete(`/api/menu-items/${deleteId}`);
      setConfirmOpen(false);
      await fetchCategories();
      notify('Item removed.');
    } catch (err) { notify('Delete failed', 'error'); }
  };

  if (loading) return <LoadingSpinner fullPage />;

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight="800" sx={{ letterSpacing: -0.5 }}>Menu Items</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {allItems.length} item{allItems.length !== 1 ? 's' : ''} · inline edit enabled
        </Typography>
      </Box>

      {categories.length === 0 ? (
        <EmptyState icon={RestaurantIcon} title="No categories yet" subtitle="Create a category first to add menu items." />
      ) : (
        <>
          {/* Live Preview CTA Prompt */}
          {allItems.length >= 3 && (
            <Alert 
              severity="success" 
              icon={<RestaurantIcon />}
              action={
                <Button 
                  color="inherit" 
                  size="small" 
                  variant="contained" 
                  href={`/menu/${user?.tenant?.slug}`} 
                  target="_blank"
                  endIcon={<OpenInNewIcon fontSize="small" />}
                  sx={{ 
                    bgcolor: '#166534', color: 'white', '&:hover': { bgcolor: '#14532d' },
                    borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 2 
                  }}
                >
                  See your menu live
                </Button>
              }
              sx={{ 
                mb: 3, borderRadius: 3, alignItems: 'center',
                bgcolor: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0' 
              }}
            >
              <Typography variant="subtitle2" fontWeight={800} mb={0.25}>Awesome progress!</Typography>
              <Typography variant="body2">You've added {allItems.length} items. Your menu is starting to look great.</Typography>
            </Alert>
          )}

          {/* Category Tabs */}
          <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', mb: 3, overflow: 'hidden' }}>
            <Tabs
              value={selectedCatIdx}
              onChange={(_, v) => setSelectedCatIdx(v)}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{
                '& .MuiTab-root': { fontSize: '0.82rem', fontWeight: 600, textTransform: 'none', px: 2.5, py: 1.75 },
                '& .MuiTabs-indicator': { bgcolor: '#667eea', height: 3, borderRadius: '3px 3px 0 0' },
                '& .Mui-selected': { color: '#667eea !important' },
              }}
            >
              {categories.map((cat, i) => {
                const count = (cat.Sections?.reduce((a, s) => a + (s.MenuItems?.length || 0), 0) || 0) + (cat.MenuItems?.length || 0);
                return <Tab key={cat.id} label={`${cat.name} (${count})`} disableRipple />;
              })}
            </Tabs>
          </Paper>

          {/* Items List */}
          <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden', mb: 2 }}>
            {allItems.length === 0 ? (
              <Box sx={{ py: 6, textAlign: 'center', color: 'text.disabled' }}>
                <RestaurantIcon sx={{ fontSize: 40, mb: 1, opacity: 0.3 }} />
                <Typography variant="body2">No items yet — add your first below</Typography>
              </Box>
            ) : (
              allItems.map((item, i) => (
                <React.Fragment key={item.id}>
                  {editId === item.id ? (
                    /* ── Inline Edit Row ── */
                    <Box sx={{ px: 2, py: 1.5, bgcolor: 'rgba(102,126,234,0.04)' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        {/* Edit image thumbnail */}
                        <Tooltip title="Change image">
                          <Box
                            onClick={() => editImageRef.current?.click()}
                            sx={{
                              width: 40, height: 40, borderRadius: 1.5, flexShrink: 0, cursor: 'pointer',
                              border: '1px dashed', borderColor: '#667eea50',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              overflow: 'hidden', bgcolor: editImageUrl ? 'transparent' : '#667eea08',
                            }}
                          >
                            {editImageUrl ? (
                              <Box component="img" src={editImageUrl.startsWith('/') ? `${API_BASE_URL}${editImageUrl}` : editImageUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                              <ImageIcon sx={{ fontSize: 18, color: '#667eea50' }} />
                            )}
                          </Box>
                        </Tooltip>
                        <input ref={editImageRef} type="file" accept="image/*" hidden onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) { const url = await uploadImage(file); if (url) setEditImageUrl(url); }
                        }} />
                        <InputBase
                          autoFocus
                          value={editForm.name}
                          onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))}
                          onKeyDown={e => { if (e.key === 'Enter') saveEdit(item); if (e.key === 'Escape') cancelEdit(); }}
                          sx={{ flex: 1, fontWeight: 700, fontSize: '0.93rem', border: '1px solid #667eea50', borderRadius: 1.5, px: 1.5, py: 0.5 }}
                        />
                        <InputBase
                          value={editForm.price}
                          onChange={e => setEditForm(f => ({ ...f, price: e.target.value }))}
                          onKeyDown={e => { if (e.key === 'Enter') saveEdit(item); if (e.key === 'Escape') cancelEdit(); }}
                          type="number"
                          placeholder="Price"
                          sx={{ width: 90, fontWeight: 700, fontSize: '0.88rem', border: '1px solid #667eea50', borderRadius: 1.5, px: 1.5, py: 0.5 }}
                        />
                        <Tooltip title="Save (Enter)">
                          <IconButton size="small" onClick={() => saveEdit(item)} sx={{ color: 'success.main' }}>
                            <CheckIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Cancel (Esc)">
                          <IconButton size="small" onClick={cancelEdit} sx={{ color: 'text.disabled' }}>
                            <CloseIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                      {allTags.length > 0 && (
                        <Autocomplete
                          multiple
                          size="small"
                          options={allTags}
                          getOptionLabel={(o) => o.name}
                          value={editTags}
                          onChange={(_, v) => setEditTags(v)}
                          isOptionEqualToValue={(o, v) => o.id === v.id}
                          renderTags={(value, getTagProps) =>
                            value.map((option, index) => (
                              <Chip {...getTagProps({ index })} key={option.id} label={option.name} size="small" sx={{ bgcolor: option.color + '20', color: option.color, fontWeight: 600, fontSize: '0.7rem' }} />
                            ))
                          }
                          renderInput={(params) => <TextField {...params} placeholder="Tags" variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 1.5, fontSize: '0.85rem' } }} />}
                          sx={{ mt: 0.5 }}
                        />
                      )}
                    </Box>
                  ) : (
                    /* ── Display Row ── */
                    <Box
                      sx={{
                        display: 'flex', alignItems: 'center', px: 2.5, py: 1.75, gap: 1,
                        transition: 'background 0.15s',
                        '&:hover': { bgcolor: 'rgba(102,126,234,0.03)', '& .item-actions': { opacity: 1 } },
                      }}
                    >
                      {/* Item thumbnail */}
                      {item.image_url && (
                        <Box
                          component="img"
                          src={item.image_url.startsWith('/') ? `${API_BASE_URL}${item.image_url}` : item.image_url}
                          alt={item.name}
                          sx={{ width: 42, height: 42, borderRadius: 2, objectFit: 'cover', flexShrink: 0 }}
                        />
                      )}
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body1" fontWeight={700} sx={{ fontSize: '0.93rem' }}>{item.name}</Typography>
                        {item.sectionName && (
                          <Typography variant="caption" color="text.disabled">{item.sectionName}</Typography>
                        )}
                        {item.Tags && item.Tags.length > 0 && (
                          <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mt: 0.5 }}>
                            {item.Tags.map(tag => (
                              <Chip key={tag.id} label={tag.name} size="small" sx={{ height: 20, fontSize: '0.65rem', fontWeight: 700, bgcolor: tag.color + '18', color: tag.color, border: 'none' }} />
                            ))}
                          </Box>
                        )}
                      </Box>
                      <Chip
                        label={`₹${parseFloat(item.price).toFixed(2)}`}
                        size="small"
                        sx={{ fontWeight: 700, fontSize: '0.78rem', bgcolor: '#667eea12', color: '#667eea', border: 'none', mr: 1 }}
                      />
                      {isOwnerOrAdmin && (
                        <Box className="item-actions" sx={{ display: 'flex', gap: 0.5, opacity: 0, transition: 'opacity 0.15s' }}>
                          <Tooltip title="Edit inline">
                            <IconButton size="small" onClick={() => startEdit(item)} sx={{ '&:hover': { color: '#667eea' } }}>
                              <EditIcon sx={{ fontSize: 16 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Duplicate">
                            <IconButton size="small" onClick={() => handleDuplicate(item)} sx={{ '&:hover': { color: '#764ba2' } }}>
                              <ContentCopyIcon sx={{ fontSize: 16 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Remove">
                            <IconButton size="small" onClick={() => { setDeleteId(item.id); setConfirmOpen(true); }} sx={{ '&:hover': { color: 'error.main' } }}>
                              <DeleteIcon sx={{ fontSize: 16 }} />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      )}
                    </Box>
                  )}
                  {i < allItems.length - 1 && <Divider sx={{ opacity: 0.5 }} />}
                </React.Fragment>
              ))
            )}

            {/* ── Inline Add Row ── */}
            {isOwnerOrAdmin && (
              <>
                <Divider />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 1.5, bgcolor: (t) => t.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : '#fafbff' }}>
                  {/* Add image button */}
                  <Tooltip title={addImageUrl ? 'Change image' : 'Add image'}>
                    <Box
                      onClick={() => addImageRef.current?.click()}
                      sx={{
                        width: 36, height: 36, borderRadius: 1.5, flexShrink: 0, cursor: 'pointer',
                        border: '1px dashed', borderColor: '#667eea50',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        overflow: 'hidden', bgcolor: addImageUrl ? 'transparent' : '#667eea08',
                      }}
                    >
                      {uploading ? (
                        <CircularProgress size={16} sx={{ color: '#667eea' }} />
                      ) : addImageUrl ? (
                        <Box component="img" src={addImageUrl.startsWith('/') ? `${API_BASE_URL}${addImageUrl}` : addImageUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <ImageIcon sx={{ fontSize: 16, color: '#667eea50' }} />
                      )}
                    </Box>
                  </Tooltip>
                  <input ref={addImageRef} type="file" accept="image/*" hidden onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) { const url = await uploadImage(file); if (url) setAddImageUrl(url); }
                  }} />
                  <AddIcon sx={{ color: '#667eea', fontSize: 20, flexShrink: 0 }} />
                  <InputBase
                    inputRef={nameRef}
                    placeholder="Item name"
                    value={addForm.name}
                    onChange={e => setAddForm(f => ({ ...f, name: e.target.value }))}
                    onKeyDown={e => { if (e.key === 'Enter') handleAddSubmit(false); }}
                    sx={{ flex: 1, fontWeight: 600, fontSize: '0.9rem', '& input': { py: 0.75 } }}
                  />
                  <InputBase
                    placeholder="Price"
                    type="number"
                    value={addForm.price}
                    onChange={e => setAddForm(f => ({ ...f, price: e.target.value }))}
                    onKeyDown={e => { if (e.key === 'Enter') handleAddSubmit(false); }}
                    sx={{ width: 90, fontSize: '0.88rem', '& input': { py: 0.75 } }}
                  />
                  {allTags.length > 0 && (
                    <Autocomplete
                      multiple
                      size="small"
                      options={allTags}
                      getOptionLabel={(o) => o.name}
                      value={addTags}
                      onChange={(_, v) => setAddTags(v)}
                      isOptionEqualToValue={(o, v) => o.id === v.id}
                      renderTags={(value, getTagProps) =>
                        value.map((option, index) => (
                          <Chip {...getTagProps({ index })} key={option.id} label={option.name} size="small" sx={{ bgcolor: option.color + '20', color: option.color, fontWeight: 600, fontSize: '0.68rem' }} />
                        ))
                      }
                      renderInput={(params) => <TextField {...params} placeholder="Tags" variant="standard" sx={{ minWidth: 100, '& .MuiInput-root': { fontSize: '0.8rem' } }} />}
                      sx={{ flex: 1, minWidth: 100 }}
                    />
                  )}
                  {addLoading ? (
                    <CircularProgress size={20} sx={{ color: '#667eea' }} />
                  ) : (
                    <>
                      <Tooltip title="Add item (Enter)">
                        <span>
                          <IconButton
                            size="small"
                            disabled={!addForm.name.trim() || !addForm.price}
                            onClick={() => handleAddSubmit(false)}
                            sx={{ color: '#667eea', '&:disabled': { opacity: 0.3 } }}
                          >
                            <CheckIcon fontSize="small" />
                          </IconButton>
                        </span>
                      </Tooltip>
                      <Tooltip title="Add &amp; continue">
                        <span>
                          <Button
                            size="small"
                            disabled={!addForm.name.trim() || !addForm.price}
                            onClick={() => handleAddSubmit(true)}
                            sx={{ fontSize: '0.72rem', color: '#764ba2', textTransform: 'none', minWidth: 'auto', px: 1, '&:disabled': { opacity: 0.3 } }}
                          >
                            + another
                          </Button>
                        </span>
                      </Tooltip>
                    </>
                  )}
                </Box>
              </>
            )}
          </Paper>

          {isOwnerOrAdmin && (
            <Typography variant="caption" color="text.disabled">
              Tip: Click any item to edit inline · Hover to see actions · Press Enter to add · "+ another" to keep adding
            </Typography>
          )}
        </>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Remove Menu Item"
        message="This item will be hidden from the menu. Continue?"
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />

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

export default MenuItemsPage;
