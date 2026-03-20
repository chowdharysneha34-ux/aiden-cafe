const Tenant = require('../models/tenant');

// Create a new tenant (cafe/restaurant)
exports.createTenant = async (req, res) => {
  try {
    const { name, slug } = req.body;
    
    // Check if slug already exists
    const existingTenant = await Tenant.findOne({ where: { slug } });
    if (existingTenant) {
      return res.status(400).json({ message: 'Slug already exists' });
    }
    
    const tenant = await Tenant.create({ name, slug });
    res.status(201).json(tenant);
  } catch (error) {
    console.error('Error creating tenant:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get tenant by slug (for public menu access)
exports.getTenantBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    
    const tenant = await Tenant.findOne({ 
      where: { slug, is_active: true } 
    });
    
    if (!tenant) {
      return res.status(404).json({ message: 'Tenant not found' });
    }
    
    res.json(tenant);
  } catch (error) {
    console.error('Error fetching tenant by slug:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};