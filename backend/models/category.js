const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Tenant = require('./tenant');

const Category = sequelize.define('Category', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  tenant_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Tenant,
      key: 'id',
    },
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  display_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: 'categories',
  timestamps: true,
  indexes: [
    { fields: ['tenant_id'] },
  ],
});

// Define associations
Tenant.hasMany(Category, { foreignKey: 'tenant_id' });
Category.belongsTo(Tenant, { foreignKey: 'tenant_id' });

module.exports = Category;