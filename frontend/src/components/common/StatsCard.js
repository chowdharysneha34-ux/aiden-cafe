import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const StatsCard = ({ title, value, icon: Icon, color = '#667eea', subtitle, trend }) => {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 4,
        border: '1px solid',
        borderColor: 'divider',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'visible',
        position: 'relative',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 12px 24px ${color}18`,
          borderColor: `${color}40`,
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: 0.5 }}>
            {title}
          </Typography>
          {Icon && (
            <Box
              sx={{
                p: 1.25,
                borderRadius: 2.5,
                background: `linear-gradient(135deg, ${color}18, ${color}08)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon sx={{ color, fontSize: 22 }} />
            </Box>
          )}
        </Box>
        <Typography variant="h3" fontWeight="800" color="text.primary" sx={{ lineHeight: 1, mb: 0.5, letterSpacing: -1 }}>
          {value}
        </Typography>
        {subtitle && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
            {trend && <TrendingUpIcon sx={{ fontSize: 14, color: '#22c55e' }} />}
            <Typography variant="caption" color="text.disabled" sx={{ fontSize: '0.72rem' }}>
              {subtitle}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default StatsCard;
