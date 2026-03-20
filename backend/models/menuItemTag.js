const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const MenuItem = require('./menu_item');
const Tag = require('./tag');

const MenuItemTag = sequelize.define('MenuItemTag', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
}, {
  tableName: 'menu_item_tags',
  timestamps: false,
});

// Many-to-many relationship
MenuItem.belongsToMany(Tag, { through: MenuItemTag, foreignKey: 'menu_item_id', otherKey: 'tag_id' });
Tag.belongsToMany(MenuItem, { through: MenuItemTag, foreignKey: 'tag_id', otherKey: 'menu_item_id' });

module.exports = MenuItemTag;
