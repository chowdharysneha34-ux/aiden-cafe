const Tag = require('../models/tag');
const { deleteFromCache } = require('../utils/redis');

// Create a new tag
exports.createTag = async (req, res) => {
  try {
    const tenant_id = req.user.tenant_id;
    const { name, color } = req.body;

    // Check for duplicate tag name
    const existing = await Tag.findOne({ where: { tenant_id, name } });
    if (existing) {
      return res.status(400).json({ message: 'A tag with this name already exists' });
    }

    const tag = await Tag.create({ tenant_id, name, color: color || '#667eea' });
    await deleteFromCache(`menu:${req.user.slug}`);
    res.status(201).json(tag);
  } catch (error) {
    console.error('Error creating tag:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get all tags for the tenant
exports.getTenantTags = async (req, res) => {
  try {
    const tenant_id = req.user.tenant_id;
    const tags = await Tag.findAll({
      where: { tenant_id },
      order: [['name', 'ASC']],
    });
    res.json(tags);
  } catch (error) {
    console.error('Error fetching tags:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Update a tag
exports.updateTag = async (req, res) => {
  try {
    const { id } = req.params;
    const tenant_id = req.user.tenant_id;
    const { name, color } = req.body;

    const tag = await Tag.findOne({ where: { id, tenant_id } });
    if (!tag) {
      return res.status(404).json({ message: 'Tag not found' });
    }

    await tag.update({
      name: name !== undefined ? name : tag.name,
      color: color !== undefined ? color : tag.color,
    });

    await deleteFromCache(`menu:${req.user.slug}`);
    res.json(tag);
  } catch (error) {
    console.error('Error updating tag:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete a tag
exports.deleteTag = async (req, res) => {
  try {
    const { id } = req.params;
    const tenant_id = req.user.tenant_id;

    const tag = await Tag.findOne({ where: { id, tenant_id } });
    if (!tag) {
      return res.status(404).json({ message: 'Tag not found' });
    }

    await tag.destroy();
    await deleteFromCache(`menu:${req.user.slug}`);
    res.json({ message: 'Tag deleted successfully' });
  } catch (error) {
    console.error('Error deleting tag:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
