const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const compression = require('compression');
const { sequelize, connectDB } = require('./config/database');

// Pre-load new models to ensure sync
require('./models/order');
require('./models/order_item');
require('./models/tag');
require('./models/menuItemTag');

// Load environment variables
dotenv.config();

// Import routes
const tenantRoutes = require('./routes/tenant');
const categoryRoutes = require('./routes/category');
const sectionRoutes = require('./routes/section');
const menuItemRoutes = require('./routes/menuItem');
const publicRoutes = require('./routes/public');
const authRoutes = require('./routes/auth');
const supplierRoutes = require('./routes/supplier');
const inventoryItemRoutes = require('./routes/inventoryItem');
const orderRoutes = require('./routes/order');
const tagRoutes = require('./routes/tag');
const analyticsRoutes = require('./routes/analytics');
const uploadRoutes = require('./routes/upload');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(compression()); // gzip all responses
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database connection
connectDB().then(async () => {
  await sequelize.sync({ alter: true });
  console.log('Database synced via alter: true');
});

// Routes
app.use('/api/tenants', tenantRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/sections', sectionRoutes);
app.use('/api/menu-items', menuItemRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/inventory-items', inventoryItemRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/tags', tagRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/auth', authRoutes);
app.use('/public', publicRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;