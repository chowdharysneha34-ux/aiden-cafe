import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  IconButton,
  MenuItem,
  Select,
  FormControl,
  InputLabel
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const FormDialog = ({ 
  open, title, fields, 
  values, onChange, onCancel, onClose, 
  initialData, onSubmit, 
  submitText = 'Save' 
}) => {
  // Internal state for uncontrolled mode
  const [localValues, setLocalValues] = useState({});

  useEffect(() => {
    if (open && initialData) {
      setLocalValues(initialData);
    } else if (!open) {
      setLocalValues({});
    }
  }, [initialData, open]);

  const handleChange = (e) => {
    if (onChange) {
      onChange(e);
    } else {
      setLocalValues({ ...localValues, [e.target.name]: e.target.value });
    }
  };

  const handleFormSubmit = () => {
    if (onSubmit) {
      // If we are using internal state, pass it back to the submit handler
      if (!values && initialData) {
        onSubmit(localValues);
      } else {
        onSubmit();
      }
    }
  };

  const handleClose = onCancel || onClose;
  const currentValues = values || localValues || {};
  const isSubmitDisabled = fields.length > 0 && fields[0].required && !currentValues[fields[0].name];

  return (
    <Dialog 
      open={open} onClose={handleClose} fullWidth maxWidth="sm"
      PaperProps={{ sx: { borderRadius: 4, overflow: 'hidden' } }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1 }}>
        <Typography variant="h6" fontWeight={700}>{title}</Typography>
        <IconButton onClick={handleClose} size="small" sx={{ color: 'text.disabled' }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      
      <DialogContent sx={{ pt: '12px !important' }}>
        {fields.map((field) => {
          if (field.type === 'select') {
            return (
              <FormControl fullWidth sx={{ mt: 2 }} key={field.name} required={field.required}>
                <InputLabel>{field.label}</InputLabel>
                <Select
                  name={field.name}
                  value={currentValues[field.name] || ''}
                  label={field.label}
                  onChange={handleChange}
                  sx={{ borderRadius: 2.5 }}
                  disabled={field.disabled}
                >
                  {field.options?.map(opt => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            );
          }

          return (
            <TextField
              key={field.name}
              margin="dense"
              name={field.name}
              label={field.label}
              type={field.type || 'text'}
              fullWidth
              required={field.required}
              variant="outlined"
              multiline={field.type === 'textarea'}
              rows={field.type === 'textarea' ? 3 : 1}
              inputProps={field.inputProps}
              disabled={field.disabled}
              value={currentValues[field.name] || ''}
              onChange={handleChange}
              sx={{ 
                mt: 2,
                '& .MuiOutlinedInput-root': { borderRadius: 2.5 },
              }}
            />
          );
        })}
      </DialogContent>
      
      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button onClick={handleClose} sx={{ borderRadius: 2, px: 3 }}>Cancel</Button>
        <Button 
          onClick={handleFormSubmit} 
          variant="contained" 
          disabled={isSubmitDisabled}
          sx={{ 
            borderRadius: 2, px: 3,
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            '&:hover': { background: 'linear-gradient(135deg, #5a6fd6, #6a4298)' },
          }}
        >
          {submitText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FormDialog;
