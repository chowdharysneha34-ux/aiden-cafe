import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Box, Typography, Button, Snackbar, Alert, Tooltip, IconButton, Paper
} from '@mui/material';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import DownloadIcon from '@mui/icons-material/Download';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import PrintIcon from '@mui/icons-material/Print';
import QRCode from 'qrcode';

const QRPanel = () => {
  const { user } = useAuth();
  const canvasRef = useRef(null);
  const [snack, setSnack] = useState({ open: false, msg: '' });
  const [hasActioned, setHasActioned] = useState(false);
  const slug = user?.tenant?.slug;
  const fullUrl = slug ? `${window.location.origin}/menu/${slug}` : '';
  const tenantName = user?.tenant?.name || 'Your Restaurant';

  useEffect(() => {
    if (canvasRef.current && fullUrl) {
      QRCode.toCanvas(canvasRef.current, fullUrl, {
        width: 200,
        margin: 2,
        color: { dark: '#1a1a2e', light: '#ffffff' },
        errorCorrectionLevel: 'M',
      });
    }
  }, [fullUrl]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    
    // Create a composite canvas for a beautifully branded downloaded image
    const qrCanvas = canvasRef.current;
    const padding = 40;
    const headerHeight = 80;
    const footerHeight = 60;
    
    const dCanvas = document.createElement('canvas');
    dCanvas.width = qrCanvas.width + (padding * 2);
    dCanvas.height = qrCanvas.height + headerHeight + footerHeight + (padding * 2);
    const ctx = dCanvas.getContext('2d');
    
    // White Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, dCanvas.width, dCanvas.height);
    
    // Title Segment
    ctx.fillStyle = '#1a1a2e';
    ctx.font = 'bold ' + (tenantName.length > 15 ? '24px' : '30px') + ' sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(tenantName, dCanvas.width / 2, padding);
    
    // Subtitle
    ctx.fillStyle = '#667eea';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('Digital Menu', dCanvas.width / 2, padding + 36);
    
    // Draw QR Code in the very center vertically
    ctx.drawImage(qrCanvas, padding, padding + headerHeight);
    
    // Footer Segment
    ctx.fillStyle = '#666666';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('Scan to view our menu', dCanvas.width / 2, dCanvas.height - padding - 20);
    
    // Trigger Download
    const link = document.createElement('a');
    link.download = `${slug}-menu-qr.png`;
    link.href = dCanvas.toDataURL('image/png');
    link.click();
    
    setSnack({ open: true, msg: 'Branded QR code downloaded!' });
    setHasActioned(true);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(fullUrl);
    setSnack({ open: true, msg: 'Link copied to clipboard!' });
  };

  const handlePrint = () => {
    window.print();
    setHasActioned(true);
  };

  if (!slug) return null;

  return (
    <>
      {/* Print-only styles */}
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 0; }
          body { -webkit-print-color-adjust: exact; margin: 0; padding: 0; background: white; }
          body > * { display: none !important; }
          .qr-print-target { display: flex !important; width: 100vw; height: 100vh; page-break-after: always; }
        }
        .qr-print-target { display: none; }
      `}</style>

      {/* Hidden print layout */}
      <Box className="qr-print-target" sx={{
        flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        minHeight: '100vh', gap: 3, textAlign: 'center', fontFamily: 'sans-serif',
      }}>
        <Typography variant="h4" fontWeight="bold">{tenantName}</Typography>
        <canvas ref={canvasRef} style={{ display: 'none' }} />
        <Box component="img"
          src={canvasRef.current?.toDataURL?.('image/png') || ''}
          alt="QR"
          sx={{ width: 240, height: 240 }}
        />
        <Typography variant="h6" color="text.secondary">Scan to view our menu</Typography>
        <Typography variant="body2" color="text.disabled">{fullUrl}</Typography>
      </Box>

      {/* Main QR Card */}
      <Paper
        elevation={0}
        sx={{
          p: 3.5, borderRadius: 4,
          border: '1px solid', borderColor: 'divider',
          background: 'linear-gradient(135deg, rgba(102,126,234,0.04) 0%, rgba(118,75,162,0.04) 100%)',
        }}
      >
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
          <Box sx={{ width: 40, height: 40, borderRadius: 2.5, bgcolor: 'rgba(102,126,234,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <QrCode2Icon sx={{ color: '#667eea' }} />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight="bold">QR Code</Typography>
            <Typography variant="caption" color="text.secondary">Share your menu instantly</Typography>
          </Box>
        </Box>

        {/* QR + Actions */}
        <Box sx={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Canvas */}
          <Box sx={{
            p: 2, bgcolor: 'white', borderRadius: 3,
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            display: 'inline-flex', flexShrink: 0,
          }}>
            <canvas ref={canvasRef} style={{ display: 'block' }} />
          </Box>

          {/* Info + Buttons */}
          <Box sx={{ flex: 1, minWidth: 200 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>Your menu link</Typography>
            <Typography
              variant="body2"
              sx={{
                fontFamily: 'monospace', fontWeight: 600, fontSize: '0.8rem',
                bgcolor: (t) => t.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#f4f6fa',
                px: 1.5, py: 0.75, borderRadius: 2, mb: 3,
                wordBreak: 'break-all',
              }}
            >
              {fullUrl}
            </Typography>

            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                startIcon={<DownloadIcon />}
                onClick={handleDownload}
                size="small"
                sx={{
                  borderRadius: 2.5, textTransform: 'none', fontWeight: 600,
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  boxShadow: '0 4px 12px rgba(102,126,234,0.3)',
                  '&:hover': { boxShadow: '0 6px 16px rgba(102,126,234,0.4)' }
                }}
              >
                Download PNG
              </Button>
              <Tooltip title="Copy menu link">
                <IconButton onClick={handleCopy} size="small" sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                  <ContentCopyIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
              <Tooltip title="Print QR">
                <IconButton onClick={handlePrint} size="small" sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                  <PrintIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
            </Box>

            {hasActioned && (
               <Alert 
                  severity="success" 
                  sx={{ 
                    mt: 3, width: '100%', borderRadius: 2, 
                    bgcolor: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0',
                    '& .MuiAlert-icon': { color: '#166534' }
                  }}
               >
                 <Typography variant="subtitle2" fontWeight={800} mb={0.25}>🎉 Your menu is live!</Typography>
                 <Typography variant="body2">Print this QR and place it at your counter or tables to start getting orders.</Typography>
               </Alert>
            )}
          </Box>
        </Box>
      </Paper>

      <Snackbar
        open={snack.open}
        autoHideDuration={2500}
        onClose={() => setSnack(s => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" sx={{ borderRadius: 3 }}>{snack.msg}</Alert>
      </Snackbar>
    </>
  );
};

export default QRPanel;
