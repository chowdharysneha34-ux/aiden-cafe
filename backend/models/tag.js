const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Tenant = require('./tenant');

const Tag = sequelize.define('Tag', {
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
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  color: {
    type: DataTypes.STRING(7),
    allowNull: false,
    defaultValue: '#667eea',
  },
}, {
  tableName: 'tags',
  timestamps: true,
  indexes: [
    { fields: ['tenant_id'] },
  ],
});

Tenant.hasMany(Tag, { foreignKey: 'tenant_id' });
Tag.belongsTo(Tenant, { foreignKey: 'tenant_id' });

module.exports = Tag;
