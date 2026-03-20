const MenuItem = require('../models/menu_item');
const Category = require('../models/category');
const Section = require('../models/section');
const Tag = require('../models/tag');
require('../models/menuItemTag'); // ensure junction table is loaded
const { deleteFromCache } = require('../utils/redis');

// Create a new menu item
exports.createMenuItem = async (req, res) => {
  try {
    const tenant_id = req.user.tenant_id;
    const { category_id, section_id, name, description, price, image_url, is_available, display_order, tag_ids } = req.body;
    
    console.log('Create Menu Item Request:', { category_id, section_id, tenant_id });
    const category = await Category.findOne({ 
      where: { id: category_id, tenant_id } 
    });
    
    if (!category) {
      return res.status(400).json({ message: 'Category not found or does not belong to your tenant' });
    }
    
    if (section_id) {
      const section = await Section.findOne({ 
        where: { id: section_id, category_id, tenant_id } 
      });
      
      if (!section) {
        return res.status(400).json({ message: 'Section not found or does not belong to the category' });
      }
    }
    
    // Check for duplicate item name within the same category
    const existingItem = await MenuItem.findOne({ 
      where: { category_id, name, is_available: true } 
    });
    if (existingItem) {
      return res.status(400).json({ message: 'An item with this name already exists in this category' });
    }
    
    const menuItem = await MenuItem.create({ 
      tenant_id, 
      category_id, 
      section_id: section_id || null,
      name, 
      description, 
      price, 
      image_url, 
      is_available: is_available !== undefined ? is_available : true,
      display_order: display_order || 0 
    });
    
    await deleteFromCache(`menu:${req.user.slug}`);

    // Sync tags if provided
    if (tag_ids && Array.isArray(tag_ids)) {
      const validTags = await Tag.findAll({ where: { id: tag_ids, tenant_id } });
      await menuItem.setTags(validTags);
    }

    // Reload with tags
    await menuItem.reload({ include: [{ model: Tag, attributes: ['id', 'name', 'color'], through: { attributes: [] } }] });

    res.status(201).json(menuItem);
  } catch (error) {
    console.error('Error creating menu item:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get all menu items for a category
exports.getMenuItemsByCategory = async (req, res) => {
  try {
    const tenant_id = req.user.tenant_id;
    const { categoryId } = req.params;
    
    const menuItems = await MenuItem.findAll({
      where: { category_id: categoryId, tenant_id, is_available: true },
      include: [
        { model: Section, attributes: ['id', 'name'], required: false },
        { model: Tag, attributes: ['id', 'name', 'color'], through: { attributes: [] } },
      ],
      order: [['display_order', 'ASC']]
    });
    
    res.json(menuItems);
  } catch (error) {
    console.error('Error fetching menu items:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Update a menu item
exports.updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const tenant_id = req.user.tenant_id;
    const { name, description, price, image_url, is_available, display_order, section_id, tag_ids } = req.body;
    
    const menuItem = await MenuItem.findOne({ where: { id, tenant_id } });
    
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    
    if (section_id !== undefined && section_id !== menuItem.section_id && section_id !== null) {
      const section = await Section.findOne({ 
        where: { id: section_id, category_id: menuItem.category_id, tenant_id } 
      });
      if (!section) {
        return res.status(400).json({ message: 'Section not found or does not belong to the same category' });
      }
    }
    
    await menuItem.update({ 
      name: name !== undefined ? name : menuItem.name,
      description: description !== undefined ? description : menuItem.description,
      price: price !== undefined ? price : menuItem.price,
      image_url: image_url !== undefined ? image_url : menuItem.image_url,
      is_available: is_available !== undefined ? is_available : menuItem.is_available,
      display_order: display_order !== undefined ? display_order : menuItem.display_order,
      section_id: section_id !== undefined ? section_id : menuItem.section_id
    });
    
    await deleteFromCache(`menu:${req.user.slug}`);

    // Sync tags if provided
    if (tag_ids !== undefined && Array.isArray(tag_ids)) {
      const validTags = await Tag.findAll({ where: { id: tag_ids, tenant_id } });
      await menuItem.setTags(validTags);
    }

    // Reload with tags
    await menuItem.reload({ include: [{ model: Tag, attributes: ['id', 'name', 'color'], through: { attributes: [] } }] });

    res.json(menuItem);
  } catch (error) {
    console.error('Error updating menu item:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete a menu item (soft delete)
exports.deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const tenant_id = req.user.tenant_id;
    
    const menuItem = await MenuItem.findOne({ where: { id, tenant_id } });
    
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    
    await menuItem.update({ is_available: false });
    
    await deleteFromCache(`menu:${req.user.slug}`);
    res.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    console.error('Error deleting menu item:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};