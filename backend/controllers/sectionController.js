const Section = require('../models/section');
const Category = require('../models/category');
const { deleteFromCache } = require('../utils/redis');

// Create a new section
exports.createSection = async (req, res) => {
  try {
    const tenant_id = req.user.tenant_id;
    const { category_id, name, display_order } = req.body;
    
    const category = await Category.findOne({ 
      where: { id: category_id, tenant_id } 
    });
    
    if (!category) {
      return res.status(400).json({ message: 'Category not found or does not belong to your tenant' });
    }
    
    const section = await Section.create({ 
      tenant_id, 
      category_id, 
      name, 
      display_order: display_order || 0 
    });
    
    await deleteFromCache(`menu:${req.user.slug}`);
    res.status(201).json(section);
  } catch (error) {
    console.error('Error creating section:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get all sections for a category
exports.getSectionsByCategory = async (req, res) => {
  try {
    const tenant_id = req.user.tenant_id;
    const { categoryId } = req.params;
    
    const sections = await Section.findAll({
      where: { category_id: categoryId, tenant_id, is_active: true },
      order: [['display_order', 'ASC']]
    });
    
    res.json(sections);
  } catch (error) {
    console.error('Error fetching sections:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Update a section
exports.updateSection = async (req, res) => {
  try {
    const { id } = req.params;
    const tenant_id = req.user.tenant_id;
    const { name, display_order, is_active } = req.body;
    
    const section = await Section.findOne({ where: { id, tenant_id } });
    
    if (!section) {
      return res.status(404).json({ message: 'Section not found' });
    }
    
    await section.update({ 
      name: name || section.name,
      display_order: display_order !== undefined ? display_order : section.display_order,
      is_active: is_active !== undefined ? is_active : section.is_active
    });
    
    await deleteFromCache(`menu:${req.user.slug}`);
    res.json(section);
  } catch (error) {
    console.error('Error updating section:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete a section (soft delete)
exports.deleteSection = async (req, res) => {
  try {
    const { id } = req.params;
    const tenant_id = req.user.tenant_id;
    
    const section = await Section.findOne({ where: { id, tenant_id } });
    
    if (!section) {
      return res.status(404).json({ message: 'Section not found' });
    }
    
    await section.update({ is_active: false });
    
    await deleteFromCache(`menu:${req.user.slug}`);
    res.json({ message: 'Section deleted successfully' });
  } catch (error) {
    console.error('Error deleting section:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};