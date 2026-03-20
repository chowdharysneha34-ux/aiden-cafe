const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Tenant = require('./tenant');
const Category = require('./category');
const Section = require('./section');

const MenuItem = sequelize.define('MenuItem', {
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
  category_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Category,
      key: 'id',
    },
  },
  section_id: {
    type: DataTypes.UUID,
    allowNull: true, // optional as per SRS
    references: {
      model: Section,
      key: 'id',
    },
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  image_url: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  is_available: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  display_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
}, {
  tableName: 'menu_items',
  timestamps: true,
  indexes: [
    { fields: ['tenant_id'] },
    { fields: ['category_id'] },
    { fields: ['section_id'] },
  ],
});

// Define associations
Tenant.hasMany(MenuItem, { foreignKey: 'tenant_id' });
MenuItem.belongsTo(Tenant, { foreignKey: 'tenant_id' });

Category.hasMany(MenuItem, { foreignKey: 'category_id' });
MenuItem.belongsTo(Category, { foreignKey: 'category_id' });

// Section is optional, so we set up the association but allow null
Section.hasMany(MenuItem, { foreignKey: 'section_id' });
MenuItem.belongsTo(Section, { foreignKey: 'section_id', constraints: false });

module.exports = MenuItem;