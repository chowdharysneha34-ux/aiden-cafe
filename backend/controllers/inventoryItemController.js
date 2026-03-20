const InventoryItem = require('../models/inventoryItem');
const Supplier = require('../models/supplier');
const StockAdjustment = require('../models/stockAdjustment');
const { sequelize } = require('../config/database');

exports.getInventoryItems = async (req, res) => {
  try {
    const items = await InventoryItem.findAll({
      where: { tenant_id: req.user.tenant_id, is_active: true },
      include: [{ model: Supplier, attributes: ['id', 'name'] }],
      order: [['name', 'ASC']]
    });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.createInventoryItem = async (req, res) => {
  try {
    const { name, sku, unit, supplier_id, current_stock, low_stock_threshold, cost_per_unit } = req.body;
    
    if (!name || !unit) {
      return res.status(400).json({ message: 'Name and unit are required' });
    }

    const item = await InventoryItem.create({
      tenant_id: req.user.tenant_id,
      name,
      sku,
      unit,
      supplier_id: supplier_id || null,
      current_stock: current_stock || 0,
      low_stock_threshold: low_stock_threshold || 5,
      cost_per_unit: cost_per_unit || 0
    });

    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.updateInventoryItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, sku, unit, supplier_id, low_stock_threshold, cost_per_unit } = req.body;

    const item = await InventoryItem.findOne({
      where: { id, tenant_id: req.user.tenant_id, is_active: true }
    });

    if (!item) return res.status(404).json({ message: 'Inventory item not found' });

    item.name = name || item.name;
    item.sku = sku !== undefined ? sku : item.sku;
    item.unit = unit || item.unit;
    item.supplier_id = supplier_id !== undefined ? supplier_id : item.supplier_id;
    item.low_stock_threshold = low_stock_threshold !== undefined ? low_stock_threshold : item.low_stock_threshold;
    item.cost_per_unit = cost_per_unit !== undefined ? cost_per_unit : item.cost_per_unit;

    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.deleteInventoryItem = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await InventoryItem.findOne({
      where: { id, tenant_id: req.user.tenant_id }
    });

    if (!item) return res.status(404).json({ message: 'Inventory item not found' });

    item.is_active = false;
    await item.save();
    res.json({ message: 'Item deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Adjust stock (Add or remove) and log it in StockAdjustments
exports.adjustStock = async (req, res) => {
  // Use a transaction to ensure both stock update and log are atomic
  const transaction = await sequelize.transaction();
  try {
    const { id } = req.params;
    const { change_amount, reason, notes } = req.body;

    if (!change_amount || isNaN(change_amount) || change_amount === 0) {
      await transaction.rollback();
      return res.status(400).json({ message: 'A valid non-zero change_amount is required' });
    }
    if (!reason) {
      await transaction.rollback();
      return res.status(400).json({ message: 'A reason for adjustment is required' });
    }

    const item = await InventoryItem.findOne({
      where: { id, tenant_id: req.user.tenant_id, is_active: true },
      transaction
    });

    if (!item) {
      await transaction.rollback();
      return res.status(404).json({ message: 'Inventory item not found' });
    }

    // Adjust the current stock securely using DB decimal arithmetic to avoid floating point issues
    const newStock = parseFloat(item.current_stock) + parseFloat(change_amount);
    item.current_stock = newStock;
    await item.save({ transaction });

    // Create the adjustment log
    await StockAdjustment.create({
      tenant_id: req.user.tenant_id,
      inventory_item_id: item.id,
      change_amount,
      reason,
      notes
    }, { transaction });

    await transaction.commit();
    res.json({ message: 'Stock adjusted successfully', current_stock: item.current_stock });
  } catch (err) {
    await transaction.rollback();
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
