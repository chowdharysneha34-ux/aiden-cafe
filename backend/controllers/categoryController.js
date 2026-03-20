const Category = require('../models/category');
const Section = require('../models/section');
const MenuItem = require('../models/menu_item');
const { deleteFromCache } = require('../utils/redis');

// Create a new category
exports.createCategory = async (req, res) => {
  try {
    const tenant_id = req.user.tenant_id;
    const { name, display_order } = req.body;
    
    // Check for duplicate category name
    const existingCategory = await Category.findOne({ 
      where: { tenant_id, name, is_active: true } 
    });
    if (existingCategory) {
      return res.status(400).json({ message: 'A category with this name already exists' });
    }
    
    const category = await Category.create({ 
      tenant_id, 
      name, 
      display_order: display_order || 0 
    });
    
    await deleteFromCache(`menu:${req.user.slug}`);
    res.status(201).json(category);
  } catch (error) {
    console.error('Error creating category:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get all categories for the authenticated user's tenant
exports.getCategoriesByTenant = async (req, res) => {
  try {
    const tenant_id = req.user.tenant_id;
    
    const categories = await Category.findAll({
      where: { tenant_id, is_active: true },
      order: [['display_order', 'ASC']],
      include: [
        {
          model: Section,
          where: { is_active: true },
          required: false,
          order: [['display_order', 'ASC']],
          include: [{
            model: MenuItem,
            where: { is_available: true },
            required: false,
            order: [['display_order', 'ASC']]
          }]
        },
        {
          model: MenuItem,
          where: { is_available: true, section_id: null },
          required: false,
          order: [['display_order', 'ASC']]
        }
      ]
    });
    
    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Update a category
exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const tenant_id = req.user.tenant_id;
    const { name, display_order, is_active } = req.body;
    
    const category = await Category.findOne({ where: { id, tenant_id } });
    
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    
    await category.update({ 
      name: name || category.name,
      display_order: display_order !== undefined ? display_order : category.display_order,
      is_active: is_active !== undefined ? is_active : category.is_active
    });
    
    await deleteFromCache(`menu:${req.user.slug}`);
    res.json(category);
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete a category (soft delete)
exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const tenant_id = req.user.tenant_id;
    
    const category = await Category.findOne({ where: { id, tenant_id } });
    
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    
    await category.update({ is_active: false });
    
    await deleteFromCache(`menu:${req.user.slug}`);
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};