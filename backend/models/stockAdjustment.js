const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Tenant = require('./tenant');
const InventoryItem = require('./inventoryItem');

const StockAdjustment = sequelize.define('StockAdjustment', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  tenant_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Tenant,
      key: 'id'
    }
  },
  inventory_item_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: InventoryItem,
      key: 'id'
    }
  },
  change_amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    comment: 'Positive for adding stock, negative for removing'
  },
  reason: {
    type: DataTypes.STRING,
    allowNull: false, // 'delivery', 'waste', 'sale', 'correction'
  },
  notes: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

StockAdjustment.belongsTo(Tenant, { foreignKey: 'tenant_id' });
Tenant.hasMany(StockAdjustment, { foreignKey: 'tenant_id' });

StockAdjustment.belongsTo(InventoryItem, { foreignKey: 'inventory_item_id' });
InventoryItem.hasMany(StockAdjustment, { foreignKey: 'inventory_item_id' });

module.exports = StockAdjustment;
