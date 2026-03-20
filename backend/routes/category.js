const express = require('express');
const router = express.Router();
const { 
  createCategory, 
  getCategoriesByTenant, 
  updateCategory, 
  deleteCategory 
} = require('../controllers/categoryController');
const { authenticate, authorizeRole } = require('../middleware/auth');
const { validate, categoryRules } = require('../middleware/validate');

// All routes require authentication
router.use(authenticate);

// Read — any authenticated user
router.get('/', getCategoriesByTenant);

// Write — OWNER and ADMIN only
router.post('/', authorizeRole('OWNER', 'ADMIN'), categoryRules.create, validate, createCategory);
router.put('/:id', authorizeRole('OWNER', 'ADMIN'), categoryRules.update, validate, updateCategory);
router.delete('/:id', authorizeRole('OWNER', 'ADMIN'), deleteCategory);

module.exports = router;