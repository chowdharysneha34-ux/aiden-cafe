import React from 'react';
import { 
  Box, Button, Container, Typography, Grid, Card, CardContent, AppBar, Toolbar, 
  Avatar, useScrollTrigger, Slide, IconButton, Divider
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StarIcon from '@mui/icons-material/Star';
import SpeedIcon from '@mui/icons-material/Speed';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';

const HideOnScroll = ({ children }) => {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
};

const Navigation = () => {
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 50 });
  
  return (
    <HideOnScroll>
      <AppBar 
        position="fixed" 
        elevation={trigger ? 4 : 0}
        sx={{ 
          bgcolor: trigger ? 'background.paper' : 'transparent',
          transition: 'all 0.3s ease',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: 80, justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none' }} component={RouterLink} to="/">
              <Box sx={{ 
                p: 1, borderRadius: 2, 
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <RestaurantMenuIcon sx={{ color: 'white' }} />
              </Box>
              <Typography variant="h5" fontWeight="900" sx={{ color: trigger ? 'text.primary' : 'white', letterSpacing: -0.5 }}>
                AidenCafe
              </Typography>
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4, alignItems: 'center' }}>
              <Button href="#solutions" sx={{ color: trigger ? 'text.secondary' : 'white', fontWeight: 600 }}>Solutions</Button>
              <Button href="#testimonials" sx={{ color: trigger ? 'text.secondary' : 'white', fontWeight: 600 }}>Testimonials</Button>
              <Button href="#pricing" sx={{ color: trigger ? 'text.secondary' : 'white', fontWeight: 600 }}>Pricing</Button>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Button 
                component={RouterLink} to="/login" 
                sx={{ color: trigger ? 'text.primary' : 'white', fontWeight: 600, display: { xs: 'none', sm: 'block' } }}
              >
                Sign In
              </Button>
              <Button 
                component={RouterLink} to="/register" 
                variant="contained" 
                sx={{ 
                  borderRadius: 20, px: 3, 
                  background: trigger ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'white',
                  color: trigger ? 'white' : 'primary.main',
                  '&:hover': {
                    background: trigger ? 'linear-gradient(135deg, #5a6fd6, #6a4298)' : '#f0f0f0'
                  }
                }}
              >
                Get Started
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </HideOnScroll>
  );
};

const HeroSection = () => {
  return (
    <Box 
      sx={{ 
        position: 'relative',
        minHeight: '100vh',
        display: 'flex', alignItems: 'center',
        color: 'white',
        '&::before': {
          content: '""', position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2574&auto=format&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.35)',
          zIndex: -1
        }
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, pt: 10 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={7}>
            <Box sx={{ mb: { xs: 8, md: 0 } }}>
              <Typography variant="h1" fontWeight="900" sx={{ mb: 3, fontSize: { xs: '3rem', md: '5rem' }, lineHeight: 1.1, letterSpacing: -1.5 }}>
                Your Restaurant, <Box component="span" sx={{ color: '#90a4f7' }}>Digitized.</Box>
              </Typography>
              <Typography variant="h5" sx={{ mb: 5, fontWeight: 400, opacity: 0.9, maxWidth: 600, lineHeight: 1.6 }}>
                AidenCafe provides a beautiful, modern digital menu and robust management system for forward-thinking cafes and restaurants.
              </Typography>
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Button 
                  component={RouterLink} to="/register" 
                  variant="contained" size="large"
                  sx={{ 
                    borderRadius: 20, px: 5, py: 2, fontSize: '1.1rem',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    boxShadow: '0 8px 20px rgba(118, 75, 162, 0.4)'
                  }}
                >
                  Start for Free
                </Button>
                <Button 
                  href="#solutions" 
                  variant="outlined" size="large"
                  sx={{ 
                    borderRadius: 20, px: 5, py: 2, fontSize: '1.1rem',
                    borderColor: 'rgba(255,255,255,0.5)', color: 'white',
                    '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' }
                  }}
                >
                  Explore Features
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

const SolutionDetails = () => {
  const features = [
    { icon: <QrCode2Icon sx={{ fontSize: 40 }}/>, title: 'QR Code Menus', desc: 'Instantly generate QR codes for tables. Customers scan and browse in seconds.' },
    { icon: <SmartphoneIcon sx={{ fontSize: 40 }}/>, title: 'Mobile First', desc: 'Beautifully responsive menus that look like native apps on any device.' },
    { icon: <SpeedIcon sx={{ fontSize: 40 }}/>, title: 'Real-time Updates', desc: 'Change prices or 86 an item? Your digital menu updates instantly.' }
  ];

  return (
    <Box id="solutions" sx={{ py: { xs: 10, md: 15 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>POWERFUL SOLUTIONS</Typography>
          <Typography variant="h3" fontWeight="bold">Everything you need to run your menu</Typography>
        </Box>
        <Grid container spacing={4}>
          {features.map((item, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Card 
                elevation={0} 
                sx={{ 
                  height: '100%', p: 3, borderRadius: 4,
                  bgcolor: 'background.paper',
                  border: '1px solid', borderColor: 'divider',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': { transform: 'translateY(-8px)', boxShadow: 12 }
                }}
              >
                <CardContent>
                  <Box sx={{ 
                    w: 64, h: 64, mb: 3,
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    bgcolor: (t) => t.palette.mode === 'dark' ? 'rgba(102,126,234,0.1)' : '#f0f4ff',
                    color: 'primary.main', borderRadius: 3, p: 2
                  }}>
                    {item.icon}
                  </Box>
                  <Typography variant="h5" fontWeight="bold" gutterBottom>{item.title}</Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>{item.desc}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: 'Sarah Mitchell', role: 'Owner, The Brew Barn', text: 'AidenCafe completely transformed how we handle our menu. During busy mornings, the QR codes save our staff hours of handing out physical menus.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
    { name: 'Raj Patel', role: 'Owner, Spice Garden', text: 'The ability to update our daily specials in real-time has increased our sales of high-margin items. The interface is simply gorgeous.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' },
    { name: 'Elena Rodriguez', role: 'Manager, Coastal Bites', text: 'Setup took literally 10 minutes. The dashboard is intuitive, and our customers constantly compliment how easy the mobile menu is to read.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150' }
  ];

  return (
    <Box id="testimonials" sx={{ py: { xs: 10, md: 15 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight="bold" align="center" gutterBottom>Trusted by the best</Typography>
        <Typography variant="h6" color="text.secondary" align="center" sx={{ mb: 8, fontWeight: 400 }}>
          Join hundreds of restaurants using AidenCafe.
        </Typography>
        <Grid container spacing={4}>
          {reviews.map((rev, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Box sx={{ p: 4, borderRadius: 4, bgcolor: 'background.default', border: '1px solid', borderColor: 'divider', height: '100%' }}>
                <Box sx={{ display: 'flex', gap: 0.5, color: '#f59e0b', mb: 2 }}>
                  {[...Array(5)].map((_, j) => <StarIcon key={j} fontSize="small" />)}
                </Box>
                <Typography variant="body1" sx={{ mb: 4, fontStyle: 'italic', lineHeight: 1.7 }}>"{rev.text}"</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar src={rev.avatar} sx={{ width: 50, height: 50 }} />
                  <Box>
                    <Typography variant="subtitle2" fontWeight="bold">{rev.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{rev.role}</Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

const Pricing = () => {
  return (
    <Box id="pricing" sx={{ py: { xs: 10, md: 15 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>Simple, transparent pricing</Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>No hidden fees. Cancel anytime.</Typography>
        </Box>
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} md={5}>
            <Card elevation={0} sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', p: 4, height: '100%' }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom>Starter</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>Perfect for small cafes and food trucks.</Typography>
              <Typography variant="h3" fontWeight="bold" sx={{ mb: 4 }}>$0<Typography component="span" variant="h6" color="text.secondary">/mo</Typography></Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
                {['1 location', 'Up to 50 menu items', 'Basic QR code', 'Standard support'].map((feat, i) => (
                  <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <CheckCircleIcon color="primary" fontSize="small" />
                    <Typography variant="body1">{feat}</Typography>
                  </Box>
                ))}
              </Box>
              <Button component={RouterLink} to="/register" fullWidth variant="outlined" size="large" sx={{ borderRadius: 8, py: 1.5 }}>Get Started Free</Button>
            </Card>
          </Grid>
          <Grid item xs={12} md={5}>
            <Card elevation={12} sx={{ position: 'relative', borderRadius: 4, p: 4, height: '100%', border: '2px solid', borderColor: 'primary.main' }}>
              <Box sx={{ position: 'absolute', top: 0, left: '50%', transform: 'translate(-50%, -50%)', bgcolor: 'primary.main', color: 'white', px: 3, py: 0.5, borderRadius: 20, fontSize: '0.85rem', fontWeight: 'bold' }}>
                MOST POPULAR
              </Box>
              <Typography variant="h5" fontWeight="bold" gutterBottom>Pro</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>For growing restaurants and multi-location venues.</Typography>
              <Typography variant="h3" fontWeight="bold" sx={{ mb: 4 }}>$29<Typography component="span" variant="h6" color="text.secondary">/mo</Typography></Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
                {['Unlimited locations', 'Unlimited menu items', 'Custom branded QR codes', 'Staff accounts (RBAC)', 'Priority 24/7 support'].map((feat, i) => (
                  <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <CheckCircleIcon color="primary" fontSize="small" />
                    <Typography variant="body1">{feat}</Typography>
                  </Box>
                ))}
              </Box>
              <Button component={RouterLink} to="/register" fullWidth variant="contained" size="large" sx={{ borderRadius: 8, py: 1.5, background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>Start Free Trial</Button>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

const Footer = () => {
  return (
    <Box sx={{ bgcolor: (t) => t.palette.mode === 'dark' ? '#0a0a0a' : '#0f172a', color: 'white', pt: 10, pb: 4 }}>
      <Container maxWidth="lg">
        <Grid container spacing={8} sx={{ mb: 8 }}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <RestaurantMenuIcon />
              <Typography variant="h6" fontWeight="900" sx={{ letterSpacing: -0.5 }}>AidenCafe</Typography>
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.7, mb: 3, lineHeight: 1.6 }}>
              Empowering restaurants with modern, beautiful digital menus and operations tools.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <IconButton size="small" sx={{ color: 'white', opacity: 0.7, '&:hover': { opacity: 1 } }}><TwitterIcon /></IconButton>
              <IconButton size="small" sx={{ color: 'white', opacity: 0.7, '&:hover': { opacity: 1 } }}><InstagramIcon /></IconButton>
              <IconButton size="small" sx={{ color: 'white', opacity: 0.7, '&:hover': { opacity: 1 } }}><FacebookIcon /></IconButton>
            </Box>
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 3, opacity: 0.5, letterSpacing: 1 }}>PRODUCT</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <RouterLink to="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Features</RouterLink>
              <RouterLink to="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Pricing</RouterLink>
              <RouterLink to="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Integrations</RouterLink>
            </Box>
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 3, opacity: 0.5, letterSpacing: 1 }}>COMPANY</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <RouterLink to="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>About Us</RouterLink>
              <RouterLink to="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Careers</RouterLink>
              <RouterLink to="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Contact</RouterLink>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 3, opacity: 0.5, letterSpacing: 1 }}>SUBSCRIBE TO NEWSLETTER</Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                style={{ 
                  flex: 1, padding: '12px 16px', borderRadius: '8px', border: 'none', 
                  backgroundColor: 'rgba(255,255,255,0.1)', color: 'white', outline: 'none' 
                }} 
              />
              <Button variant="contained" sx={{ borderRadius: 2, background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>Subscribe</Button>
            </Box>
          </Grid>
        </Grid>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 4 }} />
        <Typography variant="body2" sx={{ opacity: 0.5, textAlign: 'center' }}>
          © {new Date().getFullYear()} AidenCafe. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

const LandingPage = () => {
  return (
    <Box>
      <Navigation />
      <HeroSection />
      <SolutionDetails />
      <Testimonials />
      <Pricing />
      <Footer />
    </Box>
  );
};

export default LandingPage;
