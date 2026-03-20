const Supplier = require('../models/supplier');

// Get all suppliers for the active tenant
exports.getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.findAll({
      where: { tenant_id: req.user.tenant_id, is_active: true },
      order: [['name', 'ASC']]
    });
    res.json(suppliers);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Create a new supplier
exports.createSupplier = async (req, res) => {
  try {
    const { name, contact_name, email, phone } = req.body;
    
    if (!name) {
      return res.status(400).json({ message: 'Supplier name is required' });
    }

    const supplier = await Supplier.create({
      tenant_id: req.user.tenant_id,
      name,
      contact_name,
      email,
      phone
    });

    res.status(201).json(supplier);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update a supplier
exports.updateSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, contact_name, email, phone } = req.body;

    const supplier = await Supplier.findOne({
      where: { id, tenant_id: req.user.tenant_id, is_active: true }
    });

    if (!supplier) {
      return res.status(404).json({ message: 'Supplier not found' });
    }

    supplier.name = name || supplier.name;
    supplier.contact_name = contact_name !== undefined ? contact_name : supplier.contact_name;
    supplier.email = email !== undefined ? email : supplier.email;
    supplier.phone = phone !== undefined ? phone : supplier.phone;

    await supplier.save();
    res.json(supplier);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Soft delete a supplier
exports.deleteSupplier = async (req, res) => {
  try {
    const { id } = req.params;

    const supplier = await Supplier.findOne({
      where: { id, tenant_id: req.user.tenant_id }
    });

    if (!supplier) {
      return res.status(404).json({ message: 'Supplier not found' });
    }

    supplier.is_active = false;
    await supplier.save();
    
    res.json({ message: 'Supplier deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
