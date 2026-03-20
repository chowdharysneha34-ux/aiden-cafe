const Tenant = require('../models/tenant');
const Category = require('../models/category');
const Section = require('../models/section');
const MenuItem = require('../models/menu_item');
const Tag = require('../models/tag');
require('../models/menuItemTag');

// Get public menu by tenant slug
exports.getPublicMenu = async (slug) => {
  try {
    // Find tenant by slug
    const tenant = await Tenant.findOne({ 
      where: { slug, is_active: true } 
    });
    
    if (!tenant) {
      return null;
    }
    
    // Increment view tracking counter
    await tenant.increment('views', { by: 1 });
    
    // Get all categories with their sections and sectioned menu items
    const categories = await Category.findAll({
      where: { tenant_id: tenant.id, is_active: true },
      order: [
        ['display_order', 'ASC'],
        [Section, 'display_order', 'ASC'],
        [Section, MenuItem, 'display_order', 'ASC'],
      ],
      include: [{
        model: Section,
        where: { is_active: true },
        required: false,
        include: [{
          model: MenuItem,
          where: { is_available: true },
          required: false,
          include: [{ model: Tag, attributes: ['id', 'name', 'color'], through: { attributes: [] } }],
        }]
      }],
    });
    
    // Fetch ALL items without sections in one query (fixes N+1)
    const allUnsectionedItems = await MenuItem.findAll({
      where: {
        tenant_id: tenant.id,
        section_id: null,
        is_available: true,
      },
      include: [{ model: Tag, attributes: ['id', 'name', 'color'], through: { attributes: [] } }],
      order: [['display_order', 'ASC']],
    });
    
    // Group unsectioned items by category_id
    const unsectionedByCategory = {};
    for (const item of allUnsectionedItems) {
      if (!unsectionedByCategory[item.category_id]) {
        unsectionedByCategory[item.category_id] = [];
      }
      unsectionedByCategory[item.category_id].push({
        id: item.id,
        name: item.name,
        description: item.description,
        price: parseFloat(item.price),
        image_url: item.image_url,
        display_order: item.display_order,
        tags: (item.Tags || []).map(t => ({ id: t.id, name: t.name, color: t.color })),
      });
    }
    
    // Format the response
    const categoriesWithItems = categories.map((category) => ({
      id: category.id,
      name: category.name,
      display_order: category.display_order,
      sections: (category.Sections || []).map(section => ({
        id: section.id,
        name: section.name,
        display_order: section.display_order,
        items: (section.MenuItems || []).map(item => ({
          id: item.id,
          name: item.name,
          description: item.description,
          price: parseFloat(item.price),
          image_url: item.image_url,
          display_order: item.display_order,
          tags: (item.Tags || []).map(t => ({ id: t.id, name: t.name, color: t.color })),
        })),
      })),
      items_without_section: unsectionedByCategory[category.id] || [],
    }));
    
    return {
      categories: categoriesWithItems,
    };
  } catch (error) {
    console.error('Error in getPublicMenu:', error);
    throw error;
  }
};