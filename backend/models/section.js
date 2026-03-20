const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Tenant = require('./tenant');
const Category = require('./category');

const Section = sequelize.define('Section', {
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
  tableName: 'sections',
  timestamps: true,
  indexes: [
    { fields: ['tenant_id'] },
    { fields: ['category_id'] },
  ],
});

// Define associations
Tenant.hasMany(Section, { foreignKey: 'tenant_id' });
Section.belongsTo(Tenant, { foreignKey: 'tenant_id' });

Category.hasMany(Section, { foreignKey: 'category_id' });
Section.belongsTo(Category, { foreignKey: 'category_id' });

module.exports = Section;