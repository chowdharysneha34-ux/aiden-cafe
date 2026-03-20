const express = require('express');
const router = express.Router();
const { getPublicMenu } = require('../controllers/publicController');
const { createPublicOrder } = require('../controllers/orderController');
const { getFromCache, setToCache } = require('../utils/redis');

// Public route to get menu by tenant slug
router.get('/menu/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    const cacheKey = `menu:${slug}`;
    
    // Try to get from cache first
    let cachedMenu = await getFromCache(cacheKey);
    if (cachedMenu) {
      return res.json(cachedMenu);
    }
    
    // If not in cache, fetch from database
    const menuData = await getPublicMenu(slug);
    
    if (!menuData) {
      return res.status(404).json({ message: 'Menu not found' });
    }
    
    // Cache the result for 1 hour
    await setToCache(cacheKey, menuData, 3600);
    
    res.json(menuData);
  } catch (error) {
    console.error('Error fetching public menu:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});
// Public route to create a new order
router.post('/menu/:slug/orders', createPublicOrder);

module.exports = router;