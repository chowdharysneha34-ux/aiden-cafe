import React from 'react';
import { Chip } from '@mui/material';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PersonIcon from '@mui/icons-material/Person';
import SecurityIcon from '@mui/icons-material/Security';

const roleConfig = {
  OWNER: { label: 'Owner', color: 'primary', icon: <SecurityIcon sx={{ fontSize: 16 }} /> },
  ADMIN: { label: 'Admin', color: 'secondary', icon: <AdminPanelSettingsIcon sx={{ fontSize: 16 }} /> },
  STAFF: { label: 'Staff', color: 'default', icon: <PersonIcon sx={{ fontSize: 16 }} /> },
};

const StatusChip = ({ role, size = 'small' }) => {
  const config = roleConfig[role] || roleConfig.STAFF;
  return (
    <Chip
      icon={config.icon}
      label={config.label}
      color={config.color}
      size={size}
      variant="outlined"
    />
  );
};

export default StatusChip;
