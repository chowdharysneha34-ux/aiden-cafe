const express = require('express');
const router = express.Router();
const { 
  createMenuItem, 
  getMenuItemsByCategory, 
  updateMenuItem, 
  deleteMenuItem 
} = require('../controllers/menuItemController');
const { authenticate, authorizeRole } = require('../middleware/auth');
const { validate, menuItemRules } = require('../middleware/validate');

router.use(authenticate);

router.get('/category/:categoryId', getMenuItemsByCategory);
router.post('/', authorizeRole('OWNER', 'ADMIN'), menuItemRules.create, validate, createMenuItem);
router.put('/:id', authorizeRole('OWNER', 'ADMIN'), menuItemRules.update, validate, updateMenuItem);
router.delete('/:id', authorizeRole('OWNER', 'ADMIN'), deleteMenuItem);

module.exports = router;