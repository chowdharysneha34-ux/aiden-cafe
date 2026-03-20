const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Tenant = require('./tenant');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  tenant_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: Tenant, key: 'id' },
  },
  customer_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  table_number: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('PENDING', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'),
    defaultValue: 'PENDING',
  },
  payment_status: {
    type: DataTypes.ENUM('UNPAID', 'PAID'),
    defaultValue: 'UNPAID',
  },
  total_amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.00,
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  }
}, {
  tableName: 'orders',
  timestamps: true,
  indexes: [
    { fields: ['tenant_id'] },
    { fields: ['status'] },
    { fields: ['createdAt'] },
  ]
});

Tenant.hasMany(Order, { foreignKey: 'tenant_id' });
Order.belongsTo(Tenant, { foreignKey: 'tenant_id' });

module.exports = Order;
